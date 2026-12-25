import { failures } from './patternEngine';

const tally = (list) => Object.entries(list.reduce((m, k) => ({ ...m, [k]: (m[k] || 0) + 1 }), {}))
  .map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);

export function analyse(records) {
  const all = records.filter((r) => !r.draft).sort((a, b) => a.date.localeCompare(b.date));
  const failed = failures(all);
  const months = {};
  all.forEach((r) => {
    const m = r.date.slice(0, 7);
    months[m] ||= { month: m, failed: 0, success: 0 };
    months[m][r.outcome === 'failed' ? 'failed' : 'success']++;
  });
  let score = null;
  if (all.length >= 6) {
    const half = Math.floor(all.length / 2);
    const rate = (a) => (a.filter((r) => r.outcome === 'success').length / a.length) * 100;
    score = Math.round(50 + (rate(all.slice(half)) - rate(all.slice(0, half))) / 2);
  }
  return {
    total: all.length, failed: failed.length, success: all.length - failed.length, score,
    categories: tally(failed.flatMap((r) => r.categories || [])),
    projects: tally(failed.map((r) => r.project)),
    months: Object.values(months),
    recent: [...all].reverse().slice(0, 5)
  };
}