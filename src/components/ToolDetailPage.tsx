import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  ExternalLink,
  Check,
  Copy,
  Clock,
  ShieldCheck,
  AlertTriangle,
  Layers,
  Hammer,
  BookOpen,
  Play,
  ArrowRight,
  Compass,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { TOOL_MAP, LAYERS, CONNECTIONS } from '../data/landscape';
import { SIMULATIONS } from '../data/simulations';
import { TOOL_GUIDES } from '../data/toolGuides';
import { TOOL_DEMOS } from '../data/demos';
import { TOOL_EXAMPLES } from '../data/toolExamples';
import { ToolIcon } from './ToolIcon';
import { ShortDemoPlayer } from './ShortDemoPlayer';
import { PlayableModel } from './PlayableModel';
import { SelfCheck } from './SelfCheck';
import { Term } from './Term';
import { LinkedText } from './LinkedText';

type DepthTab = '30s' | '5m' | 'test' | 'stack' | 'build';

interface ToolDetailPageProps {
  toolId: string;
  onBack: () => void;
  onSelectTool: (toolId: string) => void;
  onSelectSetup: (setupId: string) => void;
  onOpenGlossary: (termId: string) => void;
}

export const ToolDetailPage: React.FC<ToolDetailPageProps> = ({
  toolId,
  onBack,
  onSelectTool,
  onSelectSetup,
  onOpenGlossary,
}) => {
  const [depth, setDepth] = useState<DepthTab>('30s');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const tool = TOOL_MAP[toolId];
  const layer = LAYERS.find((l) => l.id === tool?.layer);
  const sim = SIMULATIONS[toolId];
  const guide = TOOL_GUIDES[toolId];
  const demo = TOOL_DEMOS[toolId];
  const example = TOOL_EXAMPLES[toolId];

  const connectedTools = useMemo(() => {
    if (!tool) return [];
    return CONNECTIONS.filter((c) => c.from === tool.id || c.to === tool.id).map((c) => {
      const partnerId = c.from === tool.id ? c.to : c.from;
      return {
        connection: c,
        partner: TOOL_MAP[partnerId],
      };
    });
  }, [tool]);

  if (!tool || !layer) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-16 text-center">
        <p className="text-sm text-zinc-500 mb-4">Tool not found.</p>
        <button
          type="button"
          onClick={onBack}
          className="px-4 py-2 rounded-full bg-zinc-950 text-white text-xs font-medium cursor-pointer"
        >
          Back to landscape
        </button>
      </div>
    );
  }

  const copyText = (key: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1600);
  };

  const depthTabs: Array<{ id: DepthTab; label: string; sub: string }> = [
    { id: '30s', label: '30 seconds', sub: 'Overview & clip' },
    { id: '5m', label: '5 minutes', sub: 'Guide & simulation' },
    { id: 'test', label: 'Test', sub: 'Quick self-check' },
    { id: 'stack', label: 'In your stack', sub: 'How it fits & costs' },
    { id: 'build', label: 'Build it', sub: guide?.realBuild.duration ?? '~15 min' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-6 pt-8 pb-24 animate-fade-in">
      {/* Top Breadcrumb + Verification Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-950 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to AI Landscape
        </button>

        <div className="flex flex-wrap items-center gap-2.5 text-[11px] text-zinc-500">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-zinc-200/90">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            Verified against official docs · {tool.lastVerified}
          </span>
          <a
            href={tool.docsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-zinc-200/90 text-zinc-700 hover:border-zinc-400 hover:text-zinc-950 transition-colors"
          >
            Official docs
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Tool Hero Header */}
      <header className="mb-8">
        <div className="flex items-start gap-4 mb-4">
          <div className="w-14 h-14 rounded-2xl bg-zinc-950 text-white flex items-center justify-center shadow-museum shrink-0">
            <ToolIcon toolId={tool.id} className="w-7 h-7" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500">
                <span className={`w-1.5 h-1.5 rounded-full ${layer.accentDot}`} />
                Layer {layer.index} · {layer.name}
              </span>
              <span className="text-zinc-300">·</span>
              <span className="text-xs text-zinc-500">{tool.freeTierNote}</span>
            </div>
            <h1 className="font-editorial text-3xl sm:text-5xl tracking-tight text-zinc-950">
              {tool.name}
            </h1>
          </div>
        </div>
        <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-3xl">
          <LinkedText text={tool.oneLiner} onOpenGlossary={onOpenGlossary} />
        </p>
      </header>

      {/* What it is / What it is NOT */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mb-8">
        <div className="rounded-2xl border border-zinc-200/90 bg-white p-4 shadow-tactile">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700 mb-1">
            What it is
          </div>
          <p className="text-sm text-zinc-700 leading-relaxed">
            <LinkedText text={tool.whatItIs} onOpenGlossary={onOpenGlossary} />
          </p>
        </div>
        <div className="rounded-2xl border border-zinc-200/90 bg-white p-4 shadow-tactile">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-1">
            What it is not
          </div>
          <p className="text-sm text-zinc-600 leading-relaxed">
            <LinkedText text={tool.whatItIsNot} onOpenGlossary={onOpenGlossary} />
          </p>
        </div>
      </div>

      {/* Full Playable Tool Experience */}
      {sim && guide ? (
        <>
          {/* Progressive Depth Ladder Navigation */}
          <div className="sticky top-16 z-30 -mx-2 px-2 py-2.5 mb-6 bg-[#FAFAFA]/90 backdrop-blur-md">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 p-1.5 rounded-2xl bg-white border border-zinc-200/90 shadow-tactile">
              {depthTabs.map((t) => {
                const active = depth === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setDepth(t.id)}
                    className={`px-3.5 py-2 rounded-xl text-left transition-all cursor-pointer ${
                      active
                        ? 'bg-zinc-950 text-white shadow-xs'
                        : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950'
                    }`}
                  >
                    <div className="text-xs font-semibold">{t.label}</div>
                    <div
                      className={`text-[11px] ${
                        active ? 'text-zinc-300' : 'text-zinc-400'
                      }`}
                    >
                      {t.sub}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab 1: 30 seconds — Plain-English Explanation + Video-Style Short Demo Clip */}
          {depth === '30s' && (
            <div className="space-y-6 animate-fade-in">
              {demo ? (
                <ShortDemoPlayer
                  demo={demo}
                  toolName={tool.name}
                  onOpenGlossary={onOpenGlossary}
                />
              ) : (
                <PlayableModel simulation={sim} onOpenGlossary={onOpenGlossary} />
              )}

              <div className="flex items-center justify-between rounded-2xl border border-zinc-200/90 bg-white px-5 py-4">
                <div className="text-xs sm:text-sm text-zinc-600">
                  Next up: 3-step high-level explanation followed by an interactive {tool.name} simulation.
                </div>
                <button
                  type="button"
                  onClick={() => setDepth('5m')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-zinc-950 text-white text-xs font-medium hover:bg-zinc-800 transition-colors cursor-pointer shrink-0"
                >
                  Go to 5 minutes
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* Tab 2: 5 minutes — High-Level Visual Guide FIRST, then Interactive Simulation */}
          {depth === '5m' && (
            <div className="space-y-7 animate-fade-in">
              <section>
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-zinc-400 mb-3">
                  <BookOpen className="w-3.5 h-3.5" />
                  How {tool.name} works in 3 simple steps
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {guide.tutorialSteps.map((step, idx) => (
                    <div
                      key={step.title}
                      className="relative rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-tactile flex flex-col justify-between"
                    >
                      <div>
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-zinc-100 text-zinc-700 font-mono-code text-[11px] font-medium mb-3">
                          {step.visualTag}
                        </div>
                        <h3 className="text-sm font-semibold text-zinc-950 mb-2">
                          {step.title}
                        </h3>
                        <p className="text-xs sm:text-[13px] text-zinc-600 leading-relaxed">
                          <LinkedText text={step.body} onOpenGlossary={onOpenGlossary} />
                        </p>
                      </div>
                      {step.termIds && step.termIds.length > 0 && (
                        <div className="mt-4 pt-3 border-t border-zinc-100 flex flex-wrap items-center gap-2 text-[11px] text-zinc-500">
                          <span>Terms:</span>
                          {step.termIds.map((tid) => (
                            <Term
                              key={tid}
                              id={tid}
                              onOpenGlossary={onOpenGlossary}
                            />
                          ))}
                        </div>
                      )}
                      {idx < guide.tutorialSteps.length - 1 && (
                        <div
                          className="hidden md:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-white border border-zinc-200 items-center justify-center text-zinc-400"
                          aria-hidden="true"
                        >
                          <ArrowRight className="w-3 h-3" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              {/* Visual Side-by-Side Comparison Card */}
              <section className="rounded-3xl border border-zinc-200/90 bg-white p-5 sm:p-6 shadow-museum">
                <h3 className="text-sm font-semibold text-zinc-950 mb-4">
                  {guide.visualComparison.title}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  <div className="rounded-2xl border border-rose-200/70 bg-rose-50/40 p-4">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-800 mb-1.5">
                      <XCircle className="w-4 h-4 text-rose-500" />
                      {guide.visualComparison.leftLabel}
                    </div>
                    <p className="text-sm text-rose-950/85 leading-relaxed">
                      <LinkedText
                        text={guide.visualComparison.leftText}
                        onOpenGlossary={onOpenGlossary}
                      />
                    </p>
                  </div>
                  <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-4">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-900 mb-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      {guide.visualComparison.rightLabel}
                    </div>
                    <p className="text-sm text-emerald-950/90 leading-relaxed">
                      <LinkedText
                        text={guide.visualComparison.rightText}
                        onOpenGlossary={onOpenGlossary}
                      />
                    </p>
                  </div>
                </div>
              </section>

              {/* Interactive Simulation — right after the high-level explanation */}
              <section className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-zinc-400">
                  <Play className="w-3.5 h-3.5" />
                  Now try it yourself · Interactive simulation
                </div>
                <PlayableModel simulation={sim} onOpenGlossary={onOpenGlossary} />
              </section>

              <div className="flex items-center justify-between rounded-2xl border border-zinc-200/90 bg-white px-5 py-4">
                <div className="text-xs sm:text-sm text-zinc-600">
                  Next up: lock in your intuition with a quick self-check test.
                </div>
                <button
                  type="button"
                  onClick={() => setDepth('test')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-zinc-950 text-white text-xs font-medium hover:bg-zinc-800 transition-colors cursor-pointer shrink-0"
                >
                  Take the Test
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* Tab 3: Test — Dedicated Self-Check Tab */}
          {depth === 'test' && (
            <div className="space-y-6 animate-fade-in">
              <SelfCheck questions={guide.quiz} onOpenGlossary={onOpenGlossary} />

              <div className="flex items-center justify-between rounded-2xl border border-zinc-200/90 bg-white px-5 py-4">
                <div className="text-xs sm:text-sm text-zinc-600">
                  Next up: see how {tool.name} connects to other tools, what it costs, and common gotchas.
                </div>
                <button
                  type="button"
                  onClick={() => setDepth('stack')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-zinc-950 text-white text-xs font-medium hover:bg-zinc-800 transition-colors cursor-pointer shrink-0"
                >
                  In your stack
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* Tab 3: In your stack — Visual Flow Diagram + Practical Cards */}
          {depth === 'stack' && (
            <div className="space-y-5 animate-fade-in">
              {/* Visual Stack Flow Strip */}
              <div className="rounded-3xl border border-zinc-200/90 bg-white p-5 sm:p-6 shadow-museum">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-3.5">
                  Where {tool.name} sits in a real app
                </div>
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  {guide.inYourStack.flowChain.map((node, i) => {
                    const isSelf = node.toLowerCase().includes(tool.name.toLowerCase());
                    return (
                      <React.Fragment key={node}>
                        <span
                          className={`px-3.5 py-2 rounded-xl text-xs font-medium border ${
                            isSelf
                              ? 'bg-zinc-950 text-white border-zinc-950 shadow-xs'
                              : 'bg-zinc-50 text-zinc-800 border-zinc-200/80'
                          }`}
                        >
                          {node}
                        </span>
                        {i < guide.inYourStack.flowChain.length - 1 && (
                          <ArrowRight className="w-4 h-4 text-zinc-300 shrink-0" />
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-tactile">
                  <div className="flex items-center gap-2 text-xs font-semibold text-zinc-950 mb-2">
                    <Layers className="w-4 h-4 text-zinc-500" />
                    How to connect it
                  </div>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    <LinkedText
                      text={guide.inYourStack.howToConnect}
                      onOpenGlossary={onOpenGlossary}
                    />
                  </p>
                </div>

                <div className="rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-tactile">
                  <div className="flex items-center gap-2 text-xs font-semibold text-zinc-950 mb-2">
                    <Clock className="w-4 h-4 text-zinc-500" />
                    What it costs
                  </div>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    <LinkedText
                      text={guide.inYourStack.costSummary}
                      onOpenGlossary={onOpenGlossary}
                    />
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-amber-200/80 bg-amber-50/40 p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-950 mb-2.5">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  Common beginner traps to avoid
                </div>
                <ul className="space-y-2 text-sm text-amber-950/85 list-disc pl-5">
                  {guide.inYourStack.whereItBreaks.map((item, i) => (
                    <li key={i} className="leading-relaxed">
                      <LinkedText text={item} onOpenGlossary={onOpenGlossary} />
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-tactile">
                  <div className="text-xs font-semibold text-zinc-950 mb-2">
                    Everyday workflow
                  </div>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    <LinkedText
                      text={guide.inYourStack.dayToDay}
                      onOpenGlossary={onOpenGlossary}
                    />
                  </p>
                </div>

                <div className="rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-tactile">
                  <div className="text-xs font-semibold text-zinc-950 mb-2">
                    When to pick another tool
                  </div>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    <LinkedText
                      text={guide.inYourStack.chooseElsewhere}
                      onOpenGlossary={onOpenGlossary}
                    />
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-zinc-200/90 bg-white px-5 py-4">
                <div className="text-xs sm:text-sm text-zinc-600">
                  Ready to try {tool.name} for real on your own account?
                </div>
                <button
                  type="button"
                  onClick={() => setDepth('build')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-zinc-950 text-white text-xs font-medium hover:bg-zinc-800 transition-colors cursor-pointer shrink-0"
                >
                  Build it ({guide.realBuild.duration})
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* Tab 4: Build it (~15 min real build) */}
          {depth === 'build' && (
            <div className="space-y-5 animate-fade-in">
              <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-museum">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-zinc-950 text-white text-[11px] font-medium">
                    <Hammer className="w-3 h-3" />
                    Real build · {guide.realBuild.duration}
                  </span>
                  <span className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2.5 py-0.5 rounded-full font-medium">
                    Cost up front: {guide.realBuild.costUpfront}
                  </span>
                </div>

                <h2 className="font-editorial text-2xl sm:text-3xl text-zinc-950 mb-2">
                  {guide.realBuild.title}
                </h2>
                <p className="text-sm text-zinc-600 mb-5">
                  <strong className="font-semibold text-zinc-900">What you will end up with: </strong>
                  <LinkedText
                    text={guide.realBuild.whatYouBuild}
                    onOpenGlossary={onOpenGlossary}
                  />
                </p>

                <div className="rounded-2xl bg-zinc-50 border border-zinc-200/70 p-4 mb-6">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mb-2">
                    What you need before starting
                  </div>
                  <ul className="space-y-1.5 text-sm text-zinc-700 list-disc pl-5">
                    {guide.realBuild.prerequisites.map((p, i) => (
                      <li key={i}>
                        <LinkedText text={p} onOpenGlossary={onOpenGlossary} />
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-5">
                  {guide.realBuild.steps.map((step, idx) => (
                    <div
                      key={step.title}
                      className="rounded-2xl border border-zinc-200/80 p-4 sm:p-5"
                    >
                      <div className="flex items-center gap-2.5 mb-2">
                        <span className="w-6 h-6 rounded-full bg-zinc-950 text-white font-mono-code text-xs flex items-center justify-center">
                          {idx + 1}
                        </span>
                        <h3 className="text-sm font-semibold text-zinc-950">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-sm text-zinc-600 mb-3 pl-8">
                        <LinkedText text={step.detail} onOpenGlossary={onOpenGlossary} />
                      </p>

                      {step.command && (
                        <div className="ml-0 sm:ml-8 rounded-xl bg-zinc-950 text-zinc-100 px-4 py-3 flex items-center justify-between gap-3 font-mono-code text-xs overflow-x-auto">
                          <code>$ {step.command}</code>
                          <button
                            type="button"
                            onClick={() => copyText(`cmd-${idx}`, step.command!)}
                            className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors cursor-pointer shrink-0"
                            title="Copy command"
                          >
                            {copiedKey === `cmd-${idx}` ? (
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      )}

                      {step.code && (
                        <div className="ml-0 sm:ml-8 rounded-xl bg-zinc-950 text-zinc-100 p-4 relative overflow-x-auto">
                          <button
                            type="button"
                            onClick={() => copyText(`code-${idx}`, step.code!)}
                            className="absolute top-3 right-3 p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors cursor-pointer"
                            title="Copy code"
                          >
                            {copiedKey === `code-${idx}` ? (
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                          <pre className="font-mono-code text-xs leading-relaxed m-0 pr-10">
                            <code>{step.code}</code>
                          </pre>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 p-4 text-sm text-emerald-950">
                  <strong className="font-semibold">How to check it worked: </strong>
                  <LinkedText
                    text={guide.realBuild.verifyCheck}
                    onOpenGlossary={onOpenGlossary}
                  />
                </div>
              </div>
            </div>
          )}
        </>
      ) : (
        /* Quick Guide for non-playable map tools — with concrete everyday example */
        <div className="space-y-5">
          {example && (
            <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 sm:p-7 shadow-museum">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">
                Real-world example in 30 seconds
              </div>
              <h2 className="font-editorial text-xl sm:text-2xl text-zinc-950 mb-5">
                <LinkedText text={example.scenario} onOpenGlossary={onOpenGlossary} />
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2.5 mb-5">
                <div className="rounded-2xl bg-zinc-50 border border-zinc-200/80 px-4 py-3">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 mb-0.5">
                    You give it
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-zinc-900">
                    <LinkedText text={example.youGive} onOpenGlossary={onOpenGlossary} />
                  </div>
                </div>

                <ArrowRight className="hidden sm:block w-4 h-4 text-zinc-300 shrink-0" />

                <div className="rounded-2xl bg-zinc-950 text-white px-4 py-3">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 mb-0.5">
                    {tool.name} does
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-white">
                    <LinkedText text={example.toolDoes} onOpenGlossary={onOpenGlossary} dark />
                  </div>
                </div>

                <ArrowRight className="hidden sm:block w-4 h-4 text-zinc-300 shrink-0" />

                <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200/80 px-4 py-3">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-emerald-700 mb-0.5">
                    You get back
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-emerald-950">
                    <LinkedText text={example.youGet} onOpenGlossary={onOpenGlossary} />
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-zinc-50 border border-zinc-200/70 px-4 py-3 text-xs sm:text-sm text-zinc-700">
                <strong className="font-semibold text-zinc-950">Beginner tip: </strong>
                <LinkedText text={example.tip} onOpenGlossary={onOpenGlossary} />
              </div>
            </div>
          )}

          <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 sm:p-7 shadow-tactile space-y-5">
            <div className="flex items-center gap-2 text-xs font-medium text-zinc-500">
              <Compass className="w-4 h-4" />
              Quick Stack Guide
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-zinc-50 border border-zinc-200/70 p-4">
                <div className="text-xs font-semibold text-zinc-950 mb-1.5">
                  Best used when
                </div>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  <LinkedText text={tool.bestWhen} onOpenGlossary={onOpenGlossary} />
                </p>
              </div>
              <div className="rounded-2xl bg-zinc-50 border border-zinc-200/70 p-4">
                <div className="text-xs font-semibold text-zinc-950 mb-1.5">
                  Common alternatives in this layer
                </div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {tool.alternatives.map((alt) => (
                    <span
                      key={alt}
                      className="px-2.5 py-1 rounded-full bg-white border border-zinc-200 text-xs text-zinc-700"
                    >
                      {alt}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Connected Tools Strip */}
      {connectedTools.length > 0 && (
        <section className="mt-12 pt-8 border-t border-zinc-200/80">
          <h2 className="text-sm font-semibold text-zinc-950 mb-1">
            Stacks well with {tool.name}
          </h2>
          <p className="text-xs text-zinc-500 mb-4">
            Follow a connection line from the landscape map to explore a partner tool.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {connectedTools.map(({ connection, partner }) => (
              <div
                key={connection.id}
                className="rounded-2xl border border-zinc-200/90 bg-white p-4 shadow-tactile flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-zinc-50 border border-zinc-200/80 flex items-center justify-center text-zinc-900 shrink-0">
                    <ToolIcon toolId={partner.id} className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-semibold text-zinc-950">
                        {partner.name}
                      </span>
                      {partner.hasPlayableModel && (
                        <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-zinc-950 text-white text-[9px] font-medium uppercase">
                          <Play className="w-2 h-2 fill-current" />
                          Play
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-zinc-500 truncate">{connection.label}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {connection.setupId && (
                    <button
                      type="button"
                      onClick={() => onSelectSetup(connection.setupId!)}
                      className="px-2.5 py-1.5 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-800 text-[11px] font-medium transition-colors cursor-pointer"
                    >
                      Setup
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setDepth('30s');
                      onSelectTool(partner.id);
                    }}
                    className="px-3 py-1.5 rounded-full bg-zinc-950 text-white text-[11px] font-medium hover:bg-zinc-800 transition-colors cursor-pointer"
                  >
                    Open →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
