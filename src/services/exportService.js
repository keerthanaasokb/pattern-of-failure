export function download(name, text, type) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  a.click();
  URL.revokeObjectURL(a.href);
}

export function exportCSV(records) {
  const cols = ['title', 'date', 'project', 'outcome', 'categories', 'severity', 'description', 'belief', 'learned', 'nextTime', 'draft'];
  const cell = (v) => {
    let s = Array.isArray(v) ? v.join('; ') : String(v ?? '');
    if (/^[=+\-@]/.test(s)) s = "'" + s; // block spreadsheet formulas
    return `"${s.replace(/"/g, '""')}"`;
  };
  download('failures.csv', [cols.join(','), ...records.map((r) => cols.map((c) => cell(r[c])).join(','))].join('\n'), 'text/csv');
}