"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Flame, Play, Terminal } from "lucide-react";
import { TRAINING_MODULES } from "@/data/training/phases";
import { LESSONS } from "@/data/lessons";
import { useProgressStore } from "@/store/progress-store";
import { getLevelInfo } from "@/lib/gamification";
import { clsx } from "clsx";

export default function LearnPage() {
  const xp = useProgressStore((s) => s.xp);
  const lessonCompletions = useProgressStore((s) => s.lessonCompletions);
  const level = getLevelInfo(xp);

  const completedIds = new Set(lessonCompletions.map((l) => l.lessonId));

  return (
    <div className="mx-auto w-full max-w-7xl flex-1 px-6 py-10 lg:px-10 md:py-12">
      {/* Header */}
      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-pink-500/30 bg-pink-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-pink-300 mono">
            <Flame size={12} /> Phased DevOps &amp; Cloud Academy
          </div>
          <h1 className="text-3xl font-black tracking-tight text-foreground md:text-4xl">
            From Zero to Cloud &amp; Platform Engineer
          </h1>
          <p className="mt-2 max-w-xl text-sm text-muted sm:text-base">
            Follow the exact chronological journey: start with 1844 Signal History &amp; how the Internet works, master OSI &amp; Encryption, learn why DevOps was born, then practice in the Linux Simulator, Git/CI-CD, and Docker.
          </p>
        </div>

        <div className="shrink-0 rounded-2xl border border-pink-500/25 bg-surface p-5 shadow-xl md:w-72">
          <div className="text-lg font-bold text-foreground">Level {level.level}</div>
          <div className="text-xs text-emerald-400 font-semibold">{level.title}</div>
          <div className="mt-2 text-xs text-muted mono">{xp.toLocaleString()} XP earned</div>
        </div>
      </div>

      {/* Phased DevOps Training Modules */}
      <div className="space-y-5">
        {TRAINING_MODULES.map((mod) => {
          const isDone = completedIds.has(mod.id);
          return (
            <div
              key={mod.id}
              className={clsx(
                "flex flex-col justify-between gap-4 rounded-2xl border p-6 transition-all md:flex-row md:items-center",
                isDone
                  ? "border-emerald-500/40 bg-emerald-950/15"
                  : "border-pink-500/20 bg-surface hover:border-amber-400/50",
              )}
            >
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider mono">
                  <span className="text-amber-400">{mod.phaseTitle}</span>
                  <span className="text-muted-2">•</span>
                  <span className="text-muted">{mod.duration}</span>
                  {mod.linuxMission && (
                    <span className="inline-flex items-center gap-1 rounded bg-emerald-500/15 px-2 py-0.5 text-emerald-300">
                      <Terminal size={11} /> Live Linux Simulator
                    </span>
                  )}
                </div>
                <h2 className="mt-1.5 text-xl font-bold text-foreground">{mod.title}</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">{mod.storyHook}</p>
              </div>

              <div className="flex shrink-0 items-center gap-4">
                <span className="text-xs font-bold text-cyan-400 mono">+{mod.xpReward} XP</span>
                <Link
                  href={`/learn/training/${mod.id}`}
                  className={clsx(
                    "inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold transition-colors",
                    isDone
                      ? "border border-emerald-500/40 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25"
                      : "bg-gradient-to-r from-amber-400 to-pink-500 text-black hover:opacity-90",
                  )}
                >
                  {isDone ? (
                    <>
                      <CheckCircle2 size={14} /> Review Module
                    </>
                  ) : (
                    <>
                      <Play size={14} /> Start Phase {mod.phase}
                    </>
                  )}
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Architecture Canvas Drills */}
      <div className="mt-14 border-t border-border pt-10">
        <h2 className="text-lg font-bold text-foreground">Architecture &amp; Scaling Drills</h2>
        <p className="mt-1 text-xs text-muted">Practice wiring Load Balancers, Caching, Queues, and Databases on the canvas.</p>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {LESSONS.map((lesson) => (
            <Link
              key={lesson.id}
              href={`/learn/${lesson.id}`}
              className="group flex items-center justify-between rounded-xl border border-border bg-surface/60 p-4 transition-colors hover:border-emerald-400/50"
            >
              <div>
                <div className="text-[10px] font-bold uppercase text-muted-2 mono">Drill {lesson.index}</div>
                <div className="mt-0.5 text-sm font-bold text-foreground group-hover:text-emerald-400">
                  {lesson.title}
                </div>
              </div>
              <ArrowRight size={15} className="text-muted group-hover:text-emerald-400" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
