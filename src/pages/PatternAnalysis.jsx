import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../hooks/useStore';
import { detectPatterns } from '../services/patternEngine';
import PatternMap from '../components/charts/PatternMap';
import { Title, Empty } from '../components/common/ui';

export default function PatternAnalysis() {
  const { data } = useStore();
  const [sel, setSel] = useState(null);
  const patterns = detectPatterns(data.records);
  const shown = patterns.filter((p) => !sel || p.id === sel);
  return (
    <>
      <Title sub="Rule-based matches, not diagnoses or proven causes. Click a node to focus.">Pattern Analysis</Title>
      {!patterns.length ? <Empty text="At least two matching failures are needed." to="/app/record" cta="Record a failure" /> : <>
        <PatternMap patterns={patterns} selected={shown.length && sel} onSelect={setSel} />
        <div className="mt-6 space-y-5">
          {(shown.length ? shown : patterns).map((p) => (
            <section key={p.id} className={`border-l-2 pl-5 ${p.recurring ? 'border-coral' : 'border-ink/20'}`}>
              <h2 className="text-xl">{p.name}</h2>
              <p className="text-sm text-mute">{p.recurring ? 'Recurring pattern' : 'Low-confidence observation'} · {p.confidence} confidence · {p.count} occurrences in {p.projects} project(s) · {p.percent}% of failures · avg severity {p.severity}/5 · {p.first} to {p.latest}</p>
              <div className="mt-3 grid gap-5 md:grid-cols-2">
                <div>
                  <h3 className="mb-1 text-sm text-violet">Evidence</h3>
                  {p.hits.map((h) => (
                    <Link key={h.record.id} to={`/app/record/${h.record.id}`} className="block py-1 text-sm hover:text-violet">
                      {h.record.title}<span className="block text-xs text-mute">{h.reasons.join(' · ')}</span>
                    </Link>
                  ))}
                </div>
                <div className="text-sm">
                  <h3 className="text-violet">Possible causes (hypotheses)</h3>
                  <ul className="mb-3 list-disc pl-5">{p.causes.map((c) => <li key={c}>{c}</li>)}</ul>
                  <h3 className="text-violet">Corrective actions</h3>
                  <ul className="mb-3 list-disc pl-5">{p.actions.map((c) => <li key={c}>{c}</li>)}</ul>
                  <Link className="btn2" to="/app/lab" state={{ patternId: p.id }}>Create experiment</Link>
                </div>
              </div>
            </section>
          ))}
        </div>
      </>}
    </>
  );
}