"use client";

import { useState } from "react";
import { useParams, useRouter, notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, HelpCircle, Play, ShieldAlert, Sparkles } from "lucide-react";
import { TRAINING_MODULES } from "@/data/training/phases";
import { VisualConceptStage } from "@/components/training/VisualConceptStage";
import { LinuxTerminalSim } from "@/components/training/LinuxTerminalSim";
import { useProgressStore } from "@/store/progress-store";

type StepIndex = 0 | 1 | 2 | 3;

const STEP_LABELS = ["1. The Story", "2. See & Play", "3. Try It Yourself", "4. Done!"];

export default function TrainingModulePage() {
  const params = useParams<{ moduleId: string }>();
  const router = useRouter();
  const modIdx = TRAINING_MODULES.findIndex((m) => m.id === params.moduleId);
  if (modIdx === -1) notFound();

  const mod = TRAINING_MODULES[modIdx];
  const nextMod = modIdx + 1 < TRAINING_MODULES.length ? TRAINING_MODULES[modIdx + 1] : null;
  const completeLesson = useProgressStore((s) => s.completeLesson);

  const [step, setStep] = useState<StepIndex>(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  const handleSuccess = () => {
    if (!completed) {
      completeLesson(mod.id, 100, mod.xpReward);
      setCompleted(true);
    }
  };

  const chosenOption = mod.quizChallenge?.options.find((o) => o.id === selectedOption);

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between gap-6 px-6 py-6 lg:px-10">
      {/* Top Bar: Back + Simple Progress Steps */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <Link
            href="/learn"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-surface px-4 py-2 text-sm font-bold text-white hover:border-amber-400/60"
          >
            <ArrowLeft size={16} /> All Lessons
          </Link>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-amber-400 mono">{mod.phaseTitle}</div>
            <h1 className="text-xl font-black text-white sm:text-2xl">{mod.title}</h1>
          </div>
        </div>

        {/* Simple 4-Step Progress Bar */}
        <div className="flex flex-wrap items-center gap-2">
          {STEP_LABELS.map((label, idx) => {
            const isCurrent = step === idx;
            const isPast = step > idx;
            return (
              <button
                key={label}
                onClick={() => setStep(idx as StepIndex)}
                className={`rounded-xl px-3.5 py-2 text-xs font-extrabold transition-all mono ${
                  isCurrent
                    ? "border-2 border-amber-400 bg-amber-400/20 text-amber-300 shadow-[0_0_15px_rgba(251,191,36,0.2)]"
                    : isPast
                      ? "border border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                      : "border border-white/10 bg-surface text-slate-400 hover:text-white"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* STEP 0: STORY & WHY (Big, simple, zero clutter) */}
      {step === 0 && (
        <div className="grid flex-1 grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-2xl border border-amber-400/30 bg-gradient-to-br from-[#191026] to-[#110a1c] p-8 lg:col-span-7">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-400/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-300 mono">
                <ShieldAlert size={14} /> First, The Story
              </div>
              <p className="mt-5 text-xl font-medium leading-relaxed text-white sm:text-2xl">
                &ldquo;{mod.storyHook}&rdquo;
              </p>
            </div>

            <div className="mt-8 rounded-2xl border border-white/10 bg-black/40 p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 mono">
                <BookOpen size={15} /> Why Does This Matter?
              </div>
              <p className="mt-2 text-base leading-relaxed text-slate-200">{mod.whyItExists}</p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-emerald-500/30 bg-surface p-8 lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300 mono">
                <Sparkles size={14} /> What You Will Learn
              </div>
              <p className="mt-4 text-base leading-relaxed text-slate-300">{mod.roleConnection}</p>

              <div className="mt-6 space-y-3">
                {mod.keyTakeaways.map((t) => (
                  <div key={t} className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-black/30 p-3 text-sm text-white">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-400" />
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setStep(1)}
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 to-pink-500 py-4 text-base font-black uppercase tracking-wider text-black shadow-lg transition-transform hover:scale-[1.02]"
            >
              <Play size={18} /> Let&apos;s See It Visually <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* STEP 1: INTERACTIVE VISUAL LAB (Full Width!) */}
      {step === 1 && (
        <div className="flex-1 space-y-6">
          <VisualConceptStage type={mod.visualType} />
          <div className="flex items-center justify-between pt-2">
            <button
              onClick={() => setStep(0)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-surface px-5 py-3 text-sm font-bold text-white hover:bg-surface-2"
            >
              <ArrowLeft size={16} /> Back to Story
            </button>
            <button
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-pink-500 px-7 py-3.5 text-sm font-black uppercase tracking-wider text-black shadow-lg hover:scale-[1.02] transition-transform"
            >
              Next: Try It Yourself <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: HANDS-ON SIMULATOR OR CHALLENGE (Full Width!) */}
      {step === 2 && (
        <div className="flex-1 space-y-6">
          {mod.linuxMission && (
            <LinuxTerminalSim
              mission={mod.linuxMission}
              onSuccess={() => {
                handleSuccess();
              }}
            />
          )}

          {mod.quizChallenge && (
            <div className="rounded-2xl border border-pink-500/30 bg-surface p-7">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-pink-400 mono">
                <HelpCircle size={15} /> Test Your Understanding (Pick One)
              </div>
              <p className="mt-2 text-base text-slate-300">{mod.quizChallenge.scenario}</p>
              <h2 className="mt-3 text-xl font-bold text-white">{mod.quizChallenge.question}</h2>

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
                      className={`w-full rounded-2xl border p-4 text-left text-base font-medium transition-all ${
                        isSelected
                          ? opt.isCorrect
                            ? "border-emerald-400 bg-emerald-950/35 text-emerald-200"
                            : "border-red-400 bg-red-950/35 text-red-200"
                          : "border-white/15 bg-black/30 text-white hover:border-amber-400/60"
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
                      ? "border-emerald-500/50 bg-emerald-950/30 text-emerald-300"
                      : "border-red-500/50 bg-red-950/30 text-red-300"
                  }`}
                >
                  {chosenOption.outcome}
                </div>
              )}
            </div>
          )}

          <div className="flex items-center justify-between pt-2">
            <button
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-surface px-5 py-3 text-sm font-bold text-white hover:bg-surface-2"
            >
              <ArrowLeft size={16} /> Back to Visual
            </button>
            <button
              onClick={() => setStep(3)}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-7 py-3.5 text-sm font-black uppercase tracking-wider text-black shadow-lg hover:bg-emerald-400"
            >
              Finish Lesson <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: CELEBRATION & NEXT LESSON */}
      {step === 3 && (
        <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center rounded-2xl border-2 border-emerald-400/50 bg-surface p-10 text-center shadow-2xl">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
            <CheckCircle2 size={36} />
          </div>
          <h2 className="mt-4 text-3xl font-black text-white">Lesson Complete!</h2>
          <p className="mt-2 text-base text-slate-300">
            You finished <span className="font-bold text-emerald-400">{mod.title}</span> and earned{" "}
            <span className="font-bold text-amber-400">+{mod.xpReward} XP</span>.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/learn"
              className="rounded-xl border border-white/15 bg-surface-2 px-5 py-3 text-sm font-bold text-white hover:bg-black/40"
            >
              Back to All Lessons
            </Link>
            {nextMod && (
              <button
                onClick={() => router.push(`/learn/training/${nextMod.id}`)}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-pink-500 px-7 py-3.5 text-sm font-black uppercase tracking-wider text-black shadow-lg hover:scale-[1.02] transition-transform"
              >
                Next: {nextMod.title} <ArrowRight size={16} />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
