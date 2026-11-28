"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { TRAINING_MODULES } from "@/data/training/phases";
import { LESSONS } from "@/data/lessons";
import { useProgressStore } from "@/store/progress-store";
import { clsx } from "clsx";

export default function LearnPage() {
  const lessonCompletions = useProgressStore((s) => s.lessonCompletions);
  const completedIds = new Set(lessonCompletions.map((l) => l.lessonId));

  const nextModule = TRAINING_MODULES.find((m) => !completedIds.has(m.id)) ?? TRAINING_MODULES[0];

  return (
    <div className="mx-auto w-full max-w-5xl flex-1 px-6 py-12 lg:px-10">
      {/* Simple Header + One Clear Primary Action */}
      <div className="mb-10 flex flex-wrap items-center justify-between gap-6 border-b border-border pb-8">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
            Learn Step by Step
          </h1>
          <p className="mt-2 text-base text-muted">
            Start at Step 1 and go in order. Zero experience needed.
          </p>
        </div>

        <Link
          href={`/learn/training/${nextModule.id}`}
          className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-black uppercase tracking-wider text-black transition-colors hover:bg-zinc-200"
        >
          {completedIds.has(nextModule.id) ? "Review" : `Start Step ${nextModule.stepNumber}`} <ArrowRight size={16} />
        </Link>
      </div>

      {/* Clean Numbered Chronological List */}
      <div className="space-y-3">
        {TRAINING_MODULES.map((mod) => {
          const isDone = completedIds.has(mod.id);
          const isNext = nextModule.id === mod.id && !isDone;

          return (
            <Link
              key={mod.id}
              href={`/learn/training/${mod.id}`}
              className={clsx(
                "group flex items-center justify-between gap-4 rounded-xl border px-5 py-4 transition-all",
                isDone
                  ? "border-emerald-500/30 bg-surface"
                  : isNext
                    ? "border-white bg-surface shadow-sm"
                    : "border-border bg-surface hover:border-border-strong",
              )}
            >
              <div className="flex items-center gap-4 min-w-0">
                <span
                  className={clsx(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-black mono",
                    isDone
                      ? "bg-emerald-500/15 text-emerald-400"
                      : isNext
                        ? "bg-white text-black"
                        : "bg-surface-2 text-muted",
                  )}
                >
                  {isDone ? <CheckCircle2 size={18} /> : String(mod.stepNumber).padStart(2, "0")}
                </span>

                <div className="min-w-0">
                  <div className="truncate text-base font-bold text-white">{mod.title}</div>
                  <div className="truncate text-xs text-muted">{mod.phaseTitle}</div>
                </div>
              </div>

              <span
                className={clsx(
                  "shrink-0 text-xs font-bold mono",
                  isDone ? "text-emerald-400" : isNext ? "text-white" : "text-muted group-hover:text-white",
                )}
              >
                {isDone ? "Done" : isNext ? "Start →" : "Open →"}
              </span>
            </Link>
          );
        })}
      </div>

      {/* Minimal Practice Drills Section */}
      <div className="mt-14 border-t border-border pt-8">
        <h2 className="text-sm font-bold uppercase tracking-wider text-muted mono">
          Extra Cloud Canvas Practice
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {LESSONS.map((lesson) => {
            const done = completedIds.has(lesson.id);
            return (
              <Link
                key={lesson.id}
                href={`/learn/${lesson.id}`}
                className="flex items-center justify-between rounded-xl border border-border bg-surface px-4 py-3 text-sm transition-colors hover:border-white/40"
              >
                <span className="font-semibold text-white">{lesson.title}</span>
                {done ? (
                  <CheckCircle2 size={15} className="text-emerald-400" />
                ) : (
                  <ArrowRight size={14} className="text-muted" />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
