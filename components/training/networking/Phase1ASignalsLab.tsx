"use client";

import { useState } from "react";
import { Cable, Cpu, PlayCircle, Radio, Sparkles, X, Zap } from "lucide-react";

const HISTORY_ERAS = [
  {
    year: "1844",
    title: "Telegraph",
    why: "Electrical ON/OFF pulses sent Morse code over a copper wire—faster than a horse.",
    pulses: ["•", "—", "•", "•"],
    mode: "spark" as const,
  },
  {
    year: "1876",
    title: "Telephone",
    why: "Voice vibrations turned into continuous analog waves on dedicated wires.",
    pulses: ["∿", "∿", "∿", "∿"],
    mode: "wave" as const,
  },
  {
    year: "1969",
    title: "ARPANET",
    why: "Chopped data into small packets so millions of users could share the same wires.",
    pulses: ["PKT 1", "PKT 2", "PKT 3"],
    mode: "packet" as const,
  },
  {
    year: "1990s–Now",
    title: "Fiber & Wi-Fi",
    why: "Laser light in glass fiber and radio waves carry trillions of 0s and 1s per second.",
    pulses: ["1", "0", "1", "1", "0", "0"],
    mode: "fiber" as const,
  },
];

export function Phase1ASignalsLab({ slide }: { slide: 0 | 1 | 2 }) {
  const [eraIdx, setEraIdx] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
  const [textInput, setTextInput] = useState("HI");
  const [medium, setMedium] = useState<"copper" | "fiber" | "wifi">("copper");
  const [mediaTab, setMediaTab] = useState<"text" | "pixel">("text");
  const [rgb, setRgb] = useState({ r: 255, g: 255, b: 255 });

  const safeText = (textInput || "A").slice(0, 4);
  const binaryBits = safeText
    .split("")
    .map((ch) => ch.charCodeAt(0).toString(2).padStart(8, "0"))
    .join("");
  const displayBits = binaryBits.slice(0, 16).split("");

  const rBin = rgb.r.toString(2).padStart(8, "0");
  const gBin = rgb.g.toString(2).padStart(8, "0");
  const bBin = rgb.b.toString(2).padStart(8, "0");

  if (slide === 0) {
    const era = HISTORY_ERAS[eraIdx];

    return (
      <div className="rounded-2xl border border-border-strong bg-surface p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs font-bold uppercase tracking-wider text-muted mono">
            1. Watch How Signals Evolved (Click Each Era)
          </div>
          <button
            onClick={() => setShowVideo((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-background px-3 py-1.5 text-xs font-bold text-white hover:border-white/50"
          >
            {showVideo ? <X size={14} /> : <PlayCircle size={14} />}
            {showVideo ? "Close Video" : "Watch 6-Min Video (Code.org)"}
          </button>
        </div>

        {/* Optional Distraction-Free Video Explainer */}
        {showVideo && (
          <div className="mt-4 overflow-hidden rounded-xl border border-border-strong bg-black">
            <div className="aspect-video w-full">
              <iframe
                className="h-full w-full"
                src="https://www.youtube-nocookie.com/embed/ZhEf7e4kopM"
                title="The Internet: Wires, Cables & Wifi (Code.org)"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        )}

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {HISTORY_ERAS.map((item, idx) => (
            <button
              key={item.year}
              onClick={() => setEraIdx(idx)}
              className={`rounded-xl border p-4 text-left transition-all ${
                eraIdx === idx
                  ? "border-white bg-white text-black"
                  : "border-border bg-background text-white hover:border-border-strong"
              }`}
            >
              <div className={`text-xs font-black mono ${eraIdx === idx ? "text-black" : "text-muted"}`}>
                {item.year}
              </div>
              <div className="mt-1 text-sm font-bold">{item.title}</div>
            </button>
          ))}
        </div>

        {/* Live Animated Wire Simulation */}
        <div className="mt-5 rounded-xl border border-border bg-background p-5">
          <p className="text-base leading-relaxed text-white">{era.why}</p>

          <div className="mt-5 flex items-center gap-4">
            <div className="shrink-0 rounded-lg border border-border-strong bg-surface px-3 py-2 text-xs font-bold text-white mono">
              SENDER
            </div>

            {/* Animated Wire Track */}
            <div className="relative h-10 flex-1 overflow-hidden rounded-lg border border-border bg-surface">
              <div className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-border-strong" />
              <div className="relative flex h-full items-center gap-6">
                {era.pulses.map((p, idx) => (
                  <span
                    key={`${era.year}-${idx}`}
                    style={{ animationDelay: `${idx * 0.45}s` }}
                    className="animate-signal-travel inline-flex items-center justify-center rounded border border-white/60 bg-white px-2 py-0.5 text-[11px] font-black text-black shadow-[0_0_12px_rgba(255,255,255,0.6)] mono"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>

            <div className="shrink-0 rounded-lg border border-border-strong bg-surface px-3 py-2 text-xs font-bold text-white mono">
              RECEIVER
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slide === 1) {
    return (
      <div className="rounded-2xl border border-border-strong bg-surface p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted mono">
              <Zap size={14} className="text-white" /> 2. Electricity, Light &amp; Radio
            </div>
            <p className="mt-1 text-sm text-muted">Type up to 4 letters to watch live 0s and 1s travel across the medium.</p>
          </div>
          <input
            type="text"
            maxLength={4}
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            placeholder="HI"
            className="w-28 rounded-xl border border-border-strong bg-background px-3 py-2 text-center text-base font-bold text-white uppercase outline-none focus:border-white mono"
          />
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {[
            { id: "copper" as const, label: "Copper (Voltage)", icon: Cable },
            { id: "fiber" as const, label: "Fiber (Laser Light)", icon: Sparkles },
            { id: "wifi" as const, label: "Wi-Fi (Radio)", icon: Radio },
          ].map((m) => {
            const Icon = m.icon;
            return (
              <button
                key={m.id}
                onClick={() => setMedium(m.id)}
                className={`flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-bold transition-all ${
                  medium === m.id
                    ? "border-white bg-white text-black"
                    : "border-border bg-background text-muted hover:text-white"
                }`}
              >
                <Icon size={14} /> {m.label}
              </button>
            );
          })}
        </div>

        <div className="mt-5 rounded-xl border border-border bg-background p-5">
          <div className="mb-3 flex items-center justify-between text-xs text-muted mono">
            <span>&ldquo;{safeText}&rdquo; → {binaryBits.match(/.{1,8}/g)?.join(" ")}</span>
            <span>{medium === "copper" ? "+5V = 1 | 0V = 0" : medium === "fiber" ? "Light ON = 1 | OFF = 0" : "High Freq = 1 | Low = 0"}</span>
          </div>

          <div className="grid grid-cols-16 gap-1 pt-2">
            {displayBits.map((bit, i) => {
              const isOne = bit === "1";
              return (
                <div key={i} className="flex flex-col items-center gap-1.5">
                  <div
                    className={`flex h-12 w-full items-end justify-center rounded border transition-all duration-300 ${
                      isOne ? "border-white bg-white/25" : "border-border bg-surface"
                    }`}
                  >
                    <div
                      className={`w-full rounded-b-sm transition-all duration-300 ${
                        isOne ? "h-9 bg-white animate-pulse" : "h-2 bg-zinc-700"
                      }`}
                    />
                  </div>
                  <span className={`text-[11px] font-bold mono ${isOne ? "text-white" : "text-muted-2"}`}>{bit}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border-strong bg-surface p-7">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted mono">
          <Cpu size={14} className="text-white" /> 3. How 0s &amp; 1s Become Text &amp; Colors
        </div>
        <div className="flex rounded-xl border border-border bg-background p-1 text-xs mono">
          <button
            onClick={() => setMediaTab("text")}
            className={`rounded-lg px-3 py-1 font-bold ${mediaTab === "text" ? "bg-white text-black" : "text-muted"}`}
          >
            Text (ASCII)
          </button>
          <button
            onClick={() => setMediaTab("pixel")}
            className={`rounded-lg px-3 py-1 font-bold ${mediaTab === "pixel" ? "bg-white text-black" : "text-muted"}`}
          >
            Color Pixel (RGB)
          </button>
        </div>
      </div>

      {mediaTab === "text" ? (
        <div className="flex flex-wrap gap-3">
          {safeText.split("").map((ch, idx) => (
            <div key={idx} className="rounded-xl border border-border bg-background p-4 text-center">
              <div className="text-2xl font-black text-white">{ch}</div>
              <div className="mt-1 text-xs text-muted mono">#{ch.charCodeAt(0)}</div>
              <div className="mt-0.5 text-xs font-bold text-white mono">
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
                <span className="w-14 font-bold uppercase text-white">
                  {channel}: {rgb[channel]}
                </span>
                <input
                  type="range"
                  min={0}
                  max={255}
                  value={rgb[channel]}
                  onChange={(e) => setRgb((prev) => ({ ...prev, [channel]: Number(e.target.value) }))}
                  className="w-full accent-white"
                />
              </div>
            ))}
            <div className="rounded-lg border border-border bg-background p-3 text-xs text-white mono">
              24-bit Pixel: {rBin} {gBin} {bBin}
            </div>
          </div>
          <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-background p-6">
            <div
              className="h-20 w-20 rounded-2xl border border-border-strong"
              style={{ backgroundColor: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` }}
            />
            <span className="mt-3 text-xs text-muted mono">rgb({rgb.r}, {rgb.g}, {rgb.b})</span>
          </div>
        </div>
      )}
    </div>
  );
}
