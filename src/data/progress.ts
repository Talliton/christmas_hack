// Progress lives in this browser only. Nothing is sent anywhere.
export type Lesson = { id: string; tool: 'modal' | 'devin' | 'both'; title: string; mins: string; href: string };
export const lessons: Lesson[] = [
  { id: 'modal-play', tool: 'modal', title: 'Play the Modal model', mins: '2 min', href: '/tools/modal/#play' },
  { id: 'modal-exercise', tool: 'modal', title: 'Stop the slow calls', mins: '3 min', href: '/tools/modal/#exercise' },
  { id: 'modal-tutorial', tool: 'modal', title: 'Put a function online', mins: '5 min', href: '/tools/modal/#tutorial' },
  { id: 'modal-quiz', tool: 'modal', title: 'Modal quiz', mins: '2 min', href: '/tools/modal/#quiz' },
  { id: 'devin-play', tool: 'devin', title: 'Play the Devin model', mins: '2 min', href: '/tools/devin/#play' },
  { id: 'devin-exercise', tool: 'devin', title: 'Fix a vague task', mins: '3 min', href: '/tools/devin/#exercise' },
  { id: 'devin-tutorial', tool: 'devin', title: 'From task to merged change', mins: '5 min', href: '/tools/devin/#tutorial' },
  { id: 'devin-quiz', tool: 'devin', title: 'Devin quiz', mins: '2 min', href: '/tools/devin/#quiz' },
  { id: 'both-play', tool: 'both', title: 'Watch Devin work on Modal', mins: '2 min', href: '/setups/devin-on-modal/#play' },
];
const KEY = 'ai-library-progress';
export type Done = Record<string, string>;
export const day = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export function load(): Done { try { const x = JSON.parse(localStorage.getItem(KEY) ?? '{}'); return x && typeof x === 'object' ? x : {}; } catch { return {}; } }
export function finish(id: string) {
  const d = load();
  if (d[id]) return;
  try { localStorage.setItem(KEY, JSON.stringify({ ...d, [id]: day(new Date()) })); } catch { /* storage is off */ }
  window.dispatchEvent(new Event('progress'));
}
export function clear() { try { localStorage.removeItem(KEY); } catch { /* storage is off */ } window.dispatchEvent(new Event('progress')); }
