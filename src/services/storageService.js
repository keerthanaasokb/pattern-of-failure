// Swap these functions for Supabase calls later.
const KEY = 'pof:v1';
export const uid = () => Math.random().toString(36).slice(2) + Date.now().toString(36);
export const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const today = () => iso(new Date());

export const load = () => {
  try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; }
};
export const save = (data) => {
  try { localStorage.setItem(KEY, JSON.stringify(data)); return true; } catch { return false; }
};