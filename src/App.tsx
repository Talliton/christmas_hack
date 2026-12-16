import React, { useState } from 'react';
import { Map, Layers, BookOpen, Play, Sparkles } from 'lucide-react';
import { LandscapeMap } from './components/LandscapeMap';
import { ToolDetailPage } from './components/ToolDetailPage';
import { CoolStacksPage } from './components/CoolStacksPage';
import { SetupsPage } from './components/SetupsPage';
import { VocabularyPage } from './components/VocabularyPage';

type Route =
  | { view: 'landscape' }
  | { view: 'tool'; toolId: string }
  | { view: 'stacks' }
  | { view: 'setups'; setupId?: string | null }
  | { view: 'vocabulary'; termId?: string | null };

export default function App() {
  const [route, setRoute] = useState<Route>({ view: 'landscape' });
  const [glossaryJump, setGlossaryJump] = useState<{
    termId: string;
    scrollY: number;
  } | null>(null);

  const navigate = (next: Route) => {
    setGlossaryJump(null);
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openGlossaryTerm = (termId: string) => {
    if (route.view === 'vocabulary') {
      setRoute({ view: 'vocabulary', termId });
      return;
    }
    setGlossaryJump({ termId, scrollY: window.scrollY });
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const closeGlossaryJump = () => {
    const savedY = glossaryJump?.scrollY ?? 0;
    setGlossaryJump(null);
    requestAnimationFrame(() => {
      window.scrollTo({ top: savedY, behavior: 'instant' as ScrollBehavior });
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#09090B]">
      {/* Minimal Museum-Grade Sticky Navigation */}
      <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-[#FAFAFA]/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
          {/* Brand Wordmark */}
          <button
            type="button"
            aria-label="Stackroom home"
            onClick={() => navigate({ view: 'landscape' })}
            className="flex items-center gap-2.5 cursor-pointer group shrink-0"
          >
            <div className="w-8 h-8 rounded-xl bg-zinc-950 text-white flex items-center justify-center shadow-xs group-hover:scale-[1.03] transition-transform">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-4 h-4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <circle cx="6.5" cy="7" r="2.2" />
                <circle cx="17.5" cy="7" r="2.2" />
                <circle cx="12" cy="17" r="2.2" />
                <path d="M8.5 7h7M7.8 9l3.1 6M16.2 9l-3.1 6" />
              </svg>
            </div>
            <div className="hidden sm:block text-left leading-none">
              <span className="block text-sm font-semibold tracking-tight text-zinc-950">
                Stackroom
              </span>
              <span className="block text-[10px] text-zinc-400 mt-0.5">
                Playable AI Library
              </span>
            </div>
          </button>

          {/* Center Nav */}
          <nav className="flex items-center gap-0.5 sm:gap-1 rounded-full bg-white border border-zinc-200/90 p-1 shadow-tactile overflow-x-auto max-w-full">
            <button
              type="button"
              onClick={() => navigate({ view: 'landscape' })}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                !glossaryJump && (route.view === 'landscape' || route.view === 'tool')
                  ? 'bg-zinc-950 text-white'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              <Map className="w-3.5 h-3.5" />
              Landscape
            </button>
            <button
              type="button"
              onClick={() => navigate({ view: 'stacks' })}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                !glossaryJump && route.view === 'stacks'
                  ? 'bg-zinc-950 text-white'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Cool Stacks
            </button>
            <button
              type="button"
              onClick={() => navigate({ view: 'setups' })}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                !glossaryJump && route.view === 'setups'
                  ? 'bg-zinc-950 text-white'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Setups
            </button>
            <button
              type="button"
              onClick={() => navigate({ view: 'vocabulary' })}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                glossaryJump || route.view === 'vocabulary'
                  ? 'bg-zinc-950 text-white'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              Vocabulary
            </button>
          </nav>

          {/* Quick Jump to Flagship Playable Exhibits */}
          <div className="hidden md:flex items-center gap-1.5">
            {(['modal', 'devin'] as const).map((id) => {
              const active = route.view === 'tool' && route.toolId === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => navigate({ view: 'tool', toolId: id })}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer capitalize ${
                    active
                      ? 'bg-zinc-950 text-white border-zinc-950'
                      : 'bg-white text-zinc-700 border-zinc-200 hover:border-zinc-400 hover:text-zinc-950'
                  }`}
                >
                  <Play className="w-2.5 h-2.5 fill-current" />
                  {id}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <div className={glossaryJump ? 'hidden' : undefined}>
          {route.view === 'landscape' && (
            <LandscapeMap
              onSelectTool={(toolId) => navigate({ view: 'tool', toolId })}
              onSelectSetup={(setupId) => navigate({ view: 'setups', setupId })}
              onOpenGlossary={openGlossaryTerm}
            />
          )}

          {route.view === 'tool' && (
            <ToolDetailPage
              toolId={route.toolId}
              onBack={() => navigate({ view: 'landscape' })}
              onSelectTool={(toolId) => navigate({ view: 'tool', toolId })}
              onSelectSetup={(setupId) => navigate({ view: 'setups', setupId })}
              onOpenGlossary={openGlossaryTerm}
            />
          )}

          {route.view === 'stacks' && (
            <CoolStacksPage
              onSelectTool={(toolId) => navigate({ view: 'tool', toolId })}
              onOpenGlossary={openGlossaryTerm}
            />
          )}

          {route.view === 'setups' && (
            <SetupsPage
              initialSetupId={route.setupId}
              onSelectTool={(toolId) => navigate({ view: 'tool', toolId })}
              onOpenGlossary={openGlossaryTerm}
            />
          )}

          {route.view === 'vocabulary' && (
            <VocabularyPage highlightId={route.termId} />
          )}
        </div>

        {glossaryJump && (
          <VocabularyPage
            highlightId={glossaryJump.termId}
            onBack={closeGlossaryJump}
          />
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-zinc-200/80 bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-zinc-500">
          <div>
            <span className="font-semibold text-zinc-900">Stackroom</span> — A playable
            library of AI tools. Every simulation is explicitly labelled and grounded in
            official documentation.
          </div>
          <div className="font-mono-code text-[11px] text-zinc-400">
            Last verified Dec 2026
          </div>
        </div>
      </footer>
    </div>
  );
}
