"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="flex flex-1 items-center justify-center bg-background px-6 py-20 lg:py-28">
      <div className="mx-auto max-w-3xl text-center">
        {/* Clear: Who it's for */}
        <p className="text-xs font-bold uppercase tracking-widest text-muted mono">
          Built for complete beginners &amp; ADHD minds
        </p>

        {/* Clear: The Aim */}
        <h1 className="mt-5 text-4xl font-black leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
          Go from knowing nothing to a{" "}
          <span className="text-zinc-400">hireable DevOps &amp; Cloud Engineer.</span>
        </h1>

        {/* One calm, plain-English sentence */}
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          One visual step at a time. Start from how wires and the Internet work, practice in a real Linux terminal,
          and build Cloud systems—without any clutter.
        </p>

        {/* ONE unmistakable primary action */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/learn/training/phase1a-signals-history"
            className="inline-flex items-center gap-2.5 rounded-xl bg-white px-8 py-4 text-sm font-black uppercase tracking-wider text-black transition-transform hover:scale-[1.02] hover:bg-zinc-200"
          >
            Start Lesson 1 <ArrowRight size={17} />
          </Link>
          <Link
            href="/learn"
            className="px-4 py-2 text-sm font-semibold text-muted transition-colors hover:text-white"
          >
            See all lessons →
          </Link>
        </div>
      </div>
    </section>
  );
}
