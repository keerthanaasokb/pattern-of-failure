import { iso } from '../services/storageService';

const ago = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return iso(d); };
const rows = [
  [150, 'Physics lab report', 'University', 'failed', ['Procrastination'], 'Started too late', 3],
  [128, 'Portfolio website', 'Portfolio', 'failed', ['Poor planning'], 'Poor time management', 4],
  [105, 'Hackathon entry', 'Hackathon', 'failed', ['Procrastination'], 'Procrastinated until the deadline', 4],
  [86, 'Group presentation', 'University', 'failed', ['Communication problems'], 'Miscommunication about who did which slides', 3],
  [70, 'Mobile app prototype', 'Side project', 'failed', ['Unrealistic expectations'], 'Underestimated the workload', 5],
  [55, 'Statistics quiz', 'University', 'success', [], '', 1],
  [40, 'Research essay', 'University', 'failed', ['Poor planning'], 'Started too late again', 4],
  [28, 'API integration', 'Side project', 'failed', ['Technical difficulty'], 'Server error I did not know how to fix', 3],
  [14, 'Coding assignment', 'University', 'success', [], '', 1],
  [5, 'Demo video', 'Portfolio', 'success', [], '', 1]
];

export const demoRecords = () => rows.map(([n, title, project, outcome, categories, belief, severity], i) => ({
  id: 'demo-' + i, demo: true, draft: false, title, project, outcome, categories, belief, severity,
  date: ago(n), description: belief || 'Completed as planned.', expected: 'Finish on time', actual: outcome === 'success' ? 'Finished' : 'Fell short',
  goal: '', happened: '', different: '', control: 'Partly', learned: '', similar: 'Not sure', nextTime: ''
}));