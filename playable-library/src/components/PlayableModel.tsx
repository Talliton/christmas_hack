import React, { useState, useEffect, useMemo } from 'react';
import {
  Play,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Terminal,
  Code2,
  ExternalLink,
  CheckCircle2,
  Sparkles,
  Info,
  Pause,
  SlidersHorizontal,
} from 'lucide-react';
import type { ToolSimulation } from '../data/simulations';
import { LinkedText } from './LinkedText';

interface PlayableModelProps {
  simulation: ToolSimulation;
  compact?: boolean;
  onOpenGlossary?: (termId: string) => void;
}

export const PlayableModel: React.FC<PlayableModelProps> = ({
  simulation,
  compact = false,
  onOpenGlossary,
}) => {
  const initialValues = useMemo(() => {
    const map: Record<string, string> = {};
    for (const c of simulation.controls) {
      map[c.id] = c.defaultValue;
    }
    return map;
  }, [simulation]);

  const [values, setValues] = useState<Record<string, string>>(initialValues);
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [underHoodTab, setUnderHoodTab] = useState<'logs' | 'code'>('logs');
  const [showChallenge, setShowChallenge] = useState(false);
  const [challengeSolved, setChallengeSolved] = useState(false);

  // Reset cleanly when switching tools
  useEffect(() => {
    setValues(initialValues);
    setStepIndex(0);
    setIsPlaying(false);
    setChallengeSolved(false);
  }, [initialValues, simulation.toolId]);

  const steps = useMemo(() => simulation.buildSteps(values), [simulation, values]);
  const safeIndex = Math.min(stepIndex, steps.length - 1);
  const currentStep = steps[safeIndex];
  const isLastStep = safeIndex === steps.length - 1;

  // Auto-play interval
  useEffect(() => {
    if (!isPlaying) return;
    if (isLastStep) {
      setIsPlaying(false);
      return;
    }
    const timer = setTimeout(() => {
      setStepIndex((i) => Math.min(i + 1, steps.length - 1));
    }, 1700);
    return () => clearTimeout(timer);
  }, [isPlaying, safeIndex, isLastStep, steps.length]);

  // Check challenge completion when reaching the final step
  useEffect(() => {
    if (showChallenge && isLastStep && simulation.challenge.check(values)) {
      setChallengeSolved(true);
    }
  }, [showChallenge, isLastStep, values, simulation.challenge]);

  const handleControlChange = (controlId: string, val: string) => {
    setValues((prev) => ({ ...prev, [controlId]: val }));
    setStepIndex(0);
    setIsPlaying(false);
    setChallengeSolved(false);
  };

  const handleRunFromStart = () => {
    setStepIndex(0);
    setIsPlaying(true);
  };

  const toneBadge = (tone?: 'neutral' | 'good' | 'warn' | 'bad') => {
    switch (tone) {
      case 'good':
        return 'text-emerald-700 bg-emerald-50 border-emerald-200/80';
      case 'warn':
        return 'text-amber-800 bg-amber-50 border-amber-200/80';
      case 'bad':
        return 'text-rose-700 bg-rose-50 border-rose-200/80';
      default:
        return 'text-zinc-800 bg-zinc-50 border-zinc-200/80';
    }
  };

  return (
    <div className="rounded-3xl border border-zinc-200/90 bg-white shadow-museum overflow-hidden">
      {/* Header Bar */}
      <div className="px-5 sm:px-7 py-5 border-b border-zinc-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gradient-to-b from-zinc-50/70 to-white">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-zinc-950 text-white text-[10px] font-medium uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-node-pulse" />
              Interactive Simulation
            </span>
            <span className="text-[11px] text-zinc-500">
              No account · No cost · Safe to experiment
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-semibold text-zinc-950 tracking-tight">
            {simulation.title}
          </h3>
          {!compact && (
            <p className="text-xs sm:text-sm text-zinc-500 mt-0.5">
              <LinkedText text={simulation.subtitle} onOpenGlossary={onOpenGlossary} />
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => setShowChallenge((v) => !v)}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer shrink-0 self-start sm:self-center ${
            showChallenge
              ? 'bg-zinc-950 text-white border-zinc-950'
              : 'bg-white text-zinc-700 border-zinc-200 hover:border-zinc-400 hover:text-zinc-950'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          {showChallenge ? 'Hide exercise' : 'Try hands-on exercise'}
        </button>
      </div>

      {/* Optional Hands-on Exercise Drawer */}
      {showChallenge && (
        <div
          className={`animate-fade-in px-5 sm:px-7 py-4 border-b text-xs sm:text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            challengeSolved
              ? 'bg-emerald-50/70 border-emerald-200/70 text-emerald-950'
              : 'bg-zinc-50 border-zinc-200/80 text-zinc-800'
          }`}
        >
          <div className="flex items-start gap-2.5">
            {challengeSolved ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <Sparkles className="w-4 h-4 text-zinc-700 shrink-0 mt-0.5" />
            )}
            <div>
              <p className="font-medium">
                {challengeSolved ? simulation.challenge.successMessage : simulation.challenge.prompt}
              </p>
              {!challengeSolved && (
                <p className="text-xs text-zinc-500 mt-0.5">
                  Hint: {simulation.challenge.hint}
                </p>
              )}
            </div>
          </div>
          {!challengeSolved && (
            <button
              type="button"
              onClick={handleRunFromStart}
              className="px-3 py-1.5 rounded-full bg-zinc-950 text-white text-xs font-medium hover:bg-zinc-800 transition-colors cursor-pointer shrink-0 self-start sm:self-center"
            >
              Run &amp; check
            </button>
          )}
        </div>
      )}

      {/* Control Deck */}
      <div className="px-5 sm:px-7 py-4 border-b border-zinc-100 bg-zinc-50/40 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-zinc-400">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Controls
          </div>
          {simulation.controls.map((ctrl) => (
            <div key={ctrl.id} className="flex flex-col gap-1">
              <div className="flex items-center gap-1.5">
                <span className="font-mono-code text-[11px] font-medium text-zinc-800">
                  {ctrl.label}
                </span>
                <span className="text-[11px] text-zinc-400 hidden sm:inline">
                  — {ctrl.hint}
                </span>
              </div>
              <div className="inline-flex rounded-xl bg-zinc-100/90 p-0.5 border border-zinc-200/70">
                {ctrl.options.map((opt) => {
                  const selected = values[ctrl.id] === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => handleControlChange(ctrl.id, opt.value)}
                      className={`px-3 py-1 rounded-[10px] text-xs font-medium transition-all cursor-pointer ${
                        selected
                          ? 'bg-white text-zinc-950 shadow-xs'
                          : 'text-zinc-500 hover:text-zinc-900'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Playback Controls */}
        <div className="flex items-center gap-2 self-start lg:self-center">
          <button
            type="button"
            onClick={() => (isPlaying ? setIsPlaying(false) : handleRunFromStart())}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-zinc-950 text-white text-xs font-medium hover:bg-zinc-800 active:scale-[0.98] transition-all cursor-pointer shadow-xs"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                Pause
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                {simulation.actionLabel}
              </>
            )}
          </button>

          <div className="inline-flex items-center rounded-full border border-zinc-200 bg-white p-0.5">
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setStepIndex((i) => Math.max(0, i - 1));
              }}
              disabled={safeIndex === 0}
              className="p-1.5 rounded-full text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
              aria-label="Previous step"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-2 font-mono-code text-[11px] text-zinc-600 select-none">
              {safeIndex + 1}/{steps.length}
            </span>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setStepIndex((i) => Math.min(steps.length - 1, i + 1));
              }}
              disabled={isLastStep}
              className="p-1.5 rounded-full text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
              aria-label="Next step"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStepIndex(0);
            }}
            className="p-2 rounded-full border border-zinc-200 bg-white text-zinc-500 hover:text-zinc-950 hover:border-zinc-300 transition-colors cursor-pointer"
            aria-label="Reset simulation"
            title="Reset to step 1"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Step Progress Timeline Pills */}
      <div className="px-5 sm:px-7 pt-5 pb-1 flex items-center gap-1.5 overflow-x-auto">
        {steps.map((s, idx) => {
          const active = idx === safeIndex;
          const passed = idx < safeIndex;
          return (
            <button
              key={s.title}
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setStepIndex(idx);
              }}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer shrink-0 ${
                active
                  ? 'bg-zinc-950 text-white'
                  : passed
                  ? 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                  : 'bg-zinc-50 text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100'
              }`}
            >
              <span className="font-mono-code text-[10px] opacity-70">{idx + 1}</span>
              <span>{s.title}</span>
            </button>
          );
        })}
      </div>

      {/* Actor Pipeline Visualization */}
      <div className="px-5 sm:px-7 py-5">
        <div
          className="grid gap-3 items-stretch"
          style={{
            gridTemplateColumns: `repeat(${simulation.actors.length}, minmax(0, 1fr))`,
          }}
        >
          {simulation.actors.map((actor, idx) => {
            const isActive = currentStep.active.includes(actor.id);
            const stateText = currentStep.states[actor.id] ?? 'Idle';
            return (
              <div
                key={actor.id}
                className={`relative rounded-2xl border p-4 transition-all duration-300 flex flex-col justify-between ${
                  isActive
                    ? 'border-zinc-950 bg-white shadow-museum ring-1 ring-zinc-950/10'
                    : 'border-zinc-200/80 bg-zinc-50/50'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <div className="text-xs sm:text-sm font-semibold text-zinc-950">
                      {actor.label}
                    </div>
                    <div className="text-[11px] text-zinc-500">{actor.sublabel}</div>
                  </div>
                  <span
                    className={`w-2 h-2 rounded-full mt-1 shrink-0 transition-colors ${
                      isActive ? 'bg-emerald-500 animate-node-pulse' : 'bg-zinc-300'
                    }`}
                  />
                </div>

                <div
                  className={`inline-flex items-center px-2.5 py-1 rounded-lg font-mono-code text-[11px] font-medium border self-start transition-colors ${
                    isActive
                      ? 'bg-zinc-950 text-white border-zinc-950'
                      : 'bg-white text-zinc-600 border-zinc-200/80'
                  }`}
                >
                  {stateText}
                </div>

                {/* Connector chevron on desktop */}
                {idx < simulation.actors.length - 1 && (
                  <div
                    className="hidden sm:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-white border border-zinc-200 items-center justify-center text-zinc-400"
                    aria-hidden="true"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Plain-English Narration Box */}
        <div className="mt-4 rounded-2xl bg-zinc-50 border border-zinc-200/80 px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-sm text-zinc-800 leading-relaxed">
            <LinkedText text={currentStep.say} onOpenGlossary={onOpenGlossary} />
          </p>
          <a
            href={currentStep.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-500 hover:text-zinc-950 transition-colors shrink-0"
          >
            {currentStep.sourceLabel}
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Vendor Dashboard Preview + Under-the-Hood Split */}
      <div className="px-5 sm:px-7 pb-6 grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Left: Live Vendor Dashboard Preview */}
        <div className="rounded-2xl border border-zinc-200/90 bg-white p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-zinc-100">
              <div className="flex items-center gap-2">
                <span className="flex gap-1">
                  <span className="w-2 h-2 rounded-full bg-zinc-200" />
                  <span className="w-2 h-2 rounded-full bg-zinc-200" />
                  <span className="w-2 h-2 rounded-full bg-zinc-200" />
                </span>
                <span className="text-xs font-medium text-zinc-700">
                  {currentStep.dashboardTitle}
                </span>
              </div>
              <span className="text-[10px] font-mono-code uppercase tracking-wider text-zinc-400">
                Simulated UI
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {currentStep.metrics.map((m) => (
                <div
                  key={m.label}
                  className={`rounded-xl border px-3 py-2.5 transition-all ${toneBadge(m.tone)}`}
                >
                  <div className="text-[10px] opacity-75 mb-1 truncate">{m.label}</div>
                  <div className="font-mono-code text-xs font-semibold truncate">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-zinc-100 flex items-center gap-1.5 text-[11px] text-zinc-500">
            <Info className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
            <span>
              <strong className="font-medium text-zinc-700">What this simplifies:</strong>{' '}
              <LinkedText
                text={simulation.simplification}
                onOpenGlossary={onOpenGlossary}
              />
            </span>
          </div>
        </div>

        {/* Right: Under the Hood (Logs & Real Code) */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950 text-zinc-100 p-4 flex flex-col">
          <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-zinc-800">
            <span className="text-[11px] font-medium text-zinc-400 uppercase tracking-wider">
              Under the hood
            </span>
            <div className="inline-flex rounded-lg bg-zinc-900 p-0.5 border border-zinc-800">
              <button
                type="button"
                onClick={() => setUnderHoodTab('logs')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                  underHoodTab === 'logs'
                    ? 'bg-zinc-800 text-white'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <Terminal className="w-3 h-3" />
                Console logs
              </button>
              <button
                type="button"
                onClick={() => setUnderHoodTab('code')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                  underHoodTab === 'code'
                    ? 'bg-zinc-800 text-white'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <Code2 className="w-3 h-3" />
                Real code
              </button>
            </div>
          </div>

          {underHoodTab === 'logs' ? (
            <div className="font-mono-code text-[12px] leading-relaxed space-y-1.5 overflow-x-auto flex-1">
              {currentStep.logs.map((line, i) => (
                <div
                  key={i}
                  className={
                    line.includes('[error]') || line.includes('[alert]')
                      ? 'text-rose-400'
                      : line.includes('[warn]')
                      ? 'text-amber-300'
                      : line.includes('✓') || line.includes('200 OK')
                      ? 'text-emerald-400'
                      : 'text-zinc-300'
                  }
                >
                  {line}
                </div>
              ))}
            </div>
          ) : (
            <pre className="font-mono-code text-[11.5px] leading-relaxed text-zinc-200 overflow-x-auto m-0 flex-1">
              <code>{currentStep.codeSnippet}</code>
            </pre>
          )}
        </div>
      </div>
    </div>
  );
};
