import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useStore } from '../hooks/useStore';
import { uid, today } from '../services/storageService';
import { Title, Field } from '../components/common/ui';

export const CATEGORIES = ['Procrastination', 'Poor planning', 'Lack of preparation', 'Technical difficulty', 'Communication problems', 'Resource limitations', 'Inconsistent execution', 'Unrealistic expectations', 'Lack of knowledge', 'External circumstances', 'Other'];
const steps = ['Basics', 'Classification', 'Context', 'Reflection'];

export default function RecordFailure() {
  const { id } = useParams();
  const { data, upsert, toast } = useStore();
  const go = useNavigate();
  const existing = data.records.find((r) => r.id === id);
  const [step, setStep] = useState(0);
  const [error, setError] = useState('');
  const [f, setF] = useState(existing || { id: uid(), title: '', date: today(), project: '', outcome: 'failed', description: '', expected: '', actual: '', categories: [], goal: '', happened: '', belief: '', different: '', control: 'Partly', severity: 3, learned: '', similar: 'Not sure', nextTime: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const input = (k, label, type = 'text') => (
    <Field label={label}>
      {type === 'area'
        ? <textarea className="input" rows="3" value={f[k]} onChange={set(k)} />
        : <input className="input" type={type} max={type === 'date' ? today() : undefined} value={f[k]} onChange={set(k)} />}
    </Field>
  );
  const select = (k, label, options) => (
    <Field label={label}><select className="input" value={f[k]} onChange={set(k)}>{options.map((o) => <option key={o}>{o}</option>)}</select></Field>
  );
  const basicsOk = f.title.trim() && f.project.trim() && f.date;

  const store = (draft) => {
    if (draft && !f.title.trim()) return setError('A draft needs a title.');
    if (!draft && !basicsOk) { setStep(0); return setError('Title, date and project are required.'); }
    if (!draft && f.outcome === 'failed' && !f.categories.length) { setStep(1); return setError('Choose at least one category.'); }
    upsert('records', { ...f, date: f.date || today(), draft, demo: false });
    toast(draft ? 'Draft saved' : 'Attempt saved');
    go('/app/journal');
  };

  return (
    <div className="max-w-2xl">
      <Title sub={`Step ${step + 1} of 4`}>{existing ? 'Edit attempt' : 'Record an attempt'}</Title>
      <div className="mb-5 flex gap-2">
        {steps.map((s, i) => (
          <button key={s} onClick={() => setStep(i)} className={`flex-1 border-t-2 pt-2 text-left text-xs ${i <= step ? 'border-violet' : 'border-ink/15 text-mute'}`}>{s}</button>
        ))}
      </div>
      <div className="panel space-y-4">
        {step === 0 && <>
          {input('title', 'Title *')}{input('date', 'Date *', 'date')}{input('project', 'Project or activity *')}
          {select('outcome', 'Result', ['failed', 'success'])}
          {input('description', 'Short description', 'area')}{input('expected', 'Expected outcome')}{input('actual', 'Actual outcome')}
        </>}
        {step === 1 && (
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => {
              const on = f.categories.includes(c);
              return <button key={c} aria-pressed={on} className={`btn2 ${on ? '!border-violet bg-violet/20' : ''}`}
                onClick={() => setF({ ...f, categories: on ? f.categories.filter((x) => x !== c) : [...f.categories, c] })}>{c}</button>;
            })}
          </div>
        )}
        {step === 2 && <>
          {input('goal', 'What were you trying to achieve?', 'area')}{input('happened', 'What happened?', 'area')}
          {input('belief', 'What do you believe went wrong?', 'area')}{input('different', 'What could you have done differently?', 'area')}
          {select('control', 'Was this within your control?', ['Yes', 'Partly', 'No'])}
          <Field label={`Impact severity: ${f.severity} of 5`}><input type="range" min="1" max="5" className="w-full accent-violet" value={f.severity} onChange={(e) => setF({ ...f, severity: +e.target.value })} /></Field>
        </>}
        {step === 3 && <>
          {input('learned', 'What did you learn?', 'area')}
          {select('similar', 'Have you experienced something similar before?', ['Yes', 'No', 'Not sure'])}
          {input('nextTime', 'What will you change next time?', 'area')}
        </>}
        {error && <p role="alert" className="text-sm text-coral">{error}</p>}
        <div className="flex flex-wrap justify-between gap-2 pt-2">
          <button className="btn2" disabled={!step} onClick={() => setStep(step - 1)}>Back</button>
          <div className="flex gap-2">
            <button className="btn2" onClick={() => store(true)}>Save draft</button>
            {step < 3 ? <button className="btn" onClick={() => { setError(''); setStep(step + 1); }}>Next</button> : <button className="btn" onClick={() => store(false)}>Submit</button>}
          </div>
        </div>
      </div>
    </div>
  );
}