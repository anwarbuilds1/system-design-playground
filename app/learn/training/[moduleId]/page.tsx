"use client";

import { useState } from "react";
import { useParams, useRouter, notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, HelpCircle } from "lucide-react";
import { TRAINING_MODULES, type VisualDiagramType } from "@/data/training/phases";
import { VisualConceptStage } from "@/components/training/VisualConceptStage";
import { LinuxTerminalSim } from "@/components/training/LinuxTerminalSim";
import { useProgressStore } from "@/store/progress-store";

type Slide =
  | { kind: "story" }
  | { kind: "visual"; subSlide: number }
  | { kind: "practice" }
  | { kind: "done" };

function getVisualSlideCount(type: VisualDiagramType): number {
  if (type === "signals_physics") return 3;
  if (type === "global_internet") return 2;
  if (type === "transport_tls") return 3;
  if (type === "linux_process") return 0; // Linux module jumps straight from Story -> Linux Terminal
  return 1;
}

export default function TrainingModulePage() {
  const params = useParams<{ moduleId: string }>();
  const router = useRouter();
  const modIdx = TRAINING_MODULES.findIndex((m) => m.id === params.moduleId);
  if (modIdx === -1) notFound();

  const mod = TRAINING_MODULES[modIdx];
  const nextMod = modIdx + 1 < TRAINING_MODULES.length ? TRAINING_MODULES[modIdx + 1] : null;
  const completeLesson = useProgressStore((s) => s.completeLesson);

  // Build one single flat linear sequence of slides (zero nested tabs!)
  const slides: Slide[] = [{ kind: "story" }];
  const visualCount = getVisualSlideCount(mod.visualType);
  for (let i = 0; i < visualCount; i++) {
    slides.push({ kind: "visual", subSlide: i });
  }
  slides.push({ kind: "practice" });
  slides.push({ kind: "done" });

  const [slideIdx, setSlideIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  const currentSlide = slides[slideIdx];
  const totalSlides = slides.length;

  const handleSuccess = () => {
    if (!completed) {
      completeLesson(mod.id, 100, mod.xpReward);
      setCompleted(true);
    }
  };

  const chosenOption = mod.quizChallenge?.options.find((o) => o.id === selectedOption);

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-between gap-8 px-6 py-8 lg:px-10">
      {/* Top Bar: Exit to All Lessons + Simple Linear Progress Indicator */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
        <div className="flex items-center gap-4">
          <Link
            href="/learn"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-muted hover:text-white"
          >
            <ArrowLeft size={14} /> All Lessons
          </Link>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-muted mono">{mod.phaseTitle}</div>
            <h1 className="text-lg font-black text-white sm:text-xl">{mod.title}</h1>
          </div>
        </div>

        {/* Simple Linear Step Counter + Progress Dots (no nested tabs!) */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-muted mono">
            Step {slideIdx + 1} of {totalSlides}
          </span>
          <div className="flex items-center gap-1.5">
            {slides.map((_, i) => (
              <span
                key={i}
                className={`h-2 rounded-full transition-all ${
                  i === slideIdx ? "w-6 bg-white" : i < slideIdx ? "w-2 bg-emerald-400" : "w-2 bg-border-strong"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* SLIDE CONTENT: Strictly ONE thing on screen */}
      <div className="flex flex-1 flex-col justify-center">
        {currentSlide.kind === "story" && (
          <div className="rounded-2xl border border-border-strong bg-surface p-8 sm:p-10">
            <div className="text-xs font-bold uppercase tracking-wider text-muted mono">The Story</div>
            <p className="mt-4 text-xl font-medium leading-relaxed text-white sm:text-2xl">
              &ldquo;{mod.storyHook}&rdquo;
            </p>
            <div className="mt-6 border-t border-border pt-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted mono">
                <BookOpen size={14} /> Why This Matters
              </div>
              <p className="mt-2 text-base leading-relaxed text-muted">{mod.whyItExists}</p>
            </div>
          </div>
        )}

        {currentSlide.kind === "visual" && (
          <VisualConceptStage type={mod.visualType} slide={currentSlide.subSlide} />
        )}

        {currentSlide.kind === "practice" && (
          <div>
            {mod.linuxMission && <LinuxTerminalSim mission={mod.linuxMission} onSuccess={handleSuccess} />}

            {mod.quizChallenge && (
              <div className="rounded-2xl border border-border-strong bg-surface p-8">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted mono">
                  <HelpCircle size={14} /> Try It Yourself (Pick One)
                </div>
                <p className="mt-3 text-base text-muted">{mod.quizChallenge.scenario}</p>
                <h2 className="mt-2 text-xl font-bold text-white">{mod.quizChallenge.question}</h2>

                <div className="mt-5 grid grid-cols-1 gap-3">
                  {mod.quizChallenge.options.map((opt) => {
                    const isSelected = selectedOption === opt.id;
                    return (
                      <button
                        key={opt.id}
                        onClick={() => {
                          setSelectedOption(opt.id);
                          if (opt.isCorrect) handleSuccess();
                        }}
                        className={`w-full rounded-xl border p-4 text-left text-base font-medium transition-all ${
                          isSelected
                            ? opt.isCorrect
                              ? "border-emerald-500 bg-emerald-500/15 text-emerald-200"
                              : "border-red-500 bg-red-500/15 text-red-200"
                            : "border-border bg-background text-white hover:border-white/50"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                {chosenOption && (
                  <div
                    className={`mt-5 rounded-xl border p-4 text-sm font-semibold ${
                      chosenOption.isCorrect
                        ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-300"
                        : "border-red-500/50 bg-red-500/15 text-red-300"
                    }`}
                  >
                    {chosenOption.outcome}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {currentSlide.kind === "done" && (
          <div className="mx-auto flex w-full max-w-2xl flex-col items-center rounded-2xl border border-emerald-500/40 bg-surface p-10 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
              <CheckCircle2 size={36} />
            </div>
            <h2 className="mt-4 text-3xl font-black text-white">Lesson Complete!</h2>
            <p className="mt-2 text-base text-muted">
              You finished <span className="font-bold text-white">{mod.title}</span> and earned{" "}
              <span className="font-bold text-emerald-400">+{mod.xpReward} XP</span>.
            </p>

            <div className="mt-6 w-full space-y-2 text-left">
              {mod.keyTakeaways.map((t) => (
                <div key={t} className="flex items-start gap-2.5 rounded-xl border border-border bg-background p-3 text-xs text-muted">
                  <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald-400" />
                  <span>{t}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/learn"
                className="rounded-xl border border-border-strong bg-background px-5 py-3 text-sm font-bold text-white hover:border-white/50"
              >
                All Lessons
              </Link>
              {nextMod && (
                <button
                  onClick={() => router.push(`/learn/training/${nextMod.id}`)}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-black uppercase tracking-wider text-black hover:bg-zinc-200"
                >
                  Next: {nextMod.title} <ArrowRight size={16} />
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Linear Navigation (hidden on final Done screen) */}
      {currentSlide.kind !== "done" && (
        <div className="flex items-center justify-between border-t border-border pt-4">
          {slideIdx > 0 ? (
            <button
              onClick={() => setSlideIdx((s) => s - 1)}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-bold text-white hover:border-white/40"
            >
              <ArrowLeft size={16} /> Previous
            </button>
          ) : (
            <div />
          )}

          <button
            onClick={() => setSlideIdx((s) => Math.min(totalSlides - 1, s + 1))}
            className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 text-sm font-black uppercase tracking-wider text-black transition-colors hover:bg-zinc-200"
          >
            {slideIdx === totalSlides - 2 ? "Finish Lesson" : "Next"} <ArrowRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
