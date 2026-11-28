"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Boxes, Compass, Layers, Wrench } from "lucide-react";
import { clsx } from "clsx";
import { useProgressStore } from "@/store/progress-store";
import { getLevelInfo } from "@/lib/gamification";

const LINKS = [
  { href: "/learn", label: "Learn (Start Here)", icon: BookOpen },
  { href: "/roadmap", label: "Roadmap", icon: Compass },
  { href: "/playground", label: "Lab Sandbox", icon: Wrench },
  { href: "/challenges", label: "Scenarios", icon: Layers },
];

export function NavBar() {
  const pathname = usePathname();
  const xp = useProgressStore((s) => s.xp);
  const level = getLevelInfo(xp);
  const isCanvasRoute = pathname?.startsWith("/playground") || pathname?.includes("/learn/");

  return (
    <header
      className={clsx(
        "sticky top-0 z-40 flex h-16 shrink-0 items-center justify-between border-b border-border bg-background/90 px-6 backdrop-blur-md",
        isCanvasRoute && "px-4",
      )}
    >
      {/* Brand Logo */}
      <div className="flex items-center gap-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 transition-transform group-hover:scale-105">
            <Boxes size={21} strokeWidth={2} />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-400 mono">
              CloudForge
            </span>
            <span className="text-sm font-bold tracking-tight text-foreground">
              DevOps &amp; Cloud Academy
            </span>
          </div>
        </Link>

        {/* Simple Beginner-Friendly Nav */}
        <nav className="hidden items-center gap-2 md:flex">
          {LINKS.map((link) => {
            const Icon = link.icon;
            const active = pathname === link.href || pathname?.startsWith(link.href + "/");
            return (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  "flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors",
                  active
                    ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                    : "text-muted hover:bg-white/5 hover:text-foreground",
                )}
              >
                <Icon size={14} />
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Right: Simple Progress Pill */}
      <div className="flex items-center gap-3">
        <Link
          href="/profile"
          className="flex items-center gap-2.5 rounded-xl border border-border bg-surface px-3.5 py-1.5 text-xs mono text-muted hover:border-emerald-500/40"
        >
          <span className="font-bold text-foreground">{xp.toLocaleString()} XP</span>
          <span className="h-3 w-[1px] bg-border" />
          <span className="font-bold text-emerald-400">Level {level.level}</span>
        </Link>
      </div>
    </header>
  );
}
