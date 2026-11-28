"use client";

import { useState } from "react";
import { ArrowRight, Box, Cpu, GitBranch, Globe, Layers, Lock, Server, ShieldAlert, Zap } from "lucide-react";
import type { VisualDiagramType } from "@/data/training/phases";
import { Phase1ASignalsLab } from "./networking/Phase1ASignalsLab";
import { Phase1BGlobalInternetLab } from "./networking/Phase1BGlobalInternetLab";
import { Phase1COsiEncapsulator } from "./networking/Phase1COsiEncapsulator";
import { Phase1DTransportTlsLab } from "./networking/Phase1DTransportTlsLab";

export function VisualConceptStage({ type, slide = 0 }: { type: VisualDiagramType; slide?: number }) {
  const [devopsMode, setDevopsMode] = useState<"old" | "devops">("old");
  const [bindMode, setBindMode] = useState<"localhost" | "all">("localhost");

  if (type === "signals_physics") return <Phase1ASignalsLab slide={(slide as 0 | 1 | 2)} />;
  if (type === "global_internet") return <Phase1BGlobalInternetLab slide={(slide as 0 | 1)} />;
  if (type === "osi_encapsulator") return <Phase1COsiEncapsulator />;
  if (type === "transport_tls") return <Phase1DTransportTlsLab slide={(slide as 0 | 1 | 2)} />;

  if (type === "wall_of_confusion") {
    return (
      <div className="rounded-2xl border border-pink-500/25 bg-surface p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs font-bold uppercase tracking-wider text-pink-400 mono">
            Interactive Visual: Why DevOps Came Into Picture
          </div>
          <div className="flex rounded-xl border border-border bg-black/40 p-1 text-xs mono">
            <button
              onClick={() => setDevopsMode("old")}
              className={`rounded-lg px-3 py-1 font-bold transition-colors ${
                devopsMode === "old" ? "bg-red-500/25 text-red-300" : "text-muted hover:text-white"
              }`}
            >
              2010: The Wall of Confusion
            </button>
            <button
              onClick={() => setDevopsMode("devops")}
              className={`rounded-lg px-3 py-1 font-bold transition-colors ${
                devopsMode === "devops" ? "bg-emerald-500/25 text-emerald-300" : "text-muted hover:text-white"
              }`}
            >
              Modern: DevOps &amp; Cloud Loop
            </button>
          </div>
        </div>

        {devopsMode === "old" ? (
          <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-sky-500/30 bg-sky-950/20 p-4 text-center">
              <div className="text-sm font-bold text-sky-300">Developers</div>
              <p className="mt-1 text-xs text-muted">Goal: Ship features FAST! Throw zip files over the wall.</p>
            </div>
            <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-red-500/60 bg-red-950/20 p-4 text-center">
              <ShieldAlert size={24} className="text-red-400" />
              <div className="mt-1 text-xs font-black uppercase text-red-300 mono">THE WALL OF CONFUSION</div>
              <p className="mt-1 text-[11px] text-red-200/80">Manual SSH, blame games, Friday 5 PM outages</p>
            </div>
            <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-4 text-center">
              <div className="text-sm font-bold text-amber-300">Operations (Sysadmins)</div>
              <p className="mt-1 text-xs text-muted">Goal: Keep servers STABLE! Reject changes.</p>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-950/15 p-5">
            {["Plan & Code (Git)", "Automated CI Test", "Docker Image", "Cloud / K8s Deploy", "Monitor & Feedback"].map(
              (step, idx) => (
                <div key={step} className="flex items-center gap-3">
                  <div className="rounded-xl border border-emerald-400/40 bg-black/50 px-3.5 py-2 text-xs font-bold text-emerald-300 mono">
                    {idx + 1}. {step}
                  </div>
                  {idx < 4 && <ArrowRight size={14} className="text-emerald-400" />}
                </div>
              ),
            )}
          </div>
        )}
      </div>
    );
  }

  if (type === "network_packet") {
    return (
      <div className="rounded-2xl border border-cyan-500/25 bg-surface p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs font-bold uppercase tracking-wider text-cyan-400 mono">
            Interactive Visual: Packet Journey &amp; Port Binding
          </div>
          <div className="flex rounded-xl border border-border bg-black/40 p-1 text-xs mono">
            <button
              onClick={() => setBindMode("localhost")}
              className={`rounded-lg px-3 py-1 font-bold transition-colors ${
                bindMode === "localhost" ? "bg-red-500/25 text-red-300" : "text-muted hover:text-white"
              }`}
            >
              Broken: 127.0.0.1:8080
            </button>
            <button
              onClick={() => setBindMode("all")}
              className={`rounded-lg px-3 py-1 font-bold transition-colors ${
                bindMode === "all" ? "bg-emerald-500/25 text-emerald-300" : "text-muted hover:text-white"
              }`}
            >
              Fixed: 0.0.0.0:8080
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/40 p-4">
          <div className="flex flex-col items-center gap-1 text-center">
            <Globe size={22} className="text-sky-400" />
            <span className="text-xs font-bold text-white">Browser</span>
            <span className="text-[10px] text-muted mono">DNS → 54.21.8.9</span>
          </div>
          <ArrowRight size={16} className="text-emerald-400" />
          <div className="flex flex-col items-center gap-1 text-center">
            <Lock size={22} className="text-amber-400" />
            <span className="text-xs font-bold text-white">Load Balancer</span>
            <span className="text-[10px] text-muted mono">HTTPS :443 → :8080</span>
          </div>
          <ArrowRight size={16} className={bindMode === "all" ? "text-emerald-400" : "text-red-500"} />
          <div
            className={`flex flex-col items-center gap-1 rounded-xl border p-3 text-center ${
              bindMode === "all" ? "border-emerald-500/50 bg-emerald-950/20" : "border-red-500/60 bg-red-950/30"
            }`}
          >
            <Server size={22} className={bindMode === "all" ? "text-emerald-400" : "text-red-400"} />
            <span className="text-xs font-bold text-white">App Process</span>
            <span className="text-[10px] mono">
              {bindMode === "all" ? "✓ Listening 0.0.0.0:8080" : "✕ 127.0.0.1 (Refused!)"}
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (type === "git_ci_flow") {
    return (
      <div className="rounded-2xl border border-amber-500/25 bg-surface p-6">
        <div className="mb-3 text-xs font-bold uppercase tracking-wider text-amber-400 mono">
          Visual Pipeline: Git Branching &amp; Automated CI Gate
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 rounded-xl border border-white/10 bg-black/40 p-5">
          {[
            { icon: GitBranch, label: "Feature Branch", color: "text-pink-400" },
            { icon: Zap, label: "Pull Request", color: "text-amber-400" },
            { icon: Cpu, label: "CI Runner (Lint + Test)", color: "text-cyan-400" },
            { icon: Layers, label: "Protected main", color: "text-emerald-400" },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex items-center gap-3">
                <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-surface-2 px-3.5 py-2">
                  <Icon size={15} className={item.color} />
                  <span className="text-xs font-bold text-white mono">{item.label}</span>
                </div>
                {i < 3 && <ArrowRight size={14} className="text-muted" />}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (type === "container_layers") {
    return (
      <div className="rounded-2xl border border-emerald-500/25 bg-surface p-6">
        <div className="mb-3 text-xs font-bold uppercase tracking-wider text-emerald-400 mono">
          Visual Comparison: Heavy VMs vs Lightweight Containers
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-red-500/30 bg-red-950/15 p-4">
            <div className="text-xs font-bold text-red-300 mono">Virtual Machine (Minutes to boot, GBs)</div>
            <div className="mt-2 space-y-1 text-center text-[11px] mono">
              <div className="rounded bg-white/10 py-1">App + Libs</div>
              <div className="rounded bg-red-500/20 py-1.5 text-red-200">Full Guest OS (2+ GB!)</div>
              <div className="rounded bg-white/10 py-1">Hypervisor + Host Kernel</div>
            </div>
          </div>
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/15 p-4">
            <div className="text-xs font-bold text-emerald-300 mono">Docker Container (Milliseconds, MBs)</div>
            <div className="mt-2 space-y-1 text-center text-[11px] mono">
              <div className="flex items-center justify-center gap-1 rounded bg-emerald-500/25 py-2 text-emerald-200">
                <Box size={13} /> App + Exact Dependencies
              </div>
              <div className="rounded bg-white/10 py-1">Shared Host Linux Kernel</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
