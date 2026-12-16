import React, { useState, useMemo, useEffect } from 'react';
import { Search, BookOpen, ArrowLeft } from 'lucide-react';
import { GLOSSARY_LIST, GLOSSARY, type GlossaryCategory } from '../data/glossary';

const CATEGORIES: Array<'All' | GlossaryCategory> = [
  'All',
  'Models',
  'Agents',
  'Compute',
  'Data',
  'Monitoring',
];

interface VocabularyPageProps {
  highlightId?: string | null;
  onBack?: () => void;
}

export const VocabularyPage: React.FC<VocabularyPageProps> = ({
  highlightId,
  onBack,
}) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | GlossaryCategory>('All');
  const [selectedId, setSelectedId] = useState<string | null>(highlightId ?? null);

  useEffect(() => {
    if (!highlightId) return;
    setCategory('All');
    setQuery('');
    setSelectedId(highlightId);
    const t = setTimeout(() => {
      document
        .getElementById(`term-${highlightId}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 80);
    return () => clearTimeout(t);
  }, [highlightId]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_LIST.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        item.short.toLowerCase().includes(q) ||
        item.analogy.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 animate-fade-in">
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-950 transition-colors cursor-pointer mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to previous page
        </button>
      )}
      <div className="max-w-2xl mb-10">
        <div className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-zinc-500 mb-3">
          <BookOpen className="w-3.5 h-3.5" />
          Shared Vocabulary
        </div>
        <h1 className="font-editorial text-4xl sm:text-5xl tracking-tight text-zinc-950 mb-3">
          Every term, in plain English.
        </h1>
        <p className="text-base text-zinc-600 leading-relaxed">
          Official documentation assumes jargon you may have never seen. Anywhere you see a{' '}
          <span className="border-b border-dotted border-zinc-400 text-zinc-900 font-medium">
            dotted underline
          </span>{' '}
          in this library, click it for an instant definition without leaving your place.
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-8">
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                category === cat
                  ? 'bg-zinc-950 text-white shadow-xs'
                  : 'bg-white border border-zinc-200 text-zinc-600 hover:border-zinc-300 hover:text-zinc-950'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter terms..."
            className="w-full pl-9 pr-3.5 py-2 text-sm rounded-full border border-zinc-200 bg-white text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-400 transition-colors"
          />
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((item) => {
          const isHighlighted = selectedId === item.id;
          return (
            <div
              key={item.id}
              id={`term-${item.id}`}
              onClick={() => setSelectedId(item.id)}
              className={`rounded-2xl border p-5 bg-white transition-all ${
                isHighlighted
                  ? 'border-zinc-900 ring-1 ring-zinc-900/10 shadow-museum-hover'
                  : 'border-zinc-200/90 hover:border-zinc-300 shadow-museum'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <h2 className="text-base font-semibold text-zinc-950">{item.term}</h2>
                <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-zinc-100 text-zinc-600">
                  {item.category}
                </span>
              </div>
              <p className="text-sm text-zinc-600 leading-relaxed mb-3">{item.short}</p>
              <div className="rounded-xl bg-zinc-50 border border-zinc-100 px-3.5 py-2.5 text-xs text-zinc-600 leading-relaxed">
                <span className="font-medium text-zinc-800">Mental model: </span>
                {item.analogy}
              </div>
              {item.related && item.related.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 mt-3.5 pt-3 border-t border-zinc-100">
                  <span className="text-[11px] text-zinc-400 mr-1">Connects to:</span>
                  {item.related.map((relId) => {
                    const rel = GLOSSARY[relId];
                    if (!rel) return null;
                    return (
                      <button
                        key={relId}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setCategory('All');
                          setQuery('');
                          setSelectedId(relId);
                          document
                            .getElementById(`term-${relId}`)
                            ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        }}
                        className="text-[11px] px-2.5 py-0.5 rounded-full bg-zinc-100 text-zinc-700 hover:bg-zinc-950 hover:text-white transition-colors cursor-pointer"
                      >
                        {rel.term.split(' (')[0]}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-sm text-zinc-500">
          No terms matched &ldquo;{query}&rdquo;.
        </div>
      )}
    </div>
  );
};
