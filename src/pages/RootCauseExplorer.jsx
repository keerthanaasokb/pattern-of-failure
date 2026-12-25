import { useState } from 'react';
import { useStore } from '../hooks/useStore';
import { uid } from '../services/storageService';
import { failures } from '../services/patternEngine';
import { Title, Empty } from '../components/common/ui';

const node = (parentId, text = '') => ({ id: uid(), parentId, text, control: 'Controllable', evidence: '' });

export default function RootCauseExplorer() {
  const { data, upsert, remove, confirm, toast } = useStore();
  const [id, setId] = useState('');
  const failed = failures(data.records);
  const record = failed.find((r) => r.id === id);
  const inv = data.investigations.find((i) => i.recordId === id);

  const update = (patch) => upsert('investigations', { ...inv, ...patch });
  const edit = (nid, patch) => update({ nodes: inv.nodes.map((n) => (n.id === nid ? { ...n, ...patch } : n)) });
  const below = (nid) => [nid, ...inv.nodes.filter((n) => n.parentId === nid).flatMap((n) => below(n.id))];
  const depth = (n) => (n.parentId ? 1 + depth(inv.nodes.find((x) => x.id === n.parentId)) : 0);

  const tree = (n) => (
    <div key={n.id} className="mt-3">
      <div className="panel max-w-xl space-y-2 !p-3">
        <p className="text-xs text-violet">{n.parentId ? `Why ${depth(n)}` : 'Problem'}</p>
        <input aria-label="Cause" className="input" placeholder="Why did this happen?" value={n.text} onChange={(e) => edit(n.id, { text: e.target.value })} />
        <input aria-label="Evidence" className="input" placeholder="Supporting evidence" value={n.evidence} onChange={(e) => edit(n.id, { evidence: e.target.value })} />
        <div className="flex flex-wrap gap-2">
          <select aria-label="Control" className="input !w-auto" value={n.control} onChange={(e) => edit(n.id, { control: e.target.value })}><option>Controllable</option><option>Uncontrollable</option></select>
          {n.parentId && (
            <select aria-label="Connected to" className="input !w-44" value={n.parentId} onChange={(e) => edit(n.id, { parentId: e.target.value })}>
              {inv.nodes.filter((x) => !below(n.id).includes(x.id)).map((x) => <option key={x.id} value={x.id}>Under: {x.text || 'untitled'}</option>)}
            </select>
          )}
          <button className="btn2" onClick={() => update({ nodes: [...inv.nodes, node(n.id)] })}>+ Why</button>
          {n.parentId && <button className="btn2 text-coral" onClick={async () => {
            if (await confirm('Delete this cause and everything under it?')) update({ nodes: inv.nodes.filter((x) => !below(n.id).includes(x.id)) });
          }}>Delete</button>}
        </div>
      </div>
      <div className="ml-3 border-l border-violet/40 pl-3 md:ml-6 md:pl-5">{inv.nodes.filter((x) => x.parentId === n.id).map(tree)}</div>
    </div>
  );

  return (
    <>
      <Title sub="The deepest answer is not automatically the root cause. Check it against evidence.">Root Cause Explorer</Title>
      {!failed.length ? <Empty text="Record a failure to investigate." to="/app/record" cta="Record a failure" /> : (
        <select aria-label="Failure" className="input max-w-xl" value={id} onChange={(e) => setId(e.target.value)}>
          <option value="">Choose a failure…</option>
          {failed.map((r) => <option key={r.id} value={r.id}>{r.title} ({r.date})</option>)}
        </select>
      )}
      {record && !inv && <button className="btn mt-4" onClick={() => upsert('investigations', { id: uid(), recordId: id, demo: record.demo, nodes: [node(null, record.title)], conclusion: '', validated: false })}>Start investigation</button>}
      {record && inv && <>
        <p className="mt-3 text-xs text-mute">Changes save automatically.</p>
        {inv.nodes.filter((n) => !n.parentId).map(tree)}
        <div className="panel mt-6 max-w-xl space-y-3">
          <textarea aria-label="Conclusion" className="input" placeholder="Your conclusion" value={inv.conclusion} onChange={(e) => update({ conclusion: e.target.value, validated: false })} />
          <label className="flex gap-2 text-sm"><input type="checkbox" checked={inv.validated} onChange={(e) => update({ validated: e.target.checked })} />I have checked this conclusion against evidence</label>
          <button className="btn2 text-coral" onClick={async () => { if (await confirm('Delete this investigation?')) { remove('investigations', inv.id); toast('Investigation deleted'); } }}>Delete investigation</button>
        </div>
      </>}
    </>
  );
}