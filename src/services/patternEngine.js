export const THEMES = [
  { id: 'deadline', name: 'Planning & deadline management', cats: ['Procrastination', 'Poor planning'],
    words: ['too late', 'procrastinat', 'deadline', 'time management', 'underestimat', 'last minute', 'no plan', 'timeline', 'milestone'],
    causes: ['Tasks may be too large to start', 'Time estimates may not use past durations'],
    actions: ['Split work into tasks under 2 hours', 'Set a midpoint deadline', 'Add a 30% time buffer'] },
  { id: 'preparation', name: 'Lack of preparation', cats: ['Lack of preparation', 'Lack of knowledge'],
    words: ['unprepared', 'did not prepare', 'didnt prepare', 'did not practice', 'didnt know', 'did not know', 'not enough research', 'revision'],
    causes: ['Required skills may not be identified early'],
    actions: ['Write a readiness checklist', 'Do a small rehearsal first'] },
  { id: 'communication', name: 'Communication breakdowns', cats: ['Communication problems'],
    words: ['miscommunicat', 'communication', 'misunderst', 'no reply', 'unclear requirement', 'did not ask'],
    causes: ['Expectations may not be written down'],
    actions: ['Confirm requirements in writing', 'Schedule a short weekly check-in'] },
  { id: 'abandon', name: 'Abandoning or inconsistent execution', cats: ['Inconsistent execution'],
    words: ['gave up', 'abandon', 'stopped working', 'lost motivation', 'lost interest', 'inconsistent', 'skipped'],
    causes: ['Progress may not be visible enough', 'Scope may exceed available time'],
    actions: ['Define a minimum daily action', 'Review progress weekly'] },
  { id: 'scope', name: 'Unrealistic expectations', cats: ['Unrealistic expectations'],
    words: ['too ambitious', 'too much', 'scope', 'unrealistic', 'overcommit'],
    causes: ['Goals may be set before constraints are checked'],
    actions: ['Define the smallest acceptable result', 'Cut one feature before starting'] },
  { id: 'technical', name: 'Technical obstacles', cats: ['Technical difficulty'],
    words: ['bug', 'crash', 'error', 'server', 'compile', 'technical'],
    causes: ['Risky parts may be attempted late'],
    actions: ['Prototype the riskiest part first', 'Keep a troubleshooting log'] },
  { id: 'resources', name: 'Resource constraints', cats: ['Resource limitations'],
    words: ['budget', 'no money', 'no access', 'equipment', 'not enough time'],
    causes: ['Needs may not be checked before starting'],
    actions: ['List required resources up front', 'Prepare a fallback option'] }
];

const STOP = new Set('the a an and or to of in on for i it was is my we with not too did didnt have had that this but so at be as from me again very started could would because work project time'.split(' '));
export const normalise = (s = '') => s.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
const textOf = (r) => normalise([r.title, r.description, r.actual, r.happened, r.belief].filter(Boolean).join(' . '));
export const failures = (rows) => rows.filter((r) => !r.draft && r.outcome === 'failed');

export function matchRecord(r, theme) {
  const text = textOf(r);
  const reasons = [];
  (r.categories || []).filter((c) => theme.cats.includes(c)).forEach((c) => reasons.push(`Reported category: ${c}`));
  theme.words.filter((w) => text.includes(w)).forEach((w) => reasons.push(`Inferred from text: “${w}”`));
  return reasons;
}

function summarise(base, hits, total) {
  const dates = hits.map((h) => h.record.date).sort();
  const projects = new Set(hits.map((h) => normalise(h.record.project))).size;
  const count = hits.length;
  return {
    ...base, hits, count, projects,
    first: dates[0], latest: dates[dates.length - 1],
    percent: Math.round((count / total) * 100),
    severity: +(hits.reduce((s, h) => s + Number(h.record.severity || 3), 0) / count).toFixed(1),
    recurring: count >= 3,
    confidence: count >= 5 && projects >= 2 ? 'High' : count >= 3 ? 'Medium' : 'Low'
  };
}

export function detectPatterns(rows) {
  const failed = failures(rows);
  const out = [];
  THEMES.forEach((t) => {
    const hits = failed.map((record) => ({ record, reasons: matchRecord(record, t) })).filter((h) => h.reasons.length);
    if (hits.length >= 2) out.push(summarise(t, hits, failed.length));
  });

  // Repeated wording not covered by a theme: always low confidence
  const known = THEMES.flatMap((t) => t.words).join(' ');
  const words = {};
  failed.forEach((record) => {
    new Set(normalise(record.belief).split(' ')).forEach((w) => {
      if (w.length > 3 && !STOP.has(w) && !known.includes(w)) (words[w] ||= []).push({ record, reasons: [`Your stated reason mentions “${w}”`] });
    });
  });
  Object.entries(words).filter(([, h]) => h.length >= 3).slice(0, 4).forEach(([w, hits]) => {
    out.push({ ...summarise({ id: 'word-' + w, name: `Repeated wording: “${w}”`, words: [w], cats: [], causes: ['Unknown. Review the records'], actions: ['Investigate in Root Cause Explorer'] }, hits, failed.length), recurring: false, confidence: 'Low' });
  });
  return out.sort((a, b) => b.count - a.count);
}