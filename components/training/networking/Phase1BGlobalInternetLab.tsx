"use client";

import { useState } from "react";
import { Building2, Globe, Laptop, Router, Server, Waves } from "lucide-react";

const INTERNET_HOPS = [
  {
    id: "home",
    label: "1. Your Home Router",
    owner: "You",
    icon: Laptop,
    detail: "Your laptop sends Wi-Fi radio waves to your router. Your router translates private LAN IPs (192.168.x.x) to your public IP using NAT.",
  },
  {
    id: "tier3",
    label: "2. Tier-3 Local ISP",
    owner: "Local Telecom (Comcast / Jio / Airtel)",
    icon: Router,
    detail: "Owns the 'last-mile' fiber or coax cables under your street. Charges consumers for internet access and forwards packets upstream.",
  },
  {
    id: "ixp",
    label: "3. IXP (Exchange Point)",
    owner: "Neutral Peering Facility",
    icon: Building2,
    detail: "Massive data buildings where ISPs, CDNs (Cloudflare/Netflix), and Cloud providers plug cables directly into each other to swap traffic cheaply!",
  },
  {
    id: "tier1",
    label: "4. Tier-1 Ocean Backbone",
    owner: "NTT, Tata, Lumen + Google/Meta Subsea",
    icon: Waves,
    detail: "400+ subsea fiber-optic cables on the ocean floor (1.4M km total!). Coated in steel armor against anchors & sharks, with optical repeaters every 80km.",
  },
  {
    id: "cloud",
    label: "5. Cloud Data Center",
    owner: "AWS / GCP / Azure",
    icon: Server,
    detail: "Thousands of Linux racks running Kubernetes & Databases receive your packet, process it, and fire the response back across the ocean in < 80ms!",
  },
];

const SCALES = [
  {
    id: "PAN",
    name: "PAN (Personal Area Network)",
    range: "~1 to 10 meters",
    tech: "Bluetooth, USB, NFC",
    example: "Your smartwatch, wireless earbuds, and laptop talking on your desk.",
  },
  {
    id: "LAN",
    name: "LAN (Local Area Network)",
    range: "~10m to 100m",
    tech: "Wi-Fi, Ethernet Switches",
    example: "All laptops, printers, and servers inside your home or Aether Corp office floor.",
  },
  {
    id: "MAN",
    name: "MAN (Metropolitan Area Network)",
    range: "~5km to 50km",
    tech: "City Fiber Rings, 5G Towers",
    example: "Connecting multiple university campuses or bank branches across a single city.",
  },
  {
    id: "WAN",
    name: "WAN (Wide Area Network)",
    range: "Global (1,000+ km)",
    tech: "Subsea Fiber Cables, BGP Routing",
    example: "The global Internet! Linking New York, London, Mumbai, and Tokyo across oceans.",
  },
];

export function Phase1BGlobalInternetLab() {
  const [activeHop, setActiveHop] = useState(0);
  const [activeScale, setActiveScale] = useState(0);

  return (
    <div className="space-y-6">
      {/* 1. Who Owns the Internet & Subsea Path */}
      <div className="rounded-2xl border border-pink-500/25 bg-surface p-6">
        <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-pink-400 mono">
          <Globe size={15} /> Who Owns the Internet? Click Each Hop to Trace a Packet Across Oceans
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-5">
          {INTERNET_HOPS.map((hop, idx) => {
            const Icon = hop.icon;
            return (
              <button
                key={hop.id}
                onClick={() => setActiveHop(idx)}
                className={`flex flex-col items-center rounded-xl border p-3 text-center transition-all ${
                  activeHop === idx
                    ? "border-amber-400 bg-amber-500/15 text-white shadow-[0_0_20px_rgba(251,191,36,0.2)]"
                    : "border-border bg-black/30 text-muted hover:border-pink-500/40"
                }`}
              >
                <Icon size={20} className={activeHop === idx ? "text-amber-300" : "text-slate-400"} />
                <div className="mt-1.5 text-[11px] font-bold leading-tight">{hop.label}</div>
              </button>
            );
          })}
        </div>

        <div className="mt-4 rounded-xl border border-white/10 bg-black/45 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-bold text-white">{INTERNET_HOPS[activeHop].label}</span>
            <span className="rounded-full bg-pink-500/20 px-3 py-0.5 text-[11px] font-bold text-pink-300 mono">
              Owner: {INTERNET_HOPS[activeHop].owner}
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">{INTERNET_HOPS[activeHop].detail}</p>
        </div>
      </div>

      {/* 2. PAN -> LAN -> MAN -> WAN Scale Zoomer */}
      <div className="rounded-2xl border border-emerald-500/25 bg-surface p-6">
        <div className="mb-4 text-xs font-bold uppercase tracking-wider text-emerald-400 mono">
          Network Scales: Zoom Out from Your Desk to the Planet (PAN → LAN → MAN → WAN)
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {SCALES.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setActiveScale(idx)}
              className={`rounded-xl border p-3 text-left transition-all ${
                activeScale === idx
                  ? "border-emerald-400 bg-emerald-500/15 text-white"
                  : "border-border bg-black/30 text-muted hover:border-emerald-500/40"
              }`}
            >
              <div className="text-sm font-black text-emerald-300 mono">{s.id}</div>
              <div className="text-[11px] text-slate-400">{s.range}</div>
            </button>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-white/10 bg-black/45 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-bold text-white">{SCALES[activeScale].name}</span>
            <span className="text-xs font-bold text-cyan-300 mono">{SCALES[activeScale].tech}</span>
          </div>
          <p className="mt-2 text-sm text-slate-300">{SCALES[activeScale].example}</p>
        </div>
      </div>
    </div>
  );
}
