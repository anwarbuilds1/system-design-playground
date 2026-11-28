"use client";

import { useState } from "react";
import { Building2, Globe, Laptop, Router, Server, Waves } from "lucide-react";

const INTERNET_HOPS = [
  {
    id: "home",
    label: "1. Home Router",
    owner: "You",
    icon: Laptop,
    detail: "Your phone/laptop sends Wi-Fi radio waves to your router, which forwards packets out to your street cable.",
  },
  {
    id: "tier3",
    label: "2. Local ISP",
    owner: "Local Telecom (Comcast / Jio / Airtel)",
    icon: Router,
    detail: "Owns the 'last-mile' fiber or cables under your neighborhood.",
  },
  {
    id: "ixp",
    label: "3. Exchange (IXP)",
    owner: "Neutral Facility",
    icon: Building2,
    detail: "Buildings where ISPs and Cloud providers plug cables into each other to swap traffic.",
  },
  {
    id: "tier1",
    label: "4. Ocean Cable",
    owner: "Tier-1 Carriers + Google/Meta",
    icon: Waves,
    detail: "400+ undersea fiber-optic cables lying on the ocean floor carry 99% of intercontinental internet traffic.",
  },
  {
    id: "cloud",
    label: "5. Cloud Data Center",
    owner: "AWS / GCP / Azure",
    icon: Server,
    detail: "Linux servers process your request and send the webpage back across the ocean in milliseconds.",
  },
];

const SCALES = [
  { id: "PAN", name: "PAN (Personal)", range: "1–10 meters", tech: "Bluetooth, USB", example: "Your earbuds and phone." },
  { id: "LAN", name: "LAN (Local)", range: "10–100 meters", tech: "Wi-Fi, Ethernet", example: "Home or office network." },
  { id: "MAN", name: "MAN (City)", range: "5–50 km", tech: "City Fiber Rings", example: "Connecting offices across one city." },
  { id: "WAN", name: "WAN (Global)", range: "1,000+ km", tech: "Subsea Cables", example: "The global Internet across oceans." },
];

export function Phase1BGlobalInternetLab({ slide }: { slide: 0 | 1 }) {
  const [activeHop, setActiveHop] = useState(0);
  const [activeScale, setActiveScale] = useState(0);

  if (slide === 0) {
    return (
      <div className="rounded-2xl border border-border-strong bg-surface p-7">
        <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted mono">
          <Globe size={14} className="text-white" /> 1. Click Each Hop to Trace a Packet Across the Ocean
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-5">
          {INTERNET_HOPS.map((hop, idx) => {
            const Icon = hop.icon;
            const active = activeHop === idx;
            return (
              <button
                key={hop.id}
                onClick={() => setActiveHop(idx)}
                className={`flex flex-col items-center rounded-xl border p-3.5 text-center transition-all ${
                  active ? "border-white bg-white text-black" : "border-border bg-background text-white hover:border-border-strong"
                }`}
              >
                <Icon size={20} className={active ? "text-black" : "text-muted"} />
                <div className="mt-2 text-xs font-bold">{hop.label}</div>
              </button>
            );
          })}
        </div>

        <div className="mt-5 rounded-xl border border-border bg-background p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-base font-bold text-white">{INTERNET_HOPS[activeHop].label}</span>
            <span className="rounded border border-border-strong bg-surface px-2.5 py-1 text-xs text-muted mono">
              Owner: {INTERNET_HOPS[activeHop].owner}
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted">{INTERNET_HOPS[activeHop].detail}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border-strong bg-surface p-7">
      <div className="mb-4 text-xs font-bold uppercase tracking-wider text-muted mono">
        2. Network Scales: Zoom Out from Your Desk to the Planet
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {SCALES.map((s, idx) => {
          const active = activeScale === idx;
          return (
            <button
              key={s.id}
              onClick={() => setActiveScale(idx)}
              className={`rounded-xl border p-4 text-left transition-all ${
                active ? "border-white bg-white text-black" : "border-border bg-background text-white hover:border-border-strong"
              }`}
            >
              <div className="text-base font-black mono">{s.id}</div>
              <div className={`text-xs ${active ? "text-zinc-700" : "text-muted"}`}>{s.range}</div>
            </button>
          );
        })}
      </div>

      <div className="mt-5 rounded-xl border border-border bg-background p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-base font-bold text-white">{SCALES[activeScale].name}</span>
          <span className="text-xs font-bold text-muted mono">{SCALES[activeScale].tech}</span>
        </div>
        <p className="mt-2 text-sm text-muted">{SCALES[activeScale].example}</p>
      </div>
    </div>
  );
}
