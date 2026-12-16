import React, { useState, useRef, useEffect } from 'react';
import { BookOpen, ArrowUpRight } from 'lucide-react';
import { GLOSSARY } from '../data/glossary';

interface TermProps {
  id: string;
  children?: React.ReactNode;
  onOpenGlossary?: (termId: string) => void;
}

export const Term: React.FC<TermProps> = ({ id, children, onOpenGlossary }) => {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState(id);
  const wrapperRef = useRef<HTMLSpanElement>(null);

  const entry = GLOSSARY[activeId] || GLOSSARY[id];

  useEffect(() => {
    setActiveId(id);
  }, [id]);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  if (!entry) {
    return <span>{children}</span>;
  }

  return (
    <span ref={wrapperRef} className="relative inline-block">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setActiveId(id);
          setOpen((v) => !v);
        }}
        className="inline cursor-pointer border-b border-dotted border-zinc-400 text-zinc-900 font-medium hover:border-zinc-900 hover:bg-zinc-100/80 rounded-xs px-0.5 -mx-0.5 transition-colors"
        aria-expanded={open}
      >
        {children ?? entry.term}
      </button>

      {open && (
        <span
          role="dialog"
          aria-label={`Definition of ${entry.term}`}
          className="animate-fade-in absolute left-1/2 -translate-x-1/2 bottom-full mb-2.5 z-50 w-80 max-w-[88vw] rounded-2xl border border-zinc-200 bg-white p-4 text-left shadow-museum-hover block"
          onClick={(e) => e.stopPropagation()}
        >
          <span className="flex items-center justify-between gap-2 mb-1.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-zinc-500">
              <BookOpen className="w-3 h-3" />
              {entry.category}
            </span>
            {onOpenGlossary && (
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onOpenGlossary(entry.id);
                }}
                className="inline-flex items-center gap-0.5 text-[11px] font-medium text-zinc-500 hover:text-zinc-900 transition-colors cursor-pointer"
              >
                Glossary
                <ArrowUpRight className="w-3 h-3" />
              </button>
            )}
          </span>

          <span className="block text-sm font-semibold text-zinc-950 mb-1">
            {entry.term}
          </span>

          <span className="block text-[13px] leading-relaxed text-zinc-600 mb-2.5">
            {entry.short}
          </span>

          <span className="block rounded-xl bg-zinc-50 border border-zinc-100 px-3 py-2 text-[12px] leading-relaxed text-zinc-600">
            <span className="font-medium text-zinc-800">Mental model: </span>
            {entry.analogy}
          </span>

          {entry.related && entry.related.length > 0 && (
            <span className="flex flex-wrap items-center gap-1.5 mt-3 pt-2.5 border-t border-zinc-100">
              <span className="text-[11px] text-zinc-400 mr-0.5">Related:</span>
              {entry.related.map((relId) => {
                const rel = GLOSSARY[relId];
                if (!rel) return null;
                return (
                  <button
                    key={relId}
                    type="button"
                    onClick={() => setActiveId(relId)}
                    className="text-[11px] px-2 py-0.5 rounded-full bg-zinc-100 text-zinc-700 hover:bg-zinc-900 hover:text-white transition-colors cursor-pointer"
                  >
                    {rel.term.split(' (')[0]}
                  </button>
                );
              })}
            </span>
          )}
        </span>
      )}
    </span>
  );
};
