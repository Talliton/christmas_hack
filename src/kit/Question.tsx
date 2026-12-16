// LOCKED: shared by every lane. Use it for exercises and quizzes.
import { useState } from 'react';
import s from './kit.module.css';

export type Answer = { label: string; correct?: boolean; why: string };
type Props = { question: string; answers: Answer[]; source: string };

export default function Question({ question, answers, source }: Props) {
  const [picked, setPicked] = useState<Answer | null>(null);
  return (
    <div className={s.question}>
      <strong>{question}</strong>
      {answers.map((a) => (
        <button key={a.label} type="button" className={s.option} aria-pressed={picked === a} onClick={() => setPicked(a)}>{a.label}</button>
      ))}
      <p role="status">{picked && <><b>{picked.correct ? 'Correct.' : 'Not quite.'}</b> {picked.why} <a href={source}>Source</a></>}</p>
    </div>
  );
}
