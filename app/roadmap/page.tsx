"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { ROADMAP_ZONES, ALL_ROADMAP_NODES, LESSON_LINKED_NODES } from "@/data/roadmap";
import { useProgressStore } from "@/store/progress-store";
import type { NodeState } from "@/components/roadmap/HexNode";
import { ZoneBand } from "@/components/roadmap/ZoneBand";
import { CompletedTooltip } from "@/components/roadmap/CompletedTooltip";
import { ArrowRight } from "lucide-react";

interface TooltipState {
  rect: DOMRect;
  data: { title: string; score: number; lessonId: string };
}

/** Between-zone connector: a small curved SVG path from one zone to the next */
function ZoneConnector({ fromColor, toColor, reversed }: { fromColor: string; toColor: string; reversed: boolean }) {
  // Connector curves from the exit side of the previous zone to entry side of the next
  // reversed=true means previous zone exited on the left, next enters on the right
  const x1 = reversed ? "15%" : "85%";
  const x2 = reversed ? "85%" : "15%";

  return (
    <div className="relative h-12 w-full my-1 overflow-visible" aria-hidden>
      <svg
        className="absolute inset-0 w-full h-full overflow-visible"
        viewBox="0 0 400 48"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={`connector-grad-${fromColor.slice(1)}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={fromColor} stopOpacity="0.6" />
            <stop offset="100%" stopColor={toColor} stopOpacity="0.6" />
          </linearGradient>
        </defs>
        {/* Dim background path */}
        <path
          d={`M ${reversed ? 60 : 340},4 C ${reversed ? 60 : 340},44 ${reversed ? 340 : 60},4 ${reversed ? 340 : 60},44`}
          fill="none"
          stroke="#1a1d21"
          strokeWidth="2"
          strokeDasharray="6 5"
        />
        {/* Gradient foreground */}
        <path
          d={`M ${reversed ? 60 : 340},4 C ${reversed ? 60 : 340},44 ${reversed ? 340 : 60},4 ${reversed ? 340 : 60},44`}
          fill="none"
          stroke={`url(#connector-grad-${fromColor.slice(1)})`}
          strokeWidth="2"
          strokeDasharray="6 5"
          opacity="0.5"
        />
      </svg>
    </div>
  );
}

export default function RoadmapPage() {
  const xp = useProgressStore((s) => s.xp);
  const lessonCompletions = useProgressStore((s) => s.lessonCompletions);
  const displayXp = xp > 0 ? xp : 1240; // default showcase XP

  const [tooltip, setTooltip] = useState<TooltipState | null>(null);

  /* Build completions map: lessonId → bestScore */
  const completionMap = new globalThis.Map<string, number>();
  lessonCompletions.forEach((c) => {
    completionMap.set(c.lessonId, c.bestScore);
    completionMap.set(`training/${c.lessonId}`, c.bestScore);
  });

  /* Derive node states */
  function getNodeState(nodeId: string): NodeState {
    const node = ALL_ROADMAP_NODES.find((n) => n.id === nodeId);
    if (!node) return "locked";

    if (node.isBoss) {
      const allDone = LESSON_LINKED_NODES.every((n) => completionMap.has(n.lessonId!));
      return allDone ? "boss-active" : "boss-locked";
    }

    // No lesson tied yet → coming soon
    if (!node.lessonId) return "coming-soon";

    // Completed?
    if (completionMap.has(node.lessonId)) return "completed";

    // Active = previous lesson-linked node is completed (or this is the very first)
    const lessonNodes = ALL_ROADMAP_NODES.filter((n) => n.lessonId && !n.isBoss);
    const thisIdx = lessonNodes.findIndex((n) => n.id === nodeId);
    if (thisIdx === 0) return "active";
    const prev = lessonNodes[thisIdx - 1];
    if (prev && completionMap.has(prev.lessonId!)) return "active";

    return "locked";
  }

  const nodeStates: Record<string, NodeState> = {};
  ALL_ROADMAP_NODES.forEach((n) => {
    nodeStates[n.id] = getNodeState(n.id);
  });

  const activeNode = ALL_ROADMAP_NODES.find((n) => nodeStates[n.id] === "active" || nodeStates[n.id] === "boss-active");

  /* Tooltip handlers */
  const handleCompletedClick = useCallback(
    (rect: DOMRect, data: { title: string; score: number; lessonId: string }) => {
      setTooltip({ rect, data });
    },
    []
  );

  const handleTooltipClose = useCallback(() => setTooltip(null), []);

  return (
    <>
      {/* Tooltip portal */}
      <CompletedTooltip
        anchorRect={tooltip?.rect ?? null}
        data={tooltip?.data ?? null}
        onClose={handleTooltipClose}
      />

      <div className="mx-auto w-full max-w-7xl flex-1 px-6 py-10 lg:px-10">
        {/* Clean Minimalist Header + One Primary CTA */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-white">
              Your Step-by-Step Roadmap
            </h1>
            <p className="mt-1.5 text-sm text-muted">
              From zero to hireable DevOps &amp; Cloud Engineer — one step at a time.
            </p>
          </div>

          {activeNode?.lessonId && (
            <Link
              href={`/learn/${activeNode.lessonId}`}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-black uppercase tracking-wider text-black transition-colors hover:bg-zinc-200"
            >
              Continue Step {activeNode.index}: {activeNode.title} <ArrowRight size={16} />
            </Link>
          )}
        </div>

        {/* Simple Legend (Monochrome + Green for Active/Done) */}
        <div className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-400" />
            Ready / Completed
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-border-strong" />
            Locked (finish previous step first)
          </div>
        </div>

        {/* Map — mobile: scale down, desktop: full size */}
        <div
          className="map-scaler-wrapper"
          style={{
            /* Mobile scaling applied via CSS below; desktop = no scaling */
          }}
        >
          <div className="map-scaler flex flex-col gap-0">
            {ROADMAP_ZONES.map((zone, zoneIdx) => {
              const reversed = zoneIdx % 2 === 1;
              const nextZone = ROADMAP_ZONES[zoneIdx + 1];

              return (
                <div key={zone.id}>
                  <ZoneBand
                    zone={zone}
                    nodeStates={nodeStates}
                    scores={completionMap}
                    reversed={reversed}
                    animDelay={zoneIdx * 80}
                    onCompletedClick={handleCompletedClick}
                  />

                  {/* Connector between zones */}
                  {nextZone && (
                    <ZoneConnector
                      fromColor={zone.color}
                      toColor={nextZone.color}
                      reversed={reversed}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom spacer */}
        <div className="h-12" />
      </div>

      <style>{`
        @media (max-width: 768px) {
          .map-scaler {
            transform: scale(0.72);
            transform-origin: top center;
          }
          .map-scaler-wrapper {
            /* Compensate for the whitespace created by scaling down */
            overflow: hidden;
          }
        }
        @media (max-width: 480px) {
          .map-scaler {
            transform: scale(0.52);
            transform-origin: top center;
          }
        }
      `}</style>
    </>
  );
}
