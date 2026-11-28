"use client";

import { useState } from "react";
import { Cable, Cpu, History, Radio, Sparkles, Zap } from "lucide-react";

const HISTORY_ERAS = [
  {
    year: "1844",
    title: "Electrical Telegraph (Morse Code)",
    why: "First time human messages traveled faster than a horse—using simple electrical ON/OFF pulses over a copper wire.",
    limitation: "Only dots and dashes; one operator at a time.",
  },
  {
    year: "1876",
    title: "Telephone (Analog Waves)",
    why: "Converted human voice vibrations into continuous analog electrical waves.",
    limitation: "Noise & static degraded long-distance signals; dedicated circuit per call.",
  },
  {
    year: "1969",
    title: "ARPANET (Packet Switching)",
    why: "Instead of reserving one whole wire for one call, engineers chopped data into small packets sharing the same wires—the birth of the Internet!",
    limitation: "Text-only, university & military labs.",
  },
  {
    year: "1990s–Now",
    title: "Fiber-Optic & Wireless Internet",
    why: "Glass fibers carry trillions of laser light pulses per second across oceans, while Wi-Fi/5G carry bits through the air.",
    limitation: "Requires layered protocols (OSI & TCP/IP) so billions of devices don't collide.",
  },
];

export function Phase1ASignalsLab() {
  const [eraIdx, setEraIdx] = useState(0);
  const [textInput, setTextInput] = useState("HI");
  const [medium, setMedium] = useState<"copper" | "fiber" | "wifi">("copper");
  const [mediaTab, setMediaTab] = useState<"text" | "pixel">("text");
  const [rgb, setRgb] = useState({ r: 52, g: 211, b: 153 });

  const safeText = (textInput || "A").slice(0, 4);
  const binaryBits = safeText
    .split("")
    .map((ch) => ch.charCodeAt(0).toString(2).padStart(8, "0"))
    .join("");

  const displayBits = binaryBits.slice(0, 16).split("");

  const rBin = rgb.r.toString(2).padStart(8, "0");
  const gBin = rgb.g.toString(2).padStart(8, "0");
  const bBin = rgb.b.toString(2).padStart(8, "0");

  return (
    <div className="space-y-6">
      {/* 1. History Timeline */}
      <div className="rounded-2xl border border-pink-500/25 bg-surface p-6">
        <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400 mono">
          <History size={15} /> Where It All Started: From Copper Sparks to Global Fiber
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {HISTORY_ERAS.map((era, idx) => (
            <button
              key={era.year}
              onClick={() => setEraIdx(idx)}
              className={`rounded-xl border p-3 text-left transition-all ${
                eraIdx === idx
                  ? "border-amber-400 bg-amber-500/15 text-white"
                  : "border-border bg-black/30 text-muted hover:border-pink-500/40"
              }`}
            >
              <div className="text-xs font-black text-amber-300 mono">{era.year}</div>
              <div className="mt-0.5 text-xs font-bold leading-snug">{era.title}</div>
            </button>
          ))}
        </div>
        <div className="mt-4 rounded-xl border border-white/10 bg-black/40 p-4">
          <div className="text-xs font-bold text-emerald-400">Why this breakthrough mattered:</div>
          <p className="mt-1 text-sm text-slate-200">{HISTORY_ERAS[eraIdx].why}</p>
          <div className="mt-2 text-xs text-rose-300">
            <span className="font-bold">Bottleneck:</span> {HISTORY_ERAS[eraIdx].limitation}
          </div>
        </div>
      </div>

      {/* 2. Interactive Signal Transformer (Electricity / Light / Radio) */}
      <div className="rounded-2xl border border-cyan-500/25 bg-surface p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 mono">
              <Zap size={15} /> Signal Physics Lab: Watch Your Data Become 0s &amp; 1s
            </div>
            <p className="mt-1 text-xs text-muted">
              Type up to 4 characters and switch the physical medium to see how bits travel through wires, glass, or air.
            </p>
          </div>
          <input
            type="text"
            maxLength={4}
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            placeholder="HI"
            className="w-28 rounded-xl border border-cyan-400/50 bg-black/60 px-3 py-1.5 text-center text-sm font-bold text-white uppercase outline-none mono"
          />
        </div>

        {/* Medium Selector */}
        <div className="mb-4 flex flex-wrap gap-2">
          {[
            { id: "copper" as const, label: "Copper Wire (Electrical Voltage)", icon: Cable },
            { id: "fiber" as const, label: "Fiber Optic (Laser Light Pulses)", icon: Sparkles },
            { id: "wifi" as const, label: "Wi-Fi / 5G (Radio Waves)", icon: Radio },
          ].map((m) => {
            const Icon = m.icon;
            return (
              <button
                key={m.id}
                onClick={() => setMedium(m.id)}
                className={`flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition-all ${
                  medium === m.id
                    ? "border-cyan-400 bg-cyan-500/20 text-white"
                    : "border-border bg-black/30 text-muted hover:text-white"
                }`}
              >
                <Icon size={14} className={medium === m.id ? "text-cyan-300" : ""} /> {m.label}
              </button>
            );
          })}
        </div>

        {/* Waveform / Pulse Visualizer */}
        <div className="rounded-xl border border-white/10 bg-[#070a10] p-4">
          <div className="mb-2 flex items-center justify-between text-[11px] text-muted mono">
            <span>
              Transmitting &ldquo;{safeText}&rdquo; → {binaryBits.match(/.{1,8}/g)?.join(" ")}
            </span>
            <span className="text-cyan-300">
              {medium === "copper"
                ? "+5V = 1 | 0V = 0"
                : medium === "fiber"
                  ? "Laser ON = 1 | OFF = 0"
                  : "High Freq = 1 | Low = 0"}
            </span>
          </div>

          <div className="grid grid-cols-16 gap-1 pt-2">
            {displayBits.map((bit, i) => {
              const isOne = bit === "1";
              return (
                <div key={i} className="flex flex-col items-center gap-1.5">
                  <div
                    className={`flex h-12 w-full items-end justify-center rounded-md border transition-all ${
                      medium === "copper"
                        ? isOne
                          ? "border-amber-400 bg-amber-400/30"
                          : "border-white/10 bg-white/[0.02]"
                        : medium === "fiber"
                          ? isOne
                            ? "border-cyan-400 bg-cyan-400/50 shadow-[0_0_12px_rgba(34,211,238,0.5)]"
                            : "border-white/10 bg-black"
                          : isOne
                            ? "border-pink-400 bg-pink-500/40"
                            : "border-purple-500/20 bg-purple-950/30"
                    }`}
                  >
                    <div
                      className={`w-full rounded-b-sm transition-all ${
                        isOne ? "h-9 bg-current opacity-60" : "h-2 bg-white/10"
                      }`}
                    />
                  </div>
                  <span className={`text-[11px] font-bold mono ${isOne ? "text-white" : "text-muted-2"}`}>
                    {bit}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. How Bits Become Text & Pixels We See */}
      <div className="rounded-2xl border border-emerald-500/25 bg-surface p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400 mono">
            <Cpu size={15} /> How Raw 0s &amp; 1s Become What You See on Screen
          </div>
          <div className="flex rounded-xl border border-border bg-black/40 p-1 text-xs mono">
            <button
              onClick={() => setMediaTab("text")}
              className={`rounded-lg px-3 py-1 font-bold ${
                mediaTab === "text" ? "bg-emerald-500/25 text-emerald-300" : "text-muted"
              }`}
            >
              ASCII / UTF-8 Text
            </button>
            <button
              onClick={() => setMediaTab("pixel")}
              className={`rounded-lg px-3 py-1 font-bold ${
                mediaTab === "pixel" ? "bg-emerald-500/25 text-emerald-300" : "text-muted"
              }`}
            >
              24-Bit RGB Pixel
            </button>
          </div>
        </div>

        {mediaTab === "text" ? (
          <div className="flex flex-wrap gap-3">
            {safeText.split("").map((ch, idx) => (
              <div key={idx} className="rounded-xl border border-white/10 bg-black/40 p-3 text-center">
                <div className="text-2xl font-black text-white">{ch}</div>
                <div className="mt-1 text-[11px] text-amber-300 mono">ASCII #{ch.charCodeAt(0)}</div>
                <div className="mt-0.5 text-xs font-bold text-emerald-400 mono">
                  {ch.charCodeAt(0).toString(2).padStart(8, "0")}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 items-center gap-5 md:grid-cols-2">
            <div className="space-y-3">
              {(["r", "g", "b"] as const).map((channel) => (
                <div key={channel} className="flex items-center gap-3 text-xs mono">
                  <span className="w-12 font-bold uppercase text-white">{channel}: {rgb[channel]}</span>
                  <input
                    type="range"
                    min={0}
                    max={255}
                    value={rgb[channel]}
                    onChange={(e) => setRgb((prev) => ({ ...prev, [channel]: Number(e.target.value) }))}
                    className="w-full accent-emerald-400"
                  />
                </div>
              ))}
              <div className="rounded-lg bg-black/50 p-2.5 text-[11px] text-emerald-300 mono">
                24-bit Pixel = {rBin} {gBin} {bBin}
              </div>
            </div>
            <div className="flex flex-col items-center justify-center rounded-xl border border-white/10 bg-black/40 p-5">
              <div
                className="h-20 w-20 rounded-2xl border-2 border-white/20 shadow-lg"
                style={{ backgroundColor: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` }}
              />
              <span className="mt-2 text-xs text-muted mono">
                rgb({rgb.r}, {rgb.g}, {rgb.b}) — Millions of these pixels = Images &amp; Video!
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
