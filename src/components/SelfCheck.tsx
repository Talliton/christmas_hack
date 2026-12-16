import React, { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import type { QuizQuestion } from '../data/toolGuides';
import { LinkedText } from './LinkedText';

interface SelfCheckProps {
  questions: QuizQuestion[];
  onOpenGlossary?: (termId: string) => void;
}

export const SelfCheck: React.FC<SelfCheckProps> = ({
  questions,
  onOpenGlossary,
}) => {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.filter((q) => answers[q.id] === q.correctIndex).length;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-zinc-950">Quick self-check</h3>
          <p className="text-xs text-zinc-500">
            Low-pressure check to lock in your intuition. Pick an answer to see why.
          </p>
        </div>
        {answeredCount > 0 && (
          <div className="flex items-center gap-2">
            <span className="font-mono-code text-xs px-2.5 py-1 rounded-full bg-zinc-100 text-zinc-800">
              {correctCount}/{questions.length} right
            </span>
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="p-1.5 rounded-full border border-zinc-200 text-zinc-500 hover:text-zinc-900 hover:border-zinc-300 cursor-pointer"
              title="Reset quiz"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {questions.map((q, qIdx) => {
        const chosen = answers[q.id];
        const hasAnswered = chosen !== undefined;
        const isCorrect = chosen === q.correctIndex;

        return (
          <div
            key={q.id}
            className="rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-tactile"
          >
            <div className="text-xs font-mono-code text-zinc-400 mb-1.5">
              Question {qIdx + 1} of {questions.length}
            </div>
            <p className="text-sm font-medium text-zinc-950 mb-3.5 leading-snug">
              <LinkedText text={q.question} onOpenGlossary={onOpenGlossary} />
            </p>

            <div className="space-y-2">
              {q.options.map((opt, idx) => {
                const isSelected = chosen === idx;
                const isRightOption = idx === q.correctIndex;

                let style =
                  'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400 hover:text-zinc-950';
                if (hasAnswered) {
                  if (isRightOption) {
                    style = 'border-emerald-300 bg-emerald-50/70 text-emerald-950 font-medium';
                  } else if (isSelected && !isRightOption) {
                    style = 'border-rose-300 bg-rose-50/70 text-rose-950';
                  } else {
                    style = 'border-zinc-100 bg-zinc-50/50 text-zinc-400';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                    className={`w-full text-left px-4 py-2.5 rounded-xl border text-xs sm:text-sm transition-all flex items-center justify-between gap-3 cursor-pointer ${style}`}
                  >
                    <span>{opt}</span>
                    {hasAnswered && isRightOption && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    )}
                    {hasAnswered && isSelected && !isRightOption && (
                      <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {hasAnswered && (
              <div
                className={`animate-fade-in mt-3.5 rounded-xl px-4 py-3 text-xs leading-relaxed border ${
                  isCorrect
                    ? 'bg-emerald-50/50 border-emerald-200/70 text-emerald-900'
                    : 'bg-zinc-50 border-zinc-200 text-zinc-700'
                }`}
              >
                <strong className="font-semibold">
                  {isCorrect ? 'Exactly right. ' : 'Not quite. '}
                </strong>
                <LinkedText text={q.explanation} onOpenGlossary={onOpenGlossary} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
