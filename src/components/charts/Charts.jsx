import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, BarChart, Bar, CartesianGrid } from 'recharts';

const tip = { contentStyle: { background: '#121216', border: '1px solid #333', borderRadius: 8, color: '#fff' } };

export const Trend = ({ data }) => (
  <ResponsiveContainer width="100%" height={230}>
    <AreaChart data={data}>
      <CartesianGrid stroke="#8883" vertical={false} />
      <XAxis dataKey="month" fontSize={11} /><YAxis allowDecimals={false} width={25} fontSize={11} />
      <Tooltip {...tip} />
      <Area dataKey="failed" stroke="#FF5C70" fill="#FF5C7033" />
      <Area dataKey="success" stroke="#65D6A5" fill="#65D6A522" />
    </AreaChart>
  </ResponsiveContainer>
);

export const Bars = ({ data }) => (
  <ResponsiveContainer width="100%" height={Math.max(180, data.length * 38)}>
    <BarChart data={data} layout="vertical">
      <XAxis type="number" hide /><YAxis type="category" dataKey="name" width={140} fontSize={11} />
      <Tooltip {...tip} cursor={false} />
      <Bar dataKey="value" fill="#9B7CFF" radius={6} />
    </BarChart>
  </ResponsiveContainer>
);