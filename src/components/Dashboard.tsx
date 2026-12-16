import { useEffect, useState } from 'react';
import { links, tools } from '../data/library';
import { words } from '../data/words';
import { clear, day, lessons, load, type Done } from '../data/progress';
import Glyph from './Glyph';
import s from './dashboard.module.css';

const groups = [
  { id: 'modal', name: 'Modal', tone: 'mint', href: '/tools/modal/' },
  { id: 'devin', name: 'Devin', tone: 'pink', href: '/tools/devin/' },
  { id: 'both', name: 'Use both', tone: 'cream', href: '/setups/devin-on-modal/' },
] as const;
const tone = (t: string) => groups.find((g) => g.id === t)!.tone;
const icon = (t: string) => (t === 'both' ? ['devin', 'modal'] : [t]).map((x) => <Glyph key={x} id={x} />);
const Arrow = ({ back }: { back?: boolean }) => <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={back ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} /></svg>;
const Find = () => <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M11 4a7 7 0 100 14 7 7 0 000-14zM16.500 16.500L21 21" /></svg>;

export default function Dashboard() {
  const [done, setDone] = useState<Done>({});
  const [now, setNow] = useState<Date | null>(null);
  const [off, setOff] = useState(0);
  const [find, setFind] = useState('');
  const [word, setWord] = useState('');
  useEffect(() => { const f = () => setDone(load()); f(); setNow(new Date()); window.addEventListener('progress', f); window.addEventListener('storage', f); return () => { window.removeEventListener('progress', f); window.removeEventListener('storage', f); }; }, []);
  const count = lessons.filter((l) => done[l.id]).length, pct = Math.round((count / lessons.length) * 100);
  const todo = lessons.filter((l) => !done[l.id]), has = (t: string) => t.toLowerCase().includes(find.trim().toLowerCase());
  const list = [...todo, ...lessons.filter((l) => done[l.id])].filter((l) => has(l.title) || has(l.tool));
  const hits = word.trim() ? Object.entries(words).filter(([, [n, t]]) => (n + t).toLowerCase().includes(word.trim().toLowerCase())).slice(0, 4) : [];
  const first = now ? new Date(now.getFullYear(), now.getMonth() + off, 1) : null;
  const cells = first ? Array.from({ length: 42 }, (_, i) => new Date(first.getFullYear(), first.getMonth(), 1 - ((first.getDay() + 6) % 7) + i)) : [];
  const days = new Set(Object.values(done));
  return (
    <div className={s.dash}>
      <div className={s.hello}><div><h1>Hello there,</h1><p>{count === lessons.length ? 'You have finished every lesson. Time to build something real.' : count ? 'Good to see you again. Pick up where you left off.' : 'Pick a tool and play with it. No account needed.'}</p></div>
        <label className={s.word}><Find /><input type="search" value={word} onChange={(e) => setWord(e.target.value)} placeholder="Look up a word" aria-label="Look up a word" /></label>
        {word.trim() && <ul className={s.hits}>{hits.length ? hits.map(([id, [n, t]]) => <li key={id}><a href={`/words/#${id}`}><b>{n}</b> {t}</a></li>) : <li>No word matches that yet.</li>}</ul>}
      </div>
      <section className={s.progress} aria-label="My progress"><h2>My progress <i>{lessons.length}</i></h2>
        <div className={s.cards}>
          <div className={s.total}><p><b>{count}</b>/{lessons.length}</p><span>Lessons finished</span><p className={s.pct}>{pct}%</p><span>Complete</span><div className={s.bar} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Lessons finished"><i style={{ width: `${Math.max(pct, 3)}%` }} /></div>{count > 0 && <button type="button" onClick={clear}>Start over</button>}</div>
          {groups.map((g) => { const l = lessons.filter((x) => x.tool === g.id), n = l.filter((x) => done[x.id]).length; return (
            <a key={g.id} href={g.href} className={s.card} data-tone={g.tone}><span className={s.row}><em>{icon(g.id)}</em><small>{n}/{l.length}</small></span><strong>{g.name}</strong><i className={s.pie} style={{ ['--p' as string]: `${Math.max(4, (n / l.length) * 100)}%` }} role="img" aria-label={`${n} of ${l.length} lessons finished`} /></a>); })}
        </div>
      </section>
      <section className={s.lessons}><h2>Lessons <i>{todo.length} left</i></h2>
        <div className={s.panel}><label className={s.find}><Find /><input type="search" value={find} onChange={(e) => setFind(e.target.value)} placeholder="Find a lesson" aria-label="Find a lesson" /></label>
          <ul>{list.map((l) => <li key={l.id}><a href={l.href}><em data-tone={tone(l.tool)}>{icon(l.tool)[0]}</em><span><b>{l.title}</b><small>{groups.find((g) => g.id === l.tool)!.name}</small></span><span className={s.when}>{done[l.id] ? 'Finished' : l.mins}</span><u><Arrow /></u></a></li>)}{!list.length && <li className={s.none}>No lesson matches that.</li>}</ul></div>
      </section>
      <section className={s.tools}><h2>Tools <i>{tools.filter((t) => t.href).length}</i></h2>
        <div className={s.panel}><ul>{tools.filter((t) => t.href).map((t) => { const p = links.filter((x) => x.a === t.id || x.b === t.id).map((x) => (x.a === t.id ? x.b : x.a)); return <li key={t.id}><a href={t.href}><em className={s.big} data-tone={tone(t.id)}><Glyph id={t.id} /></em><span><b>{t.name}</b><small>{t.line}</small><span className={s.with}>Works with {p.map((x) => <i key={x} title={tools.find((q) => q.id === x)!.name}><Glyph id={x} /></i>)}</span></span></a></li>; })}</ul>
          <a className={s.more} href="#map">See all {tools.length} tools on the map <Arrow /></a></div>
      </section>
      <aside className={s.side}>
        <h2>Days you practised</h2>
        <div className={s.cal}>{first && <><div className={s.month}><b>{first.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</b><button type="button" aria-label="Previous month" onClick={() => setOff(off - 1)}><Arrow back /></button><button type="button" aria-label="Next month" onClick={() => setOff(off + 1)}><Arrow /></button></div>
          <div className={s.grid}>{['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => <b key={d}>{d}</b>)}{cells.map((d) => <span key={day(d)} data-out={d.getMonth() !== first.getMonth() || undefined} data-today={day(d) === day(now!) || undefined} data-did={days.has(day(d)) || undefined}>{d.getDate()}</span>)}</div><p><i /> You finished a lesson</p></>}</div>
        <h2>Up next</h2>
        <ol className={s.next}>{todo.slice(0, 3).map((l) => <li key={l.id}><small>{l.mins}</small><a href={l.href} data-tone={tone(l.tool)}><em>{icon(l.tool)[0]}</em><span><b>{l.title}</b><small>{groups.find((g) => g.id === l.tool)!.name}</small></span></a></li>)}{!todo.length && <li><small>15 min</small><a href="/tools/modal/#build" data-tone="mint"><em><Glyph id="modal" /></em><span><b>Build one for real</b><small>On your own account</small></span></a></li>}</ol>
      </aside>
    </div>
  );
}
