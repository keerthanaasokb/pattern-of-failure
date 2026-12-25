import { Link } from 'react-router-dom';
import { useStore } from '../hooks/useStore';
import { analyse } from '../services/analyticsService';
import { detectPatterns } from '../services/patternEngine';
import { Trend, Bars } from '../components/charts/Charts';
import { Title, Empty } from '../components/common/ui';

export default function Dashboard() {
  const { data } = useStore();
  const a = analyse(data.records);
  const patterns = detectPatterns(data.records);
  const recurring = patterns.filter((p) => p.recurring);
  if (!a.total) return <><Title>Overview</Title><Empty text="No attempts yet." to="/app/record" cta="Record your first attempt" /></>;
  const stats = [['Attempts', a.total], ['Successful', a.success], ['Failed', a.failed], ['Top category', a.categories[0]?.name || 'None'], ['Recurring patterns', recurring.length], ['Improvement score', a.score ?? 'Needs 6']];
  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <Title sub="Score: 50 is unchanged; above 50 means your newer attempts succeed more often.">Overview</Title>
        <Link to="/app/record" className="btn">Record a failure</Link>
      </div>
      <div className="mb-8 grid grid-cols-2 gap-6 border-y border-ink/10 py-6 lg:grid-cols-6">
        {stats.map(([k, v]) => <div key={k}><p className="text-xs text-mute">{k}</p><p className="mt-1 text-2xl font-semibold">{v}</p></div>)}
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="panel lg:col-span-2"><h2 className="mb-3">Trend by month</h2><Trend data={a.months} /></div>
        <div className="panel"><h2 className="mb-3">Categories</h2><Bars data={a.categories} /></div>
        <div className="panel lg:col-span-2">
          <h2 className="mb-3">Most recurring patterns</h2>
          {recurring.length ? recurring.slice(0, 4).map((p) => (
            <Link to="/app/patterns" key={p.id} className="flex justify-between border-t border-ink/10 py-3 hover:text-violet"><span>{p.name}</span><span className="text-coral">{p.count}×</span></Link>
          )) : <p className="text-sm text-mute">Not enough evidence yet (3 matches needed).</p>}
          {recurring[0] && <p className="mt-3 rounded-lg bg-violet/10 p-3 text-sm">Latest insight: {recurring[0].percent}% of recorded failures match “{recurring[0].name}”. Possible next step: {recurring[0].actions[0].toLowerCase()}.</p>}
        </div>
        <div className="panel">
          <h2 className="mb-3">Recent activity</h2>
          {a.recent.map((r) => (
            <Link key={r.id} to={`/app/record/${r.id}`} className="block border-t border-ink/10 py-2 text-sm hover:text-violet">
              {r.title}<span className={`block text-xs ${r.outcome === 'failed' ? 'text-coral' : 'text-mint'}`}>{r.date} · {r.outcome}</span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}