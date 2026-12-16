import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { finish } from '../data/progress';
import s from './model.module.css';

export type Kind = 'you' | 'cloud' | 'boxes' | 'machine' | 'repo' | 'queue';
export type Node = { id: string; kind: Kind; label: string };
export type Step = { say: string; source: string; send?: [from: string, to: string, what: string]; state: Record<string, string>; on?: string[]; count?: number; dash: [string, string][]; log: string };
export type Control = { id: string; label: string; options: string[] };
export type Vals = Record<string, string>;
type Props = { lesson: string; name: string; color: string; note: string; nodes: Node[]; controls: Control[]; steps: (v: Vals) => Step[] };

const art: Record<Kind, string> = {
  you: 'M12 14h56v36H12zM6 54h68l-6 8H12z', cloud: 'M20 58a15 15 0 010-30 22 22 0 0141-4 17 17 0 01-1 34z', boxes: '', machine: 'M10 12h60v42H10zM32 54h16v10H32zM24 64h32M20 24l8 7-8 7M34 40h16',
  repo: 'M18 10h44v56H18zM18 54h44M28 10v44', queue: 'M8 24h18v30H8zM31 24h18v30H31zM54 24h18v30H54z',
};
export default function Model({ lesson, name, color, note, nodes, controls, steps }: Props) {
  const [v, setV] = useState<Vals>(() => Object.fromEntries(controls.map((c) => [c.id, c.options[0]!])));
  const [at, setAt] = useState(0);
  const [play, setPlay] = useState(false);
  const log = useRef<HTMLDivElement>(null);
  const list = steps(v), i = Math.min(at, list.length - 1), st = list[i]!, last = i === list.length - 1;
  const go = (n: number) => setAt(Math.max(0, Math.min(list.length - 1, n)));
  useEffect(() => { if (!play) return; if (last) { setPlay(false); return; } const t = setTimeout(() => setAt(i + 1), 2600); return () => clearTimeout(t); }, [play, i, last]);
  useEffect(() => { if (log.current) log.current.scrollTop = 1e5; }, [i, v]);
  useEffect(() => { if (last) finish(lesson); }, [last, lesson]);
  const key = (e: KeyboardEvent) => { if (e.key === 'ArrowRight') go(i + 1); else if (e.key === 'ArrowLeft') go(i - 1); else return; setPlay(false); e.preventDefault(); };
  const x = (id: string) => ((nodes.findIndex((n) => n.id === id) + .5) / nodes.length) * 100;
  return (
    <section className={s.model} style={{ ['--c' as string]: `var(--${color})` }} aria-label={`${name}, simulation`} data-testid="model-player" data-step={i}>
      <div className={s.top}>{controls.map((c) => (
        <div key={c.id} role="group" aria-label={c.label} data-testid={`control-${c.id}`}><span>{c.label}</span>{c.options.map((o) => <button key={o} type="button" className="pill" aria-pressed={v[c.id] === o} onClick={() => { setV({ ...v, [c.id]: o }); setAt(0); setPlay(false); }}>{o}</button>)}</div>
      ))}<b>Simulation</b></div>
      <div className={s.stage}>
        <div className={s.wire} style={{ left: `${50 / nodes.length}%`, right: `${50 / nodes.length}%` }} />
        {st.send && <span key={`${i}-${JSON.stringify(v)}`} className={s.packet} style={{ ['--from' as string]: `${x(st.send[0])}%`, ['--to' as string]: `${x(st.send[1])}%` }}>{st.send[2]}</span>}
        <ol style={{ gridTemplateColumns: `repeat(${nodes.length}, minmax(0, 1fr))` }}>{nodes.map((n) => (
          <li key={n.id} data-testid={`actor-${n.id}`} data-state={st.state[n.id] ?? 'waiting'} data-on={st.on?.includes(n.id) || undefined}>
            {n.kind === 'boxes'
              ? <div className={s.boxes} data-n={st.count ?? 0}>{Array.from({ length: Math.max(1, st.count ?? 0) }, (_, k) => <i key={k} data-empty={!st.count || undefined} />)}</div>
              : <svg viewBox="0 0 80 72" aria-hidden="true"><path d={art[n.kind]} /></svg>}
            <strong>{n.label}</strong><span>{st.state[n.id] ?? 'waiting'}</span>
          </li>))}</ol>
      </div>
      <div className={s.say}>
        <p aria-live="polite" data-testid="step-say">{st.say}</p>
        <div className="row" onKeyDown={key}>
          <button type="button" className="btn alt" data-testid="step-prev" aria-disabled={i === 0} onClick={() => { setPlay(false); go(i - 1); }}>Back</button>
          <button type="button" className="btn" data-testid="step-next" onClick={() => { setPlay(false); go(last ? 0 : i + 1); }}>{last ? 'Start again' : 'Next'}</button>
          <button type="button" className="btn alt" onClick={() => { if (last) setAt(0); setPlay(!play); }}>{play ? 'Pause' : 'Play'}</button>
          <span className="mute small">{i + 1} of {list.length}</span><a className="small" data-testid="step-source" href={st.source}>Source</a>
        </div>
      </div>
      <div className={s.panes}>
        <div><h3>What the dashboard would show</h3><dl>{st.dash.map(([k, val]) => <div key={k}><dt>{k}</dt><dd key={val}>{val}</dd></div>)}</dl></div>
        <div className={s.log} ref={log} tabIndex={0} role="group" aria-label="Console, illustrative"><h3>What the console would say</h3>{list.slice(0, i + 1).map((q, k) => <pre key={k} data-new={k === i || undefined}>{q.log}</pre>)}</div>
      </div>
      <p className={s.note} data-testid="model-simplification"><b>Simplified:</b> {note} Dashboard and console text is our own wording.</p>
      <details className={s.note}><summary>Read every step as text</summary><ol>{list.map((q, k) => <li key={k}>{q.say}</li>)}</ol></details>
    </section>
  );
}
