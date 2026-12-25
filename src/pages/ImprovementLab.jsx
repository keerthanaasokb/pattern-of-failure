import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useStore } from '../hooks/useStore';
import { uid, today, iso } from '../services/storageService';
import { detectPatterns, failures, matchRecord } from '../services/patternEngine';
import { Title, Field, Empty } from '../components/common/ui';

const shift = (s, n) => { const d = new Date(s + 'T12:00'); d.setDate(d.getDate() + n); return iso(d); };
const span = (a, b) => Math.round((new Date(b) - new Date(a)) / 864e5) + 1;

export default function ImprovementLab() {
  const { data, upsert, remove, confirm, toast } = useStore();
  const patterns = detectPatterns(data.records);
  const start = today();
  const fresh = { patternId: useLocation().state?.patternId || '', goal: '', action: '', measurement: 'Number of days completed', expected: '', start, end: shift(start, 13) };
  const [f, setF] = useState(fresh);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const create = (e) => {
    e.preventDefault();
    const p = patterns.find((x) => x.id === f.patternId);
    if (!p || !f.goal.trim() || !f.action.trim()) return toast('Choose a pattern and add a goal and action');
    if (!f.start || !f.end || f.end < f.start || span(f.start, f.end) > 90) return toast('Choose a date range of 1 to 90 days');
    upsert('experiments', { ...f, id: uid(), patternName: p.name, words: p.words, cats: p.cats, log: {}, milestones: [], outcome: '', status: 'active' });
    setF(fresh);
    toast('Experiment created');
  };

  const card = (x) => {
    const days = Array.from({ length: span(x.start, x.end) }, (_, i) => shift(x.start, i));
    const done = days.filter((d) => x.log[d]).length;
    const hits = (from, to) => failures(data.records).filter((r) => r.date >= from && r.date <= to && matchRecord(r, x).length).length;
    const elapsed = Math.max(0, Math.min(days.length, span(x.start, today())));
    const save = (patch) => upsert('experiments', { ...x, ...patch });
    return (
      <section key={x.id} className="panel space-y-3">
        <p className="text-xs text-violet">{x.patternName} · {x.start} to {x.end}</p>
        <h2 className="text-xl">{x.goal}</h2>
        <p className="text-sm text-mute">{x.action} · Measure: {x.measurement}{x.expected && ` · Expected: ${x.expected}`}</p>
        <div className="h-2 rounded bg-ink/10"><div className="h-2 rounded bg-mint transition-all" style={{ width: (done / days.length) * 100 + '%' }} /></div>
        <p className="text-sm">{done} of {days.length} days completed</p>
        <div className="flex flex-wrap gap-1">
          {days.map((d, i) => (
            <button key={d} title={d} aria-pressed={!!x.log[d]} disabled={d > today()} onClick={() => save({ log: { ...x.log, [d]: !x.log[d] } })}
              className={`h-8 w-8 rounded text-xs disabled:opacity-30 ${x.log[d] ? 'bg-mint text-black' : 'bg-ink/10'}`}>{i + 1}</button>
          ))}
        </div>
        <p className="text-sm">{elapsed ? `Matching failures: ${hits(shift(x.start, -elapsed), shift(x.start, -1))} in the ${elapsed} days before, ${hits(x.start, shift(x.start, elapsed - 1))} during.` : 'Comparison starts on the start date.'}</p>
        {x.milestones.map((m) => (
          <label key={m.id} className="flex gap-2 text-sm"><input type="checkbox" checked={m.done} onChange={() => save({ milestones: x.milestones.map((y) => (y.id === m.id ? { ...y, done: !y.done } : y)) })} />{m.text}</label>
        ))}
        <form onSubmit={(e) => {
          e.preventDefault();
          const text = e.target.m.value.trim();
          if (text) save({ milestones: [...x.milestones, { id: uid(), text, done: false }] });
          e.target.reset();
        }}><input name="m" aria-label="New milestone" className="input" placeholder="Add milestone and press Enter" /></form>
        <textarea aria-label="Outcome" className="input" placeholder="Record the outcome" value={x.outcome} onChange={(e) => save({ outcome: e.target.value })} />
        <div className="flex gap-2">
          <select aria-label="Status" className="input" value={x.status} onChange={(e) => save({ status: e.target.value })}>{['active', 'successful', 'unsuccessful', 'inconclusive'].map((s) => <option key={s}>{s}</option>)}</select>
          <button className="btn2 text-coral" onClick={async () => { if (await confirm('Delete this experiment?')) remove('experiments', x.id); }}>Delete</button>
        </div>
      </section>
    );
  };

  return (
    <>
      <Title sub="Turn a pattern into a small, measurable test.">Improvement Lab</Title>
      {patterns.length ? (
        <form onSubmit={create} className="panel mb-6 grid gap-3 md:grid-cols-2">
          <Field label="Pattern"><select className="input" value={f.patternId} onChange={set('patternId')}><option value="">Choose…</option>{patterns.map((p) => <option key={p.id} value={p.id}>{p.name}{!p.recurring && ' (low confidence)'}</option>)}</select></Field>
          {[['goal', 'Goal'], ['action', 'Daily action'], ['measurement', 'Measurement'], ['expected', 'Expected outcome'], ['start', 'Start', 'date'], ['end', 'End', 'date']].map(([k, l, t]) => (
            <Field key={k} label={l}><input className="input" type={t || 'text'} value={f[k]} onChange={set(k)} /></Field>
          ))}
          <button className="btn md:col-span-2">Create experiment</button>
        </form>
      ) : <Empty text="Experiments need a detected pattern first." to="/app/record" cta="Record a failure" />}
      <div className="grid items-start gap-5 xl:grid-cols-2">{data.experiments.map(card)}</div>
    </>
  );
}