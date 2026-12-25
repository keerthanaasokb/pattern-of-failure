import { Link } from 'react-router-dom';

export const Title = ({ children, sub }) => (
  <div className="mb-6">
    <h1 className="text-3xl font-semibold tracking-tight">{children}</h1>
    {sub && <p className="mt-1 text-sm text-mute">{sub}</p>}
  </div>
);
export const Field = ({ label, children }) => (
  <label className="block"><span className="mb-1 block text-sm text-mute">{label}</span>{children}</label>
);
export const Empty = ({ text, to, cta }) => (
  <div className="rounded-2xl border border-dashed border-ink/20 p-10 text-center text-mute">
    <p>{text}</p>
    {to && <Link className="btn mt-4" to={to}>{cta}</Link>}
  </div>
);