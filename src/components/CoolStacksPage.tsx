import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Layers,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import {
  LAYER_SYNERGIES,
  COOL_STACKS,
  STACK_RULES,
} from '../data/coolStacks';
import { LAYERS, TOOL_MAP } from '../data/landscape';
import { ToolIcon } from './ToolIcon';
import { LinkedText } from './LinkedText';

interface CoolStacksPageProps {
  onSelectTool: (toolId: string) => void;
  onOpenGlossary?: (termId: string) => void;
}

export const CoolStacksPage: React.FC<CoolStacksPageProps> = ({
  onSelectTool,
  onOpenGlossary,
}) => {
  const [activeStackId, setActiveStackId] = useState<string>(COOL_STACKS[0].id);

  const activeStack =
    COOL_STACKS.find((s) => s.id === activeStackId) ?? COOL_STACKS[0];

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-6 pt-10 pb-24 animate-fade-in">
      {/* Hero */}
      <section className="max-w-3xl mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-zinc-200/90 text-[11px] font-medium text-zinc-600 shadow-tactile mb-5">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
          Stack Architecture · How tools complement each other
        </div>

        <h1 className="font-editorial text-4xl sm:text-5xl tracking-tight text-zinc-950 leading-[1.08] mb-4">
          How to build a <span className="text-zinc-500">strong AI stack</span>
        </h1>

        <p className="text-base text-zinc-600 leading-relaxed max-w-2xl">
          <LinkedText
            text="No single AI tool does everything well. Strong AI products combine 4 to 5 focused tools—where each layer covers the blind spots of the others."
            onOpenGlossary={onOpenGlossary}
          />
        </p>
      </section>

      {/* Section 1: How the 5 Layers Complement Each Other */}
      <section className="mb-16">
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-zinc-400 mb-4">
          <Layers className="w-3.5 h-3.5" />
          Why you combine layers · Each covers another’s blind spot
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-3.5">
          {LAYER_SYNERGIES.map((syn) => {
            const layer = LAYERS.find((l) => l.id === syn.layerId);
            if (!layer) return null;

            return (
              <div
                key={syn.layerId}
                className="rounded-2xl border border-zinc-200/90 bg-white p-4 shadow-tactile flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-mono-code text-[11px] text-zinc-400">
                      {layer.index}
                    </span>
                    <span className={`w-2 h-2 rounded-full ${layer.accentDot}`} />
                    <span className="text-xs font-semibold text-zinc-950">
                      {syn.roleMetaphor}
                    </span>
                  </div>
                  <div className="text-[11px] font-medium text-zinc-500 mb-3">
                    {layer.name}
                  </div>

                  <p className="text-xs text-zinc-700 leading-relaxed mb-3">
                    <strong className="font-semibold text-zinc-950">Brings: </strong>
                    <LinkedText
                      text={syn.whatItBrings}
                      onOpenGlossary={onOpenGlossary}
                    />
                  </p>
                  <p className="text-xs text-zinc-500 leading-relaxed mb-3">
                    <strong className="font-semibold text-zinc-700">Blind spot: </strong>
                    <LinkedText
                      text={syn.whatItNeeds}
                      onOpenGlossary={onOpenGlossary}
                    />
                  </p>
                </div>

                <div className="pt-3 border-t border-zinc-100 text-[11px] text-emerald-800 leading-snug">
                  <span className="font-semibold">Paired with: </span>
                  <LinkedText
                    text={syn.complementedBy}
                    onOpenGlossary={onOpenGlossary}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 2: 4 Curated Cool Stacks */}
      <section className="mb-16">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-widest text-zinc-400 mb-1.5">
              Proven combinations you can copy today
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl text-zinc-950">
              4 Cool Stacks in action
            </h2>
          </div>
        </div>

        {/* Stack Selector Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-7">
          {COOL_STACKS.map((stack) => {
            const active = stack.id === activeStack.id;
            return (
              <button
                key={stack.id}
                type="button"
                onClick={() => setActiveStackId(stack.id)}
                className={`text-left rounded-2xl border p-4 transition-all cursor-pointer ${
                  active
                    ? 'bg-zinc-950 text-white border-zinc-950 shadow-museum'
                    : 'bg-white text-zinc-900 border-zinc-200/90 hover:border-zinc-400 shadow-tactile'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span
                    className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                      active
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-zinc-100 text-zinc-600'
                    }`}
                  >
                    {stack.badge}
                  </span>
                </div>
                <div className="text-sm font-semibold mb-1">{stack.name}</div>
                <div
                  className={`text-xs leading-snug mb-3 ${
                    active ? 'text-zinc-300' : 'text-zinc-500'
                  }`}
                >
                  {stack.tagline}
                </div>
                <div className="flex items-center gap-1.5">
                  {stack.tools.map((t) => (
                    <span
                      key={t.toolId}
                      className={`w-6 h-6 rounded-lg flex items-center justify-center border ${
                        active
                          ? 'bg-zinc-800 border-zinc-700 text-white'
                          : 'bg-zinc-50 border-zinc-200 text-zinc-800'
                      }`}
                    >
                      <ToolIcon toolId={t.toolId} className="w-3.5 h-3.5" />
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Cool Stack Blueprint */}
        <div
          key={activeStack.id}
          className="animate-fade-in rounded-3xl border border-zinc-200/90 bg-white p-6 sm:p-8 shadow-museum"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-zinc-950 text-white text-xs font-medium">
                {activeStack.badge}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-xs font-medium">
                {activeStack.startCost}
              </span>
              <span className="text-xs text-zinc-500">
                Best for: {activeStack.bestFor}
              </span>
            </div>
          </div>

          <h3 className="font-editorial text-2xl sm:text-3xl text-zinc-950 mb-2">
            {activeStack.name}
          </h3>
          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-3xl mb-7">
            <LinkedText
              text={activeStack.whyItIsStrong}
              onOpenGlossary={onOpenGlossary}
            />
          </p>

          {/* Left-to-Right Complementary Tool Chain */}
          <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-3">
            How each tool hands off to the next (click any tool to explore it)
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3.5 mb-7">
            {activeStack.tools.map((item, idx) => {
              const tool = TOOL_MAP[item.toolId];
              return (
                <div
                  key={item.toolId}
                  className="relative rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-4 flex flex-col justify-between hover:bg-white hover:border-zinc-400 transition-all"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectTool(item.toolId)}
                      className="w-full flex items-center justify-between gap-2 mb-2.5 cursor-pointer group text-left"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-8 h-8 rounded-xl bg-zinc-950 text-white flex items-center justify-center shrink-0">
                          <ToolIcon toolId={item.toolId} className="w-4 h-4" />
                        </span>
                        <div>
                          <div className="text-xs font-semibold text-zinc-950 group-hover:underline">
                            {tool?.name ?? item.toolId}
                          </div>
                          <div className="text-[10px] text-zinc-500">
                            {item.layerLabel}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-zinc-950 transition-colors shrink-0" />
                    </button>

                    <p className="text-xs text-zinc-700 leading-relaxed mb-3">
                      <LinkedText text={item.job} onOpenGlossary={onOpenGlossary} />
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-zinc-200/70 text-[11px] text-zinc-500 leading-snug">
                    <span className="font-semibold text-zinc-800">Hands off: </span>
                    <LinkedText
                      text={item.complementsNext}
                      onOpenGlossary={onOpenGlossary}
                    />
                  </div>

                  {idx < activeStack.tools.length - 1 && (
                    <div
                      className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-5 h-5 rounded-full bg-white border border-zinc-300 items-center justify-center text-zinc-500"
                      aria-hidden="true"
                    >
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Why This Stack Clicks Banner */}
          <div className="rounded-2xl bg-emerald-50/60 border border-emerald-200/80 px-5 py-4 flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-emerald-950 leading-relaxed">
              <strong className="font-semibold">Why this combination works: </strong>
              <LinkedText
                text={activeStack.synergySummary}
                onOpenGlossary={onOpenGlossary}
              />
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: 3 Golden Rules */}
      <section>
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-zinc-400 mb-4">
          <ShieldCheck className="w-3.5 h-3.5" />
          3 simple rules for building your own stack
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {STACK_RULES.map((rule, idx) => (
            <div
              key={rule.title}
              className="rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-tactile"
            >
              <div className="inline-flex items-center gap-1.5 text-xs font-mono-code text-zinc-400 mb-2">
                <Zap className="w-3.5 h-3.5 text-zinc-700" />
                Rule 0{idx + 1}
              </div>
              <h3 className="text-sm font-semibold text-zinc-950 mb-1.5">
                {rule.title}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                <LinkedText text={rule.body} onOpenGlossary={onOpenGlossary} />
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
