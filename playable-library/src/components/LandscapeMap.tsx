import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import {
  ArrowRight,
  Play,
  Sparkles,
  Info,
  X,
  Layers,
  Link2,
} from 'lucide-react';
import {
  LAYERS,
  TOOLS,
  TOOL_MAP,
  CONNECTIONS,
  STACK_PRESETS,
  type LayerId,
} from '../data/landscape';
import { ToolIcon } from './ToolIcon';

interface LandscapeMapProps {
  onSelectTool: (toolId: string) => void;
  onSelectSetup: (setupId: string) => void;
}

interface Point {
  x: number;
  y: number;
}

interface LineGeometry {
  id: string;
  from: string;
  to: string;
  label: string;
  path: string;
  midX: number;
  midY: number;
  active: boolean;
  dimmed: boolean;
}

export const LandscapeMap: React.FC<LandscapeMapProps> = ({
  onSelectTool,
  onSelectSetup,
}) => {
  const [hoveredTool, setHoveredTool] = useState<string | null>(null);
  const [activePreset, setActivePreset] = useState<string>('all');
  const [openLayerInfo, setOpenLayerInfo] = useState<LayerId | null>(null);
  const [hoveredConnection, setHoveredConnection] = useState<string | null>(null);

  const canvasRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });
  const [nodeBoxes, setNodeBoxes] = useState<
    Record<string, { x: number; y: number; w: number; h: number }>
  >({});

  const preset = useMemo(
    () => STACK_PRESETS.find((p) => p.id === activePreset) ?? STACK_PRESETS[0],
    [activePreset]
  );

  // Measure node positions inside canvas for crisp SVG connection curves
  const measure = useCallback(() => {
    const container = canvasRef.current;
    if (!container) return;
    const cRect = container.getBoundingClientRect();
    const boxes: Record<string, { x: number; y: number; w: number; h: number }> = {};

    for (const tool of TOOLS) {
      const el = nodeRefs.current[tool.id];
      if (!el) continue;
      const r = el.getBoundingClientRect();
      boxes[tool.id] = {
        x: r.left - cRect.left,
        y: r.top - cRect.top,
        w: r.width,
        h: r.height,
      };
    }

    setCanvasSize({ width: cRect.width, height: cRect.height });
    setNodeBoxes(boxes);
  }, []);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(() => measure());
    if (canvasRef.current) ro.observe(canvasRef.current);
    window.addEventListener('resize', measure);
    const t = setTimeout(measure, 120);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
      clearTimeout(t);
    };
  }, [measure, openLayerInfo, activePreset]);

  // Determine which tools are highlighted right now
  const highlightedToolIds = useMemo(() => {
    if (hoveredTool) {
      const set = new Set<string>([hoveredTool]);
      for (const c of CONNECTIONS) {
        if (c.from === hoveredTool) set.add(c.to);
        if (c.to === hoveredTool) set.add(c.from);
      }
      return set;
    }
    if (preset.toolIds.length > 0) {
      return new Set<string>(preset.toolIds);
    }
    return null;
  }, [hoveredTool, preset]);

  // Build SVG bezier paths between connected nodes
  const lines: LineGeometry[] = useMemo(() => {
    return CONNECTIONS.map((conn) => {
      const a = nodeBoxes[conn.from];
      const b = nodeBoxes[conn.to];
      if (!a || !b) return null;

      // Determine anchor points depending on relative vertical/horizontal position
      const aCenter: Point = { x: a.x + a.w / 2, y: a.y + a.h / 2 };
      const bCenter: Point = { x: b.x + b.w / 2, y: b.y + b.h / 2 };

      let start: Point;
      let end: Point;
      let path: string;

      const sameRow = Math.abs(aCenter.y - bCenter.y) < 36;
      if (sameRow) {
        const leftToRight = aCenter.x < bCenter.x;
        start = {
          x: leftToRight ? a.x + a.w : a.x,
          y: aCenter.y,
        };
        end = {
          x: leftToRight ? b.x : b.x + b.w,
          y: bCenter.y,
        };
        const dx = Math.abs(end.x - start.x) * 0.4;
        path = `M ${start.x} ${start.y} C ${start.x + (leftToRight ? dx : -dx)} ${start.y - 18}, ${end.x + (leftToRight ? -dx : dx)} ${end.y - 18}, ${end.x} ${end.y}`;
      } else {
        const aAboveB = aCenter.y < bCenter.y;
        start = {
          x: aCenter.x,
          y: aAboveB ? a.y + a.h : a.y,
        };
        end = {
          x: bCenter.x,
          y: aAboveB ? b.y : b.y + b.h,
        };
        const dy = Math.max(32, Math.abs(end.y - start.y) * 0.48);
        const c1y = aAboveB ? start.y + dy : start.y - dy;
        const c2y = aAboveB ? end.y - dy : end.y + dy;
        path = `M ${start.x} ${start.y} C ${start.x} ${c1y}, ${end.x} ${c2y}, ${end.x} ${end.y}`;
      }

      const activeByHover =
        hoveredTool !== null && (conn.from === hoveredTool || conn.to === hoveredTool);
      const activeByPreset =
        hoveredTool === null &&
        preset.toolIds.length > 0 &&
        preset.toolIds.includes(conn.from) &&
        preset.toolIds.includes(conn.to);
      const active = activeByHover || activeByPreset || hoveredConnection === conn.id;
      const dimmed =
        (hoveredTool !== null && !activeByHover) ||
        (hoveredTool === null && preset.toolIds.length > 0 && !activeByPreset);

      return {
        id: conn.id,
        from: conn.from,
        to: conn.to,
        label: conn.label,
        path,
        midX: (start.x + end.x) / 2,
        midY: (start.y + end.y) / 2,
        active,
        dimmed,
      };
    }).filter((x): x is LineGeometry => x !== null);
  }, [nodeBoxes, hoveredTool, preset, hoveredConnection]);

  // Connections relevant to currently hovered tool
  const activeConnections = useMemo(() => {
    if (hoveredTool) {
      return CONNECTIONS.filter(
        (c) => c.from === hoveredTool || c.to === hoveredTool
      );
    }
    if (preset.toolIds.length > 0) {
      return CONNECTIONS.filter(
        (c) => preset.toolIds.includes(c.from) && preset.toolIds.includes(c.to)
      );
    }
    return [];
  }, [hoveredTool, preset]);

  const focusedTool = hoveredTool ? TOOL_MAP[hoveredTool] : null;

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-6 pt-10 pb-20">
      {/* Editorial Hero */}
      <section className="max-w-3xl mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-zinc-200/90 text-[11px] font-medium text-zinc-600 shadow-tactile mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-node-pulse" />
          Interactive AI Stack Museum · 6 Playable Models · No account needed
        </div>

        <h1 className="font-editorial text-4xl sm:text-6xl tracking-tight text-zinc-950 leading-[1.06] mb-4">
          Understand every AI tool by{' '}
          <span className="italic text-zinc-600">playing with it.</span>
        </h1>

        <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-2xl">
          Every tool sits on a shared map of the stack. Lines connect tools that pair well
          together. Click any icon to operate a live simulation in 30 seconds, then build
          something real in 15 minutes.
        </p>
      </section>

      {/* Stack Preset Selector Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 mb-5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-400 mr-1 flex items-center gap-1">
            <Layers className="w-3.5 h-3.5" />
            Stack
          </span>
          {STACK_PRESETS.map((p) => {
            const isSelected = p.id === activePreset;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setActivePreset(p.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'bg-zinc-950 text-white shadow-xs'
                    : 'bg-white border border-zinc-200 text-zinc-600 hover:border-zinc-300 hover:text-zinc-950'
                }`}
              >
                {p.name}
              </button>
            );
          })}
        </div>

        {preset.setupId ? (
          <button
            type="button"
            onClick={() => onSelectSetup(preset.setupId!)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-zinc-900 text-white text-xs font-medium hover:bg-zinc-800 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Open Setup Guide
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        ) : (
          <div className="text-xs text-zinc-500 flex items-center gap-2 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-950" />
              Playable ready
            </span>
            <span className="text-zinc-300">·</span>
            <span>Hover to trace pairings</span>
          </div>
        )}
      </div>

      {/* Main Interactive Visual Canvas */}
      <div
        ref={canvasRef}
        className="relative rounded-3xl border border-zinc-200/90 bg-white bg-dot-grid p-4 sm:p-7 shadow-museum overflow-hidden"
      >
        {/* SVG Connections Overlay */}
        <svg
          width={canvasSize.width}
          height={canvasSize.height}
          className="pointer-events-none absolute inset-0 z-10 overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>
          {lines.map((line) => (
            <g key={line.id}>
              {/* Base curve */}
              <path
                d={line.path}
                fill="none"
                stroke={line.active ? '#09090B' : '#D4D4D8'}
                strokeWidth={line.active ? 2 : 1.2}
                strokeOpacity={line.dimmed ? 0.14 : line.active ? 0.85 : 0.55}
                className="transition-all duration-300"
              />
              {/* Animated directional pulse on active connections */}
              {line.active && (
                <path
                  d={line.path}
                  fill="none"
                  stroke="#09090B"
                  strokeWidth={2.2}
                  strokeOpacity={0.95}
                  className="animate-flow"
                />
              )}
            </g>
          ))}
        </svg>

        {/* Five Stack Layers */}
        <div className="relative z-20 flex flex-col gap-6 sm:gap-8">
          {LAYERS.map((layer) => {
            const layerTools = TOOLS.filter((t) => t.layer === layer.id);
            const isInfoOpen = openLayerInfo === layer.id;

            return (
              <div
                key={layer.id}
                className="grid grid-cols-1 lg:grid-cols-[185px_1fr] gap-3 sm:gap-4 items-center"
              >
                {/* Layer Label Column */}
                <div className="flex flex-col items-start">
                  <div className="flex items-center gap-2">
                    <span className="font-mono-code text-[11px] text-zinc-400">
                      {layer.index}
                    </span>
                    <span className={`w-1.5 h-1.5 rounded-full ${layer.accentDot}`} />
                    <button
                      type="button"
                      onClick={() =>
                        setOpenLayerInfo(isInfoOpen ? null : layer.id)
                      }
                      className="group inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-900 hover:text-zinc-600 transition-colors cursor-pointer text-left"
                      title="Click to learn what this layer does"
                    >
                      {layer.name}
                      <Info className="w-3.5 h-3.5 text-zinc-400 group-hover:text-zinc-700 transition-colors" />
                    </button>
                  </div>
                  <span className="text-xs text-zinc-500 mt-0.5 pl-6">
                    {layer.tagline}
                  </span>

                  {isInfoOpen && (
                    <div className="animate-fade-in mt-2 ml-0 lg:ml-6 p-3 rounded-xl bg-zinc-50 border border-zinc-200/80 text-xs text-zinc-600 leading-relaxed relative">
                      <button
                        type="button"
                        onClick={() => setOpenLayerInfo(null)}
                        className="absolute top-2 right-2 text-zinc-400 hover:text-zinc-700 cursor-pointer"
                        aria-label="Close layer explanation"
                      >
                        <X className="w-3 h-3" />
                      </button>
                      <p className="pr-4">{layer.explainer}</p>
                    </div>
                  )}
                </div>

                {/* Tool Icon Nodes Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                  {layerTools.map((tool) => {
                    const isHighlighted =
                      highlightedToolIds === null || highlightedToolIds.has(tool.id);
                    const isDirectlyHovered = hoveredTool === tool.id;

                    return (
                      <button
                        key={tool.id}
                        ref={(el) => {
                          nodeRefs.current[tool.id] = el;
                        }}
                        type="button"
                        onMouseEnter={() => setHoveredTool(tool.id)}
                        onMouseLeave={() => setHoveredTool(null)}
                        onFocus={() => setHoveredTool(tool.id)}
                        onBlur={() => setHoveredTool(null)}
                        onClick={() => onSelectTool(tool.id)}
                        className={`group relative flex items-center gap-2.5 px-3 py-2.5 rounded-2xl border bg-white text-left transition-all duration-200 cursor-pointer w-full ${
                          isDirectlyHovered
                            ? 'border-zinc-950 shadow-museum-hover -translate-y-0.5 ring-1 ring-zinc-950/10'
                            : isHighlighted
                            ? 'border-zinc-200/90 hover:border-zinc-400 shadow-tactile'
                            : 'border-zinc-200/60 opacity-35'
                        }`}
                      >
                        {/* Expressive Icon Tile */}
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${
                            isDirectlyHovered
                              ? 'bg-zinc-950 text-white border-zinc-950'
                              : tool.hasPlayableModel
                              ? 'bg-zinc-50 text-zinc-900 border-zinc-200/80 group-hover:bg-zinc-950 group-hover:text-white group-hover:border-zinc-950'
                              : 'bg-zinc-50/70 text-zinc-600 border-zinc-200/60 group-hover:bg-zinc-100 group-hover:text-zinc-900'
                          }`}
                        >
                          <ToolIcon toolId={tool.id} className="w-[18px] h-[18px]" />
                        </div>

                        {/* Label + Role */}
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <span className="text-sm font-semibold text-zinc-950 truncate">
                              {tool.name}
                            </span>
                            {tool.hasPlayableModel && (
                              <span
                                className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-zinc-950 text-white text-[9px] font-medium uppercase tracking-wider shrink-0"
                                title="Interactive playable model available"
                              >
                                <Play className="w-2 h-2 fill-current" />
                                Play
                              </span>
                            )}
                          </div>
                          <span className="block text-[11px] text-zinc-500 truncate mt-0.5">
                            {tool.shortRole}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Connection Inspector Strip inside bottom of canvas */}
        <div className="relative z-20 mt-7 pt-4 border-t border-zinc-100 min-h-[54px] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {focusedTool ? (
            <>
              <div className="flex items-start sm:items-center gap-2.5 text-xs">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-zinc-950 text-white font-medium shrink-0">
                  <Link2 className="w-3 h-3" />
                  {focusedTool.name}
                </span>
                <span className="text-zinc-600">
                  {activeConnections.length > 0
                    ? activeConnections.map((c) => c.label).join(' · ')
                    : focusedTool.oneLiner}
                </span>
              </div>
              <span className="text-[11px] font-medium text-zinc-900 shrink-0">
                Click to open {focusedTool.hasPlayableModel ? 'playable model →' : 'quick guide →'}
              </span>
            </>
          ) : preset.toolIds.length > 0 ? (
            <>
              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-600">
                <span className="font-semibold text-zinc-950">{preset.name}:</span>
                {activeConnections.map((c) => (
                  <span
                    key={c.id}
                    onMouseEnter={() => setHoveredConnection(c.id)}
                    onMouseLeave={() => setHoveredConnection(null)}
                    className="px-2.5 py-0.5 rounded-full bg-zinc-100 text-zinc-700 text-[11px]"
                  >
                    {c.label}
                  </span>
                ))}
              </div>
            </>
          ) : (
            <div className="flex flex-wrap items-center justify-between w-full gap-2 text-xs text-zinc-500">
              <span>
                Tip: Hover any tool to trace what stacks with it, or click a layer title (01–05) to
                learn what that layer is for.
              </span>
              <span className="font-mono-code text-[11px] text-zinc-400">
                {TOOLS.length} tools · {CONNECTIONS.length} stack pairings
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Quick-Start Featured Playable Exhibits */}
      <section className="mt-14">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-widest text-zinc-400 mb-1.5">
              Start playing in 30 seconds
            </p>
            <h2 className="font-editorial text-3xl text-zinc-950">
              Featured playable models
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onSelectSetup('devin-on-modal')}
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-950 transition-colors cursor-pointer"
          >
            See how Devin & Modal pair together
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {['modal', 'devin', 'claude'].map((id) => {
            const t = TOOL_MAP[id];
            const layer = LAYERS.find((l) => l.id === t.layer)!;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onSelectTool(t.id)}
                className="group text-left rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-museum hover:shadow-museum-hover hover:border-zinc-400 hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-zinc-50 border border-zinc-200/80 flex items-center justify-center text-zinc-900 group-hover:bg-zinc-950 group-hover:text-white group-hover:border-zinc-950 transition-colors">
                      <ToolIcon toolId={t.id} className="w-5 h-5" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-zinc-500">
                      <span className={`w-1.5 h-1.5 rounded-full ${layer.accentDot}`} />
                      {layer.name}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-zinc-950 mb-1.5">
                    {t.name}
                  </h3>
                  <p className="text-xs text-zinc-600 leading-relaxed mb-4">
                    {t.oneLiner}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-zinc-100 text-xs font-medium text-zinc-900">
                  <span className="inline-flex items-center gap-1.5">
                    <Play className="w-3 h-3 fill-current" />
                    Launch playable model
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:translate-x-0.5 group-hover:text-zinc-950 transition-all" />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
