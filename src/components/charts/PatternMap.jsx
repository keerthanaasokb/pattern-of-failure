export default function PatternMap({ patterns, selected, onSelect }) {
  const records = [...new Map(patterns.flatMap((p) => p.hits.map((h) => [h.record.id, h.record]))).values()];
  const height = Math.max(260, records.length * 34, patterns.length * 60);
  const y = (i, n) => ((i + 0.5) * height) / n;
  return (
    <div className="panel overflow-x-auto">
      <svg viewBox={`0 0 700 ${height}`} className="w-full min-w-[600px]">
        {patterns.map((p, i) => p.hits.map((h) => {
          const j = records.findIndex((r) => r.id === h.record.id);
          const on = !selected || selected === p.id;
          return <path key={p.id + h.record.id} fill="none" stroke="#9B7CFF" opacity={on ? 0.55 : 0.07}
            d={`M230 ${y(j, records.length)} C340 ${y(j, records.length)} 340 ${y(i, patterns.length)} 450 ${y(i, patterns.length)}`} />;
        }))}
        {records.map((r, i) => (
          <text key={r.id} x="222" y={y(i, records.length) + 4} textAnchor="end" fontSize="12" fill="currentColor">{r.title.slice(0, 30)}</text>
        ))}
        {patterns.map((p, i) => (
          <g key={p.id} className="cursor-pointer" onClick={() => onSelect(selected === p.id ? null : p.id)}>
            <circle cx="450" cy={y(i, patterns.length)} r={5 + p.count} fill={p.recurring ? '#FF5C70' : '#777'} />
            <text x="470" y={y(i, patterns.length) + 4} fontSize="12" fill="currentColor">{p.name}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}