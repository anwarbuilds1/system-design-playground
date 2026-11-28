"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Globe, Server, Smartphone, Sparkles, Waves, Zap } from "lucide-react";

const SIGNAL_STEPS = [
  {
    icon: Smartphone,
    title: "1. You Tap a Button",
    detail: "Your phone turns your tap into binary 0s & 1s.",
    color: "text-sky-400",
    border: "border-sky-500/30",
  },
  {
    icon: Zap,
    title: "2. Electricity & Light",
    detail: "Bits travel as radio waves, copper voltage, and fiber laser pulses.",
    color: "text-amber-400",
    border: "border-amber-500/30",
  },
  {
    icon: Waves,
    title: "3. Across Ocean Cables",
    detail: "ISPs route your packets through undersea fiber cables.",
    color: "text-cyan-400",
    border: "border-cyan-500/30",
  },
  {
    icon: Server,
    title: "4. Linux & The Cloud",
    detail: "A Linux server running Docker & Kubernetes sends back the page!",
    color: "text-emerald-400",
    border: "border-emerald-500/30",
  },
];

export function HeroSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="relative overflow-hidden border-b border-border bg-background py-14 lg:py-20">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[600px] -translate-x-1/2 rounded-full bg-emerald-500/8 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Clear, Welcoming Message for Complete Beginners */}
          <div className="lg:col-span-6">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-bold text-emerald-300 mono">
              <Sparkles size={13} /> Zero Experience Needed • Visual &amp; Step-by-Step
            </div>

            <h1 className="text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Learn DevOps &amp; Cloud <br />
              <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-sky-400 bg-clip-text text-transparent">
                From Absolute Zero.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Never touched a server? No problem. We start from{" "}
              <span className="font-semibold text-white">how electricity &amp; ocean cables carry your clicks</span>,
              teach every layer visually, and guide you step-by-step into{" "}
              <span className="font-semibold text-emerald-400">Linux, Docker, Cloud &amp; Platform Engineering</span>.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/learn/training/phase1a-signals-history"
                className="inline-flex items-center gap-2.5 rounded-2xl bg-emerald-500 px-7 py-4 text-sm font-black uppercase tracking-wider text-black shadow-[0_0_30px_rgba(52,211,153,0.3)] transition-transform hover:scale-[1.02] hover:bg-emerald-400"
              >
                Start Lesson 1 (The Beginning) <ArrowRight size={17} />
              </Link>
              <Link
                href="/learn"
                className="inline-flex items-center gap-2 rounded-2xl border border-border-strong bg-surface px-6 py-4 text-sm font-bold text-white transition-colors hover:border-emerald-400/50"
              >
                <BookOpen size={17} className="text-emerald-400" /> See All Phases
              </Link>
            </div>
          </div>

          {/* Right: Interactive Visual "How the Internet Works" Preview */}
          <div className="rounded-3xl border border-border-strong bg-surface p-6 shadow-2xl lg:col-span-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400 mono">
                <Globe size={14} /> Click Each Step to See What Happens Behind the Screen
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SIGNAL_STEPS.map((step, idx) => {
                const Icon = step.icon;
                const isActive = activeStep === idx;
                return (
                  <button
                    key={step.title}
                    onClick={() => setActiveStep(idx)}
                    className={`flex flex-col items-start rounded-2xl border p-4 text-left transition-all ${
                      isActive
                        ? `${step.border} bg-white/[0.06] shadow-lg scale-[1.01]`
                        : "border-border bg-black/30 hover:border-white/20"
                    }`}
                  >
                    <Icon size={22} className={step.color} />
                    <div className="mt-2.5 text-sm font-bold text-white">{step.title}</div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">{step.detail}</p>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-xl border border-emerald-500/20 bg-emerald-950/20 p-3.5 text-xs text-emerald-200">
              <span className="font-bold text-emerald-400">Step {activeStep + 1} Insight:</span>{" "}
              {SIGNAL_STEPS[activeStep].detail} Everything in DevOps &amp; Cloud builds right on top of this!
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
