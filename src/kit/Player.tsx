// LOCKED: shared by every lane. See AGENTS.md section 4.
import { useState, type KeyboardEvent } from 'react';
import s from './kit.module.css';

export type Tool = 'modal' | 'devin' | 'both';
export type Actor = { id: string; label: string };
export type Step = {
  /** One short sentence. */
  say: string;
  /** Official doc page this step rests on. */
  source: string;
  /** Actor id -> what it is doing now, for example { box: 'starting' }. */
  states: Record<string, string>;
  /** Actor ids to highlight. */
  active?: string[];
  /** What the console would print. */
  console?: string;
};
export type Control = { id: string; label: string; options: string[] };
export type Values = Record<string, string>;
type Props = {
  tool: Tool;
  title: string;
  simplification: string;
  actors: Actor[];
  controls?: Control[];
  /** Return the steps for the reader's current choices. */
  steps: (values: Values) => Step[];
};

export default function Player({ tool, title, simplification, actors, controls = [], steps }: Props) {
  const [values, setValues] = useState<Values>(() => Object.fromEntries(controls.map((c) => [c.id, c.options[0]!])));
  const [at, setAt] = useState(0);
  const list = steps(values);
  const i = Math.min(at, list.length - 1);
  const step = list[i]!;
  const go = (n: number) => setAt(Math.max(0, Math.min(list.length - 1, n)));
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') go(i + 1);
    else if (e.key === 'ArrowLeft') go(i - 1);
    else return;
    e.preventDefault();
  };
  return (
    <section className={s.player} data-tool={tool} data-testid="model-player" data-step={i} aria-label={`${title}, simulation`}>
      <div className={s.head}><strong>{title}</strong><span>Simulation</span></div>
      {controls.map((c) => (
        <div key={c.id} className={s.control} role="group" aria-label={c.label} data-testid={`control-${c.id}`}>
          <span>{c.label}</span>
          {c.options.map((o) => (
            <button key={o} type="button" className={s.option} aria-pressed={values[c.id] === o}
              onClick={() => { setValues({ ...values, [c.id]: o }); setAt(0); }}>{o}</button>
          ))}
        </div>
      ))}
      <ol className={s.actors}>
        {actors.map((a) => (
          <li key={a.id} data-testid={`actor-${a.id}`} data-state={step.states[a.id] ?? 'waiting'} data-active={step.active?.includes(a.id) || undefined}>
            <strong>{a.label}</strong><span>{step.states[a.id] ?? 'waiting'}</span>
          </li>
        ))}
      </ol>
      <p className={s.say} data-testid="step-say" aria-live="polite">{step.say}</p>
      {step.console && (
        <div className={s.terminal} role="group" aria-label="Simulated console output">
          <span aria-hidden="true">Console</span>
          <pre className={s.console}>{step.console}</pre>
        </div>
      )}
      <div className={s.row} onKeyDown={onKey}>
        <button type="button" className="quiet" data-testid="step-prev" aria-disabled={i === 0} onClick={() => go(i - 1)}>Back</button>
        <button type="button" data-testid="step-next" aria-disabled={i === list.length - 1} onClick={() => go(i + 1)}>Next</button>
        <span>Step {i + 1} of {list.length}</span>
        <a href={step.source} data-testid="step-source">Source</a>
      </div>
      <p className={s.note} data-testid="model-simplification">Simplified: {simplification}</p>
      <details className={s.note}><summary>Read every step as text</summary><ol>{list.map((x) => <li key={x.say}>{x.say}</li>)}</ol></details>
    </section>
  );
}
