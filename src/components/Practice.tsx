import { useEffect, useState } from 'react';
import { finish } from '../data/progress';
import s from './practice.module.css';

/* ---------- Guided tutorial: pick the right move, see what happens ---------- */
export type Move = { text: string; ok?: boolean; why: string };
export type Stage = { title: string; task: string; moves: Move[]; shows: string; source: string };
export function Tutorial({ lesson, stages, color, done }: { lesson: string; stages: Stage[]; color: string; done: string }) {
  const [at, setAt] = useState(0);
  const [miss, setMiss] = useState('');
  const [open, setOpen] = useState(false);
  const st = stages[at];
  useEffect(() => { if (!st) finish(lesson); }, [st, lesson]);
  return (
    <div className={s.tutorial} style={{ ['--c' as string]: `var(--${color})` }}>
      <ol className={s.track} aria-label="Progress">{stages.map((x, k) => <li key={x.title} data-done={k < at || undefined} aria-current={k === at ? 'step' : undefined}>{x.title}</li>)}</ol>
      {st ? (
        <div className={s.body}>
          <h3>{st.task}</h3>
          {st.moves.map((m) => <button key={m.text} type="button" className={`pill ${s.move}`} disabled={open} data-right={(open && m.ok) || undefined} onClick={() => { if (m.ok) { setOpen(true); setMiss(''); } else setMiss(m.why); }}><code>{m.text}</code></button>)}
          <div role="status" className={s.reply}>
            {miss && <p>Not that one. {miss}</p>}
            {open && <><p><b>That works.</b> {st.moves.find((m) => m.ok)!.why}</p><pre>{st.shows}</pre><div className="row"><button type="button" className="btn" onClick={() => { setOpen(false); setAt(at + 1); }}>{at === stages.length - 1 ? 'Finish' : 'Next step'}</button>{st.source ? <a className="small" href={st.source}>Source</a> : <span className="small mute">Checked in version 1.7.0 of the tool</span>}</div></>}
          </div>
        </div>
      ) : <div className={s.body} role="status"><h3>{done}</h3><button type="button" className="btn alt" onClick={() => setAt(0)}>Replay from the start</button></div>}
      <p className="small mute">Practice only. Nothing here touches a real account. Based on the docs, not run by us.</p>
    </div>
  );
}

/* ---------- Modal exercise: stop the slow calls ---------- */
const calls = [0, 2, 4, 15], END = 35;
const windows = { '1 minute': 1, '5 minutes': 5, '20 minutes': 20 };
export function ColdStartLab() {
  const [min, setMin] = useState(0);
  const [w, setW] = useState<keyof typeof windows>('1 minute');
  const gap = windows[w];
  const cold = calls.map((t, i) => min === 0 && (i === 0 || t - calls[i - 1]! > gap));
  const paid = min ? END : calls.reduce((n, t, i) => n + Math.min(gap, (calls[i + 1] ?? END) - t), 0);
  const slow = cold.filter(Boolean).length;
  const now = slow === 0 ? 1 : slow === 1 && min === 0 ? 0 : -1;
  const [goal, setGoal] = useState([false, false]);
  useEffect(() => { if (now >= 0) setGoal((g) => g.map((x, i) => x || i === now)); }, [now]);
  useEffect(() => { if (goal[0] && goal[1]) finish('modal-exercise'); }, [goal]);
  return (
    <div className={s.lab} style={{ ['--c' as string]: 'var(--compute)' }}>
      <div className={s.controls}>
        <div role="group" aria-label="min_containers"><code>min_containers</code><div className="row">{[0, 1].map((n) => <button key={n} type="button" className="pill" aria-pressed={min === n} onClick={() => setMin(n)}>{n}</button>)}</div></div>
        <div role="group" aria-label="scaledown_window"><code>scaledown_window</code><div className="row">{(Object.keys(windows) as (keyof typeof windows)[]).map((k) => <button key={k} type="button" className="pill" aria-pressed={w === k} onClick={() => setW(k)}>{k}</button>)}</div></div>
      </div>
      <ul className={s.bars}>{calls.map((t, i) => <li key={t}><span>Call at {t} min</span><i data-cold={cold[i] || undefined} /><b>{cold[i] ? 'Slow: cold start' : 'Fast: container ready'}</b></li>)}</ul>
      <p role="status">{slow} slow {slow === 1 ? 'call' : 'calls'}. A container sits ready for about <b>{paid} of {END} minutes</b>, and you pay while it waits.</p>
      <ul className={s.goals}>
        <li data-done={goal[0] || undefined}><b>Goal 1:</b> only the first call is slow, with no container kept on all the time.</li>
        <li data-done={goal[1] || undefined}><b>Goal 2:</b> no slow calls at all. Notice what happens to the waiting time.</li>
      </ul>
      <p className="small mute">Simplified: one container, and each call finishes instantly. Modal may also stop idle containers earlier than the window.</p>
    </div>
  );
}

/* ---------- Devin exercise: fix the vague task ---------- */
const parts = [
  { t: 'It is the Sign up button in Header.tsx.', ok: true, k: 'where to work' },
  { t: 'Be creative.', ok: false, k: '' },
  { t: 'Change its text to “Start free” and nothing else.', ok: true, k: 'what done looks like' },
  { t: 'Please do it quickly.', ok: false, k: '' },
  { t: 'Open the page in the browser and check it at phone width.', ok: true, k: 'how to check it' },
];
export function PromptLab() {
  const [on, setOn] = useState<number[]>([]);
  const [sent, setSent] = useState(false);
  const missing = parts.filter((p, i) => p.ok && !on.includes(i)).map((p) => p.k), extra = parts.filter((p, i) => !p.ok && on.includes(i)).length;
  useEffect(() => { if (sent && !missing.length) finish('devin-exercise'); }, [sent, missing.length]);
  return (
    <div className={s.lab} style={{ ['--c' as string]: 'var(--agents)' }}>
      <p>Pick the details that would help, then send the task.</p>
      <div className={s.parts}>{parts.map((p, i) => <button key={p.t} type="button" className="pill" aria-pressed={on.includes(i)} onClick={() => { setOn(on.includes(i) ? on.filter((x) => x !== i) : [...on, i]); setSent(false); }}>{p.t}</button>)}</div>
      <blockquote>Make the button better. {on.slice().sort().map((i) => parts[i]!.t).join(' ')}</blockquote>
      <button type="button" className="btn" onClick={() => setSent(true)}>Send to the practice Devin</button>
      <p role="status" className={s.result}>{sent && (missing.length ? <><b>The result misses the mark.</b> Devin had to guess {missing.join(' and ')}.</> : <><b>Good result.</b> Devin knew where to work, what done looks like and how to check it.{extra > 0 && ' The vague extras did not help, so leave them out.'}</>)}</p>
    </div>
  );
}

/* ---------- Quiz ---------- */
export type Q = { q: string; a: [text: string, why: string][]; right: number; source: string };
export function Quiz({ lesson, items }: { lesson: string; items: Q[] }) {
  const [got, setGot] = useState<Record<number, number>>({});
  const score = items.filter((x, i) => got[i] === x.right).length;
  useEffect(() => { if (score === items.length) finish(lesson); }, [score, items.length, lesson]);
  return (
    <div className={s.quiz}>
      {items.map((x, i) => (
        <fieldset key={x.q}><legend>{x.q}</legend>
          {x.a.map(([t], k) => <button key={t} type="button" className="pill" aria-pressed={got[i] === k} onClick={() => setGot({ ...got, [i]: k })}>{t}</button>)}
          <p role="status">{got[i] !== undefined && <><b>{got[i] === x.right ? 'Correct.' : 'Not quite.'}</b> {x.a[got[i]!]![1]} <a href={x.source}>Source</a></>}</p>
        </fieldset>
      ))}
      <p className={s.score} role="status">{Object.keys(got).length === items.length ? score === items.length ? 'All correct. You are ready for the real thing.' : `${score} of ${items.length} correct. Change any answer to try again.` : ''}</p>
    </div>
  );
}
