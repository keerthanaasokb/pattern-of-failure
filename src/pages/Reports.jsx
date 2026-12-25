import { useStore } from '../hooks/useStore';
import { analyse } from '../services/analyticsService';
import { detectPatterns } from '../services/patternEngine';
import { exportCSV } from '../services/exportService';
import { Trend, Bars } from '../components/charts/Charts';
import { Title, Empty } from '../components/common/ui';

export default function Reports() {
  const { data } = useStore();
  const a = analyse(data.records);
  const patterns = detectPatterns(data.records).filter((p) => p.recurring);
  if (!a.total) return <><Title>Reports</Title><Empty text="No data to report." to="/app/record" cta="Record an attempt" /></>;
  const [prev, last] = [a.months.at(-2), a.months.at(-1)];
  return (
    <div className="space-y-5">
      <Title sub={`${a.failed} failures out of ${a.total} attempts${data.records.some((r) => r.demo) ? ' (includes demo data)' : ''}`}>Report</Title>
      <div className="no-print flex gap-2">
        <button className="btn" onClick={() => exportCSV(data.records)}>Export CSV</button>
        <button className="btn2" onClick={() => window.print()}>Print / Save as PDF</button>
      </div>
      <div className="panel"><h2>Monthly trend</h2><Trend data={a.months} />
        {prev && <p className="text-sm text-mute">Historical comparison: {last.month} had {last.failed} failure(s); {prev.month}, the previous month with records, had {prev.failed}.</p>}
      </div>
      <div className="panel"><h2>Failure categories</h2><Bars data={a.categories} /></div>
      <div className="panel"><h2>Failures by project</h2><Bars data={a.projects} /></div>
      <div className="panel"><h2 className="mb-2">Recurring patterns and recommendations</h2>
        {patterns.length ? patterns.map((p) => <p key={p.id} className="py-1 text-sm"><b>{p.name}</b> ({p.count}×, {p.confidence}): {p.actions.join('; ')}</p>) : <p className="text-sm text-mute">Not enough evidence yet.</p>}
      </div>
      <div className="panel"><h2 className="mb-2">Experiment outcomes</h2>
        {data.experiments.length ? data.experiments.map((x) => <p key={x.id} className="py-1 text-sm">{x.goal}: {x.status}. {x.outcome}</p>) : <p className="text-sm text-mute">No experiments yet.</p>}
      </div>
    </div>
  );
}