import React, { useState, useEffect, useMemo } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  ExternalLink,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  AlertTriangle,
  Globe,
  Cpu,
  Terminal,
  Mail,
  Search,
  GitPullRequest,
  Moon,
  Image as ImageIcon,
} from 'lucide-react';
import type { ToolDemoClip, DemoScene } from '../data/demos';
import { ToolIcon } from './ToolIcon';
import { LinkedText } from './LinkedText';

interface ShortDemoPlayerProps {
  demo: ToolDemoClip;
  toolName: string;
  onOpenGlossary?: (termId: string) => void;
}

function formatTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  return `0:${s < 10 ? '0' : ''}${s}`;
}

const SceneVisual: React.FC<{ scene: DemoScene; toolId: string }> = ({
  scene,
  toolId,
}) => {
  const isWarning =
    scene.visualType === 'wrong-reply' || scene.visualType === 'trace-inspect';
  const isSuccess =
    scene.visualType === 'bw-result' ||
    scene.visualType === 'sleep-zero' ||
    scene.visualType === 'pr-ready' ||
    scene.visualType === 'consistent-batch' ||
    scene.visualType === 'privacy-shield' ||
    scene.visualType === 'answer-found' ||
    scene.visualType === 'eval-pass' ||
    scene.visualType === 'live-site';

  const getVisualIcon = () => {
    switch (scene.visualType) {
      case 'upload-photo':
      case 'bw-result':
        return <ImageIcon className="w-6 h-6" />;
      case 'cloud-wake':
        return <Cpu className="w-6 h-6" />;
      case 'sleep-zero':
        return <Moon className="w-6 h-6" />;
      case 'task-prompt':
      case 'agent-coding':
        return <Terminal className="w-6 h-6" />;
      case 'browser-check':
        return <Globe className="w-6 h-6" />;
      case 'pr-ready':
        return <GitPullRequest className="w-6 h-6" />;
      case 'inbox-email':
      case 'label-applied':
      case 'consistent-batch':
        return <Mail className="w-6 h-6" />;
      case 'ai-reading':
        return <Sparkles className="w-6 h-6" />;
      case 'user-question':
      case 'vector-match':
      case 'answer-found':
        return <Search className="w-6 h-6" />;
      case 'privacy-shield':
        return <ShieldCheck className="w-6 h-6" />;
      case 'wrong-reply':
      case 'trace-inspect':
        return <AlertTriangle className="w-6 h-6" />;
      case 'prompt-fix':
      case 'eval-pass':
        return <CheckCircle2 className="w-6 h-6" />;
      default:
        return <ToolIcon toolId={toolId} className="w-6 h-6" />;
    }
  };

  return (
    <div
      key={scene.id}
      className="animate-fade-in w-full max-w-xl mx-auto rounded-2xl border border-white/15 bg-zinc-900/90 backdrop-blur-md p-5 sm:p-6 shadow-2xl"
    >
      {/* Top mock window chrome */}
      <div className="flex items-center justify-between gap-3 pb-3.5 mb-4 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          <span className="ml-2 font-mono-code text-[11px] text-zinc-400">
            {scene.chapter}
          </span>
        </div>
        {scene.badge && (
          <span
            className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${
              isWarning
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                : isSuccess
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                : 'bg-white/10 text-zinc-200 border border-white/15'
            }`}
          >
            {scene.badge}
          </span>
        )}
      </div>

      {/* Main visual content row */}
      <div className="flex items-center gap-4">
        <div
          className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border ${
            isWarning
              ? 'bg-amber-500/15 border-amber-400/30 text-amber-300'
              : isSuccess
              ? 'bg-emerald-500/15 border-emerald-400/30 text-emerald-300'
              : 'bg-white/10 border-white/15 text-white'
          }`}
        >
          {getVisualIcon()}
        </div>

        <div className="min-w-0 flex-1">
          {scene.metricLabel && scene.metricValue && (
            <div className="flex items-baseline gap-2 mb-1.5">
              <span className="text-[11px] uppercase tracking-wider text-zinc-400">
                {scene.metricLabel}:
              </span>
              <span
                className={`text-sm sm:text-base font-semibold ${
                  isWarning
                    ? 'text-amber-300'
                    : isSuccess
                    ? 'text-emerald-300'
                    : 'text-white'
                }`}
              >
                {scene.metricValue}
              </span>
            </div>
          )}

          {scene.snippet && (
            <div className="rounded-xl bg-black/50 border border-white/10 px-3.5 py-2 font-mono-code text-xs text-zinc-200 truncate">
              {scene.snippet}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const ShortDemoPlayer: React.FC<ShortDemoPlayerProps> = ({
  demo,
  toolName,
  onOpenGlossary,
}) => {
  const [elapsed, setElapsed] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    setElapsed(0);
    setIsPlaying(true);
  }, [demo.toolId]);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setElapsed((prev) => {
        const next = prev + 0.1;
        if (next >= demo.durationSec) {
          return 0; // loop smoothly like a short product clip
        }
        return next;
      });
    }, 100);
    return () => clearInterval(interval);
  }, [isPlaying, demo.durationSec]);

  const currentSceneIndex = useMemo(() => {
    const idx = demo.scenes.findIndex(
      (s) => elapsed >= s.startSec && elapsed < s.endSec
    );
    return idx === -1 ? demo.scenes.length - 1 : idx;
  }, [elapsed, demo.scenes]);

  const currentScene = demo.scenes[currentSceneIndex];
  const progressPct = Math.min(100, (elapsed / demo.durationSec) * 100);

  return (
    <div className="space-y-5">
      {/* 1. Plain-English "What it actually does" Explainer */}
      <div className="rounded-3xl border border-zinc-200/90 bg-white p-5 sm:p-6 shadow-museum">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-2">
          In plain English · What {toolName} actually does
        </div>
        <p className="text-base sm:text-[17px] text-zinc-900 leading-relaxed mb-5">
          <LinkedText text={demo.plainExplanation} onOpenGlossary={onOpenGlossary} />
        </p>

        {/* Simple Input -> Tool -> Output strip */}
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2.5">
          <div className="rounded-2xl bg-zinc-50 border border-zinc-200/80 px-4 py-3">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 mb-0.5">
              You give it
            </div>
            <div className="text-xs sm:text-sm font-medium text-zinc-900">
              <LinkedText text={demo.youGive} onOpenGlossary={onOpenGlossary} />
            </div>
          </div>

          <ArrowRight className="hidden sm:block w-4 h-4 text-zinc-300 shrink-0" />

          <div className="rounded-2xl bg-zinc-950 text-white px-4 py-3">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 mb-0.5">
              {toolName} does
            </div>
            <div className="text-xs sm:text-sm font-medium text-white">
              <LinkedText text={demo.toolDoes} onOpenGlossary={onOpenGlossary} dark />
            </div>
          </div>

          <ArrowRight className="hidden sm:block w-4 h-4 text-zinc-300 shrink-0" />

          <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200/80 px-4 py-3">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-emerald-700 mb-0.5">
              You get back
            </div>
            <div className="text-xs sm:text-sm font-medium text-emerald-950">
              <LinkedText text={demo.youGet} onOpenGlossary={onOpenGlossary} />
            </div>
          </div>
        </div>
      </div>

      {/* 2. Short Video-Style Demo Clip */}
      <div className="rounded-3xl border border-zinc-900 bg-zinc-950 text-white shadow-museum overflow-hidden">
        {/* Video Top Overlay Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 text-[11px] font-medium text-zinc-200">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isPlaying ? 'bg-emerald-400 animate-pulse' : 'bg-zinc-400'
                }`}
              />
              {demo.durationSec}s Demo Clip
            </span>
            <span className="text-xs sm:text-sm font-medium text-zinc-100">
              {demo.clipTitle}
            </span>
          </div>

          <a
            href={demo.officialVideoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-400 hover:text-white transition-colors"
          >
            Official {demo.companyName} site
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        {/* 16:9 Cinema Stage */}
        <div className="relative px-5 sm:px-10 py-10 sm:py-12 min-h-[290px] sm:min-h-[330px] flex flex-col items-center justify-center select-none bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_60%)]">
          {/* Clickable Visual Frame + Pause Overlay (caption stays clickable below) */}
          <div
            onClick={() => setIsPlaying((p) => !p)}
            className="relative w-full max-w-xl mx-auto cursor-pointer"
          >
            <SceneVisual scene={currentScene} toolId={demo.toolId} />

            {!isPlaying && (
              <div className="absolute inset-0 rounded-2xl bg-black/35 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-white text-zinc-950 flex items-center justify-center shadow-2xl">
                  <Play className="w-7 h-7 fill-current ml-0.5" />
                </div>
              </div>
            )}
          </div>

          {/* Cinema Caption Bar (always above overlay so glossary links work while paused) */}
          <p className="relative z-20 mt-6 max-w-2xl text-center text-sm sm:text-base font-medium text-zinc-100 leading-relaxed">
            <LinkedText
              text={currentScene.caption}
              onOpenGlossary={onOpenGlossary}
              dark
            />
          </p>
        </div>

        {/* Video Player Controls & Chapter Scrubber */}
        <div className="px-5 py-4 bg-black/40 border-t border-white/10">
          {/* Chapter pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3.5">
            {demo.scenes.map((scene, idx) => {
              const active = idx === currentSceneIndex;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => {
                    setElapsed(scene.startSec + 0.05);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-left text-[11px] font-medium transition-all cursor-pointer truncate ${
                    active
                      ? 'bg-white text-zinc-950'
                      : 'bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-zinc-200'
                  }`}
                >
                  {scene.chapter}
                </button>
              );
            })}
          </div>

          {/* Scrubber + Play/Pause + Timecode */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? 'Pause demo' : 'Play demo'}
              className="w-8 h-8 rounded-full bg-white text-zinc-950 flex items-center justify-center hover:bg-zinc-200 transition-colors cursor-pointer shrink-0"
            >
              {isPlaying ? (
                <Pause className="w-3.5 h-3.5 fill-current" />
              ) : (
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setElapsed(0);
                setIsPlaying(true);
              }}
              aria-label="Restart demo"
              className="w-8 h-8 rounded-full bg-white/10 text-zinc-200 flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>

            {/* Clickable & keyboard-accessible progress bar */}
            <div
              role="slider"
              tabIndex={0}
              aria-label="Demo timeline"
              aria-valuemin={0}
              aria-valuemax={demo.durationSec}
              aria-valuenow={Math.floor(elapsed)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') {
                  e.preventDefault();
                  setElapsed((prev) => Math.min(demo.durationSec, prev + 1));
                } else if (e.key === 'ArrowLeft') {
                  e.preventDefault();
                  setElapsed((prev) => Math.max(0, prev - 1));
                } else if (e.key === 'Home') {
                  e.preventDefault();
                  setElapsed(0);
                } else if (e.key === 'End') {
                  e.preventDefault();
                  setElapsed(demo.durationSec - 0.1);
                }
              }}
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const pct = Math.max(
                  0,
                  Math.min(1, (e.clientX - rect.left) / rect.width)
                );
                setElapsed(pct * demo.durationSec);
              }}
              className="relative flex-1 h-2 rounded-full bg-white/15 cursor-pointer overflow-hidden focus:outline-none focus:ring-2 focus:ring-white/60"
            >
              <div
                className="h-full bg-white rounded-full transition-all duration-100"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <span className="font-mono-code text-[11px] text-zinc-400 shrink-0 tabular-nums">
              {formatTime(elapsed)} / {formatTime(demo.durationSec)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
