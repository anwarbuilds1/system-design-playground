import Link from "next/link";
import { ArrowRight, BookOpen, Cpu, Globe, Layers, Lock, Server, Terminal } from "lucide-react";
import { HeroSection } from "@/components/landing/HeroSection";

const JOURNEY = [
  {
    step: "01",
    title: "Physics & Signals (1844–Now)",
    detail: "How electricity, light, and radio waves carry 0s & 1s that turn into text, colors, and video.",
    icon: Globe,
    color: "text-amber-400",
  },
  {
    step: "02",
    title: "Ocean Cables & Internet",
    detail: "Who owns the Internet, undersea fiber cables, ISPs, and PAN → LAN → MAN → WAN.",
    icon: Layers,
    color: "text-cyan-400",
  },
  {
    step: "03",
    title: "OSI, TCP/UDP & Encryption",
    detail: "How the 7 layers wrap your data, what Ports do, and how HTTPS keeps passwords safe.",
    icon: Lock,
    color: "text-pink-400",
  },
  {
    step: "04",
    title: "Why DevOps & Cloud Exist",
    detail: "The 2010 Wall of Confusion between Dev & Ops—and how automation & Cloud fixed it.",
    icon: BookOpen,
    color: "text-sky-400",
  },
  {
    step: "05",
    title: "Linux & Shell Simulator",
    detail: "Practice real Linux commands in your browser to inspect logs and fix a crashed server.",
    icon: Terminal,
    color: "text-emerald-400",
  },
  {
    step: "06",
    title: "Git, Docker & Platform Eng.",
    detail: "Automate code tests (CI/CD), package apps in Docker, and scale on Kubernetes.",
    icon: Server,
    color: "text-purple-400",
  },
];

export default function LandingPage() {
  return (
    <div className="flex flex-1 flex-col bg-background">
      <HeroSection />

      {/* Chronological Learning Path */}
      <section className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 mono">
              Step-By-Step Chronological Path
            </span>
            <h2 className="mt-1.5 text-3xl font-black tracking-tight text-white sm:text-4xl">
              From Non-Tech Beginner to Platform Engineer
            </h2>
          </div>
          <Link
            href="/learn"
            className="inline-flex items-center gap-2 text-sm font-bold text-emerald-400 hover:underline"
          >
            Open Full Curriculum <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {JOURNEY.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.step}
                href="/learn"
                className="group flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 transition-all hover:-translate-y-1 hover:border-emerald-500/40"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-muted-2 mono">STEP {item.step}</span>
                    <Icon size={20} className={item.color} />
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.detail}</p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Simple Bottom CTA */}
        <div className="mt-14 flex flex-col items-center justify-between gap-6 rounded-3xl border border-emerald-500/30 bg-surface p-8 text-center md:flex-row md:text-left">
          <div>
            <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400 md:justify-start mono">
              <Cpu size={14} /> Ready to Begin?
            </div>
            <h3 className="mt-1 text-2xl font-black text-white">
              Start with Phase 1A: How Signals &amp; Bits Started in 1844
            </h3>
            <p className="mt-1 text-sm text-muted">
              No jargon, no spoilers—visual interactive labs at every step.
            </p>
          </div>
          <Link
            href="/learn/training/phase1a-signals-history"
            className="inline-flex shrink-0 items-center gap-2 rounded-2xl bg-emerald-500 px-7 py-4 text-sm font-black uppercase tracking-wider text-black hover:bg-emerald-400 transition-colors"
          >
            Start Phase 1A <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </div>
  );
}
