import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, PlusCircle, Network, FlaskConical } from 'lucide-react';
import { detectPatterns } from '../services/patternEngine';
import { demoRecords } from '../data/demo';

const dots = [[60, 60], [200, 40], [330, 110], [90, 220], [230, 170], [340, 260], [180, 290]];
const links = [[0, 4], [1, 4], [2, 4], [3, 4], [4, 5], [4, 6], [1, 2], [3, 6]];

export default function Landing() {
  const sample = detectPatterns(demoRecords()).slice(0, 3);
  return (
    <div className="mx-auto max-w-6xl px-5">
      <header className="flex justify-between py-6"><b className="tracking-widest">PATTERN OF FAILURE</b><Link to="/app" className="btn2">Open app</Link></header>
      <section className="grid items-center gap-10 py-16 md:grid-cols-2">
        <div>
          <p className="mb-4 text-sm text-violet">Your failures are data. Learn to read them.</p>
          <h1 className="text-5xl font-semibold leading-tight tracking-tight md:text-6xl">Failure isn't random. It leaves patterns.</h1>
          <p className="my-6 text-mute">Record what went wrong, see what repeats, investigate why, and test a change.</p>
          <Link to="/app" className="btn">Start analysing your failures <ArrowRight size={16} /></Link>
        </div>
        <svg viewBox="0 0 400 330" aria-hidden="true">
          {links.map(([a, b], i) => (
            <motion.line key={i} x1={dots[a][0]} y1={dots[a][1]} x2={dots[b][0]} y2={dots[b][1]} stroke="#9B7CFF"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1, opacity: [0.15, 0.7, 0.15] }}
              transition={{ pathLength: { duration: 1.5 }, opacity: { duration: 4, delay: i / 3, repeat: Infinity } }} />
          ))}
          {dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i === 4 ? 16 : 7} fill={i === 4 ? '#FF5C70' : '#9B7CFF'} />)}
        </svg>
      </section>
      <section className="grid gap-8 border-y border-ink/10 py-14 md:grid-cols-3">
        {[[PlusCircle, '01 Record', 'Capture context and your own explanation.'], [Network, '02 Detect', 'Transparent rules surface repeats and show the evidence.'], [FlaskConical, '03 Experiment', 'Try one change and compare before and after.']].map(([Icon, t, d]) => (
          <div key={t}><Icon className="text-violet" /><h3 className="mt-3 text-xl">{t}</h3><p className="text-sm text-mute">{d}</p></div>
        ))}
      </section>
      <section className="py-14">
        <h2 className="mb-6 text-2xl">Sample analytics (demo data)</h2>
        {sample.map((p) => (
          <div key={p.id} className="mb-4">
            <div className="flex justify-between text-sm"><span>{p.name}</span><span className="text-mute">{p.percent}% of failures</span></div>
            <div className="mt-1 h-2 rounded bg-ink/10"><div className="h-2 rounded bg-gradient-to-r from-violet to-coral" style={{ width: p.percent + '%' }} /></div>
          </div>
        ))}
        <Link to="/app/record" className="btn mt-6">Start analysing your failures</Link>
      </section>
      <footer className="border-t border-ink/10 py-8 text-xs text-mute">Pattern of Failure. Data stays in your browser. Not a diagnostic tool.</footer>
    </div>
  );
}