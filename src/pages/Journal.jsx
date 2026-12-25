import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LayoutGrid, List, Pencil, Trash2 } from 'lucide-react';
import { useStore } from '../hooks/useStore';
import { CATEGORIES } from './RecordFailure';
import { Title, Empty } from '../components/common/ui';

export default function Journal() {
  const { data, remove, confirm, toast } = useStore();
  const [q, setQ] = useState({ text: '', cat: '', sev: '', from: '', to: '', sort: 'new' });
  const [view, setView] = useState(data.prefs.view);
  const [openId, setOpen] = useState(null);
  const set = (k) => (e) => setQ({ ...q, [k]: e.target.value });

  const freq = {};
  data.records.forEach((r) => r.categories.forEach((c) => (freq[c] = (freq[c] || 0) + 1)));
  const weight = (r) => Math.max(0, ...r.categories.map((c) => freq[c]));
  const rows = data.records
    .filter((r) => (r.title + ' ' + r.description).toLowerCase().includes(q.text.toLowerCase())
      && (!q.cat || r.categories.includes(q.cat)) && (!q.sev || r.severity === +q.sev)
      && (!q.from || r.date >= q.from) && (!q.to || r.date <= q.to))
    .sort((a, b) => q.sort === 'old' ? a.date.localeCompare(b.date) : q.sort === 'freq' ? weight(b) - weight(a) : b.date.localeCompare(a.date));

  const del = async (r) => {
    if (await confirm(`Delete “${r.title}”?`)) { remove('records', r.id); toast('Record deleted'); }
  };
  const labels = { expected: 'Expected', actual: 'Actual', goal: 'Goal', happened: 'What happened', belief: 'Your stated reason', different: 'Could have done', control: 'Within control', learned: 'Learned', similar: 'Seen before', nextTime: 'Next time' };

  return (
    <>
      <Title sub={`${rows.length} of ${data.records.length} records`}>Failure Journal</Title>
      <div className="mb-5 grid gap-2 sm:grid-cols-3 lg:grid-cols-7">
        <input aria-label="Search" className="input lg:col-span-2" placeholder="Search title or description" value={q.text} onChange={set('text')} />
        <select aria-label="Category" className="input" value={q.cat} onChange={set('cat')}><option value="">All categories</option>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
        <select aria-label="Severity" className="input" value={q.sev} onChange={set('sev')}><option value="">Any severity</option>{[1, 2, 3, 4, 5].map((n) => <option key={n}>{n}</option>)}</select>
        <input aria-label="From date" type="date" className="input" value={q.from} onChange={set('from')} />
        <input aria-label="To date" type="date" className="input" value={q.to} onChange={set('to')} />
        <select aria-label="Sort" className="input" value={q.sort} onChange={set('sort')}><option value="new">Newest</option><option value="old">Oldest</option><option value="freq">Frequent categories</option></select>
      </div>
      <div className="mb-4 flex gap-2">
        <button aria-label="Grid view" className="btn2" onClick={() => setView('grid')}><LayoutGrid size={16} /></button>
        <button aria-label="List view" className="btn2" onClick={() => setView('list')}><List size={16} /></button>
      </div>
      {!rows.length && <Empty text="Nothing matches." to="/app/record" cta="Record an attempt" />}
      <div className={view === 'grid' ? 'grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3' : 'space-y-3'}>
        {rows.map((r) => (
          <article key={r.id} className="panel transition hover:border-violet/60">
            <button className="w-full text-left" onClick={() => setOpen(openId === r.id ? null : r.id)}>
              <p className="text-xs text-mute">{r.date} · severity {r.severity} · {r.outcome}{r.draft && ' · DRAFT'}{r.demo && ' · demo'}</p>
              <h3 className="my-1 text-lg">{r.title}</h3>
              <p className="line-clamp-2 text-sm text-mute">{r.description || r.belief}</p>
            </button>
            <div className="mt-3 flex flex-wrap gap-1">{r.categories.map((c) => <span key={c} className="chip">{c}</span>)}</div>
            {openId === r.id && (
              <dl className="mt-4 space-y-2 border-t border-ink/10 pt-3 text-sm">
                <div><dt className="text-mute">Project</dt><dd>{r.project}</dd></div>
                {Object.entries(labels).map(([k, l]) => r[k] ? <div key={k}><dt className="text-mute">{l}</dt><dd>{r[k]}</dd></div> : null)}
              </dl>
            )}
            <div className="mt-3 flex gap-2">
              <Link aria-label="Edit" className="btn2" to={`/app/record/${r.id}`}><Pencil size={14} /></Link>
              <button aria-label="Delete" className="btn2 text-coral" onClick={() => del(r)}><Trash2 size={14} /></button>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}