import { useStore, blank } from '../hooks/useStore';
import { demoRecords } from '../data/demo';
import { download } from '../services/exportService';
import { Title, Field } from '../components/common/ui';

export default function Settings() {
  const { data, setData, toast, confirm } = useStore();
  const pref = (k, v) => setData({ ...data, prefs: { ...data.prefs, [k]: v } });
  const withoutDemo = (d) => ({ ...d, records: d.records.filter((r) => !r.demo), investigations: d.investigations.filter((i) => !i.demo || d.records.some((r) => r.id === i.recordId && !r.demo)) });
  return (
    <div className="max-w-xl space-y-5">
      <Title>Settings</Title>
      <div className="panel space-y-4">
        <Field label="Your name"><input className="input" value={data.profile.name} onChange={(e) => setData({ ...data, profile: { name: e.target.value } })} /></Field>
        <Field label="Theme"><select className="input" value={data.prefs.theme} onChange={(e) => pref('theme', e.target.value)}><option>dark</option><option>light</option></select></Field>
        <Field label="Default journal view"><select className="input" value={data.prefs.view} onChange={(e) => pref('view', e.target.value)}><option>grid</option><option>list</option></select></Field>
        <label className="flex gap-2 text-sm"><input type="checkbox" checked={data.prefs.motion} onChange={(e) => pref('motion', e.target.checked)} />Page animations</label>
      </div>
      <div className="panel flex flex-wrap gap-2">
        <button className="btn2" onClick={() => download('my-data.json', JSON.stringify(withoutDemo(data), null, 2), 'application/json')}>Export personal data</button>
        <button className="btn2" onClick={() => { setData((d) => { const c = withoutDemo(d); return { ...c, records: [...c.records, ...demoRecords().filter((r) => !c.records.some((x) => x.id === r.id))] }; }); toast('Demo data reset'); }}>Load / reset demo data</button>
        <button className="btn2" onClick={() => { setData(withoutDemo); toast('Demo data removed'); }}>Remove demo data</button>
        <button className="btn2 text-coral" onClick={async () => {
          if (await confirm('Permanently delete your records, investigations, experiments and profile? Demo records stay.')) {
            setData((d) => ({ ...blank(), prefs: d.prefs, records: d.records.filter((r) => r.demo), investigations: d.investigations.filter((i) => i.demo && d.records.some((r) => r.id === i.recordId && r.demo)) }));
            toast('Personal data deleted');
          }
        }}>Delete personal data</button>
      </div>
    </div>
  );
}