import { useState } from 'react';
import { NavLink, Outlet, useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, PlusCircle, BookOpen, Network, GitBranch, FlaskConical, FileText, Settings, Menu, X } from 'lucide-react';
import { useStore } from '../../hooks/useStore';

const nav = [
  ['', 'Overview', LayoutDashboard], ['record', 'Record Failure', PlusCircle], ['journal', 'Failure Journal', BookOpen],
  ['patterns', 'Pattern Analysis', Network], ['causes', 'Root Cause Explorer', GitBranch], ['lab', 'Improvement Lab', FlaskConical],
  ['reports', 'Reports', FileText], ['settings', 'Settings', Settings]
];

export default function AppLayout() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { data } = useStore();
  return (
    <div className="min-h-screen md:flex">
      <header className="flex items-center justify-between border-b border-ink/10 p-4 md:hidden">
        <b className="text-sm tracking-widest">PATTERN OF FAILURE</b>
        <button aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </header>
      <aside className={`${open ? 'block' : 'hidden'} shrink-0 border-r border-ink/10 bg-panel p-4 md:sticky md:top-0 md:block md:h-screen md:w-60`}>
        <Link to="/" className="mb-8 hidden text-sm font-bold tracking-widest md:block">PATTERN<span className="text-violet"> OF </span>FAILURE</Link>
        <nav className="space-y-1">
          {nav.map(([to, label, Icon]) => (
            <NavLink key={label} end to={`/app/${to}`} onClick={() => setOpen(false)}
              className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition hover:bg-ink/5 ${isActive ? 'bg-violet/15 text-violet' : 'text-mute'}`}>
              <Icon size={16} />{label}
            </NavLink>
          ))}
        </nav>
        {data.profile.name && <p className="mt-8 px-3 text-xs text-mute">Workspace of {data.profile.name}</p>}
      </aside>
      <main className="min-w-0 flex-1 p-4 md:p-10">
        {data.records.some((r) => r.demo) && <p className="no-print mb-4 text-xs text-violet">Demo data is included. Manage it in Settings.</p>}
        <motion.div key={pathname} initial={data.prefs.motion ? { opacity: 0, y: 8 } : false} animate={{ opacity: 1, y: 0 }}>
          <Outlet />
        </motion.div>
      </main>
    </div>
  );
}