import { useState } from 'react';
import { layers, links, tools } from '../data/library';
import Glyph from './Glyph';
import s from './library.module.css';

const at = (id: string) => { const i = tools.findIndex((t) => t.id === id); return { x: 100 / 6 + (i % 3) * (100 / 3), y: Math.floor(i / 3) * 20 + 10 }; };

export default function Library() {
  const [id, setId] = useState('devin');
  const tool = tools.find((t) => t.id === id)!;
  const layer = layers.find((l) => l.id === tool.layer)!;
  const mine = links.filter((l) => l.a === id || l.b === id);
  const pair = new Set(mine.flatMap((l) => [l.a, l.b]));
  return (
    <div className={s.library}>
      <div className={s.map}>
        <ol className={s.layers} aria-hidden="true">{layers.map((l) => <li key={l.id} style={{ ['--c' as string]: `var(--${l.id})` }}><span>{l.name}</span></li>)}</ol>
        <div className={s.field}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {[...links].sort((a, b) => Number(mine.includes(a)) - Number(mine.includes(b))).map((l) => {
              const a = at(l.a), b = at(l.b), hop = Math.abs(a.y - b.y) > 25 && Math.abs(a.x - b.x) < 5 ? 15 : 0, m = (a.y + b.y) / 2;
              return <path key={l.a + l.b} data-on={mine.includes(l) || undefined} d={`M${a.x} ${a.y}C${a.x - hop} ${m} ${b.x - hop} ${m} ${b.x} ${b.y}`} />;
            })}
          </svg>
          {tools.map((t) => {
            const q = at(t.id);
            return (
              <button key={t.id} type="button" className={s.tool} style={{ left: `${q.x}%`, top: `${q.y}%`, ['--c' as string]: `var(--${t.layer})` }}
                aria-pressed={t.id === id} data-pair={pair.has(t.id) || undefined} data-open={t.href ? true : undefined} onClick={() => setId(t.id)}>
                <i><Glyph id={t.id} /></i><span>{t.name}</span>
              </button>
            );
          })}
        </div>
      </div>
      <aside className={s.card} aria-live="polite" style={{ ['--c' as string]: `var(--${tool.layer})` }}>
        <p className={s.kind}>{layer.name}</p>
        <h2>{tool.name}</h2>
        <p>{tool.line}</p>
        {tool.href ? <a className="btn" href={tool.href}>Play with {tool.name}</a> : <p className={s.soon}>Full page coming</p>}
        <div>
          <h3>Works well with</h3>
          <ul>{mine.map((l) => { const o = tools.find((t) => t.id === (l.a === id ? l.b : l.a))!; return <li key={o.id}><button type="button" onClick={() => setId(o.id)}>{o.name}</button> {l.why} {l.source && <a href={l.source}>Source</a>}</li>; })}</ul>
        </div>
        <p className={s.what}><b>{layer.name}:</b> {layer.what}</p>
      </aside>
    </div>
  );
}
