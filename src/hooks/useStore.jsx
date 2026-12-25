import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { load, save, uid } from '../services/storageService';
import { demoRecords } from '../data/demo';

const Ctx = createContext();
export const useStore = () => useContext(Ctx);
export const blank = () => ({ records: [], investigations: [], experiments: [], profile: { name: '' }, prefs: { theme: 'dark', view: 'grid', motion: true } });

export function StoreProvider({ children }) {
  const [data, setData] = useState(() => ({ ...blank(), ...(load() || { records: demoRecords() }) }));
  const [toasts, setToasts] = useState([]);
  const [ask, setAsk] = useState(null);

  const toast = useCallback((text) => {
    const id = uid();
    setToasts((t) => [...t, { id, text }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2800);
  }, []);

  useEffect(() => { if (!save(data)) toast('Could not save: browser storage is unavailable or full'); }, [data, toast]);
  useEffect(() => { document.documentElement.classList.toggle('light', data.prefs.theme === 'light'); }, [data.prefs.theme]);

  const upsert = (key, item) => setData((d) => ({
    ...d, [key]: d[key].some((x) => x.id === item.id) ? d[key].map((x) => (x.id === item.id ? item : x)) : [...d[key], item]
  }));
  const remove = (key, id) => setData((d) => ({ ...d, [key]: d[key].filter((x) => x.id !== id), ...(key === 'records' && { investigations: d.investigations.filter((i) => i.recordId !== id) }) }));
  const confirm = (message) => new Promise((resolve) => setAsk({ message, resolve }));
  const answer = (v) => { ask.resolve(v); setAsk(null); };

  return (
    <Ctx.Provider value={{ data, setData, upsert, remove, toast, confirm }}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 space-y-2" role="status">
        {toasts.map((t) => <div key={t.id} className="panel border-violet/50 !py-3 text-sm">{t.text}</div>)}
      </div>
      {ask && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4">
          <div className="panel w-full max-w-sm !bg-panel">
            <p className="mb-5">{ask.message}</p>
            <div className="flex justify-end gap-2">
              <button className="btn2" onClick={() => answer(false)}>Cancel</button>
              <button className="btn !bg-coral" onClick={() => answer(true)}>Confirm</button>
            </div>
          </div>
        </div>
      )}
    </Ctx.Provider>
  );
}