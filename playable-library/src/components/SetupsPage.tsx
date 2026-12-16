import React, { useState } from 'react';
import { Layers, Clock, Copy, Check, ArrowRight, Sparkles } from 'lucide-react';
import { STACKED_SETUPS } from '../data/setups';
import { TOOL_MAP } from '../data/landscape';
import { SIMULATIONS } from '../data/simulations';
import { ToolIcon } from './ToolIcon';
import { PlayableModel } from './PlayableModel';
import { LinkedText } from './LinkedText';

interface SetupsPageProps {
  initialSetupId?: string | null;
  onSelectTool: (toolId: string) => void;
  onOpenGlossary?: (termId: string) => void;
}

export const SetupsPage: React.FC<SetupsPageProps> = ({
  initialSetupId,
  onSelectTool,
  onOpenGlossary,
}) => {
  const [selectedId, setSelectedId] = useState<string>(
    initialSetupId && STACKED_SETUPS.some((s) => s.id === initialSetupId)
      ? initialSetupId
      : STACKED_SETUPS[0].id
  );
  const [copied, setCopied] = useState(false);

  const setup =
    STACKED_SETUPS.find((s) => s.id === selectedId) ?? STACKED_SETUPS[0];

  const handleCopyPrompt = () => {
    navigator.clipboard?.writeText(setup.promptTemplate);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-6 py-12 animate-fade-in">
      <div className="max-w-2xl mb-9">
        <div className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-zinc-500 mb-3">
          <Layers className="w-3.5 h-3.5" />
          Stacked Setups
        </div>
        <h1 className="font-editorial text-4xl sm:text-5xl tracking-tight text-zinc-950 mb-3">
          How connected tools work together.
        </h1>
        <p className="text-base text-zinc-600 leading-relaxed">
          Real AI products rarely use a single tool. Pick a goal below to see which tool owns
          each part, rehearse the hand-off, and copy a working starting brief.
        </p>
      </div>

      {/* Setup Picker Tabs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-9">
        {STACKED_SETUPS.map((s) => {
          const active = s.id === setup.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setSelectedId(s.id)}
              className={`text-left rounded-2xl border p-4 transition-all cursor-pointer ${
                active
                  ? 'border-zinc-950 bg-zinc-950 text-white shadow-museum'
                  : 'border-zinc-200/90 bg-white text-zinc-900 hover:border-zinc-400 shadow-tactile'
              }`}
            >
              <div className="flex items-center gap-1.5 mb-2.5">
                {s.toolIds.map((tid) => (
                  <span
                    key={tid}
                    className={`w-7 h-7 rounded-lg flex items-center justify-center border ${
                      active
                        ? 'bg-zinc-800 border-zinc-700 text-white'
                        : 'bg-zinc-50 border-zinc-200 text-zinc-800'
                    }`}
                  >
                    <ToolIcon toolId={tid} className="w-3.5 h-3.5" />
                  </span>
                ))}
              </div>
              <div className="text-sm font-semibold mb-1">{s.title}</div>
              <div
                className={`text-xs leading-snug ${
                  active ? 'text-zinc-300' : 'text-zinc-500'
                }`}
              >
                {s.tagline}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Setup Detail */}
      <div className="space-y-8 animate-fade-in" key={setup.id}>
        {/* Goal Banner */}
        <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-museum">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-zinc-100 text-zinc-700 text-xs font-medium">
              <Clock className="w-3 h-3" />
              {setup.timeEstimate}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200/70 text-emerald-800 text-xs font-medium">
              {setup.costEstimate}
            </span>
          </div>
          <h2 className="font-editorial text-3xl text-zinc-950 mb-2">{setup.title}</h2>
          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed mb-6">
            <LinkedText text={setup.goal} onOpenGlossary={onOpenGlossary} />
          </p>

          {/* Division of Labor */}
          <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-3">
            Which tool does which part
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {setup.divisionOfLabor.map((part) => {
              const t = TOOL_MAP[part.toolId];
              return (
                <div
                  key={part.toolId}
                  className="group text-left rounded-2xl bg-zinc-50 border border-zinc-200/70 p-4 hover:bg-white hover:border-zinc-400 transition-all"
                >
                  <button
                    type="button"
                    onClick={() => onSelectTool(part.toolId)}
                    className="w-full flex items-center justify-between gap-2 mb-2 cursor-pointer text-left"
                  >
                    <div className="flex items-center gap-2">
                      <ToolIcon toolId={part.toolId} className="w-4 h-4 text-zinc-900" />
                      <span className="text-sm font-semibold text-zinc-950 group-hover:underline">
                        {t?.name ?? part.toolId}
                      </span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-zinc-950 group-hover:translate-x-0.5 transition-all" />
                  </button>
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    <LinkedText text={part.role} onOpenGlossary={onOpenGlossary} />
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Combined Playable Simulation if available */}
        {setup.hasCombinedSim && setup.simKey && SIMULATIONS[setup.simKey] && (
          <PlayableModel
            simulation={SIMULATIONS[setup.simKey]}
            onOpenGlossary={onOpenGlossary}
          />
        )}

        {/* Steps in Order */}
        <section className="rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-tactile">
          <h3 className="text-base font-semibold text-zinc-950 mb-4">
            The workflow in order
          </h3>
          <div className="space-y-3">
            {setup.steps.map((step) => {
              const t = TOOL_MAP[step.actorToolId];
              return (
                <div
                  key={step.title}
                  className="flex items-start gap-3.5 rounded-2xl bg-zinc-50/80 border border-zinc-100 p-4"
                >
                  <div className="w-9 h-9 rounded-xl bg-white border border-zinc-200/80 flex items-center justify-center text-zinc-900 shrink-0 mt-0.5">
                    <ToolIcon toolId={step.actorToolId} className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-sm font-semibold text-zinc-950">
                        {step.title}
                      </span>
                      <span className="text-[11px] text-zinc-400">
                        ({t?.name})
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                      <LinkedText text={step.detail} onOpenGlossary={onOpenGlossary} />
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Copyable Starting Brief / Prompt */}
        <section className="rounded-3xl border border-zinc-800 bg-zinc-950 text-zinc-100 p-6">
          <div className="flex items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-2 text-xs font-medium text-zinc-300">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              Ready-to-use brief / prompt template
            </div>
            <button
              type="button"
              onClick={handleCopyPrompt}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-800 hover:bg-zinc-700 text-xs font-medium text-zinc-100 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy template
                </>
              )}
            </button>
          </div>
          <pre className="font-mono-code text-xs leading-relaxed text-zinc-200 whitespace-pre-wrap m-0">
            {setup.promptTemplate}
          </pre>
        </section>
      </div>
    </div>
  );
};
