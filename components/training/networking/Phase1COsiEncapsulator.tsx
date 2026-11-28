"use client";

import { useState } from "react";
import { AlertTriangle, Layers, ShieldCheck } from "lucide-react";

const OSI_LAYERS = [
  {
    num: 7,
    name: "Application",
    tcpip: "Application",
    pdu: "Data (HTTP GET /checkout)",
    protocols: "HTTP, DNS, SSH, SMTP",
    why: "Where human-facing apps talk. Your browser creates an HTTP request here.",
    headerAdded: "[HTTP GET /checkout]",
    breakSymptom: "App returns HTTP 500 Internal Server Error or malformed JSON—even though the network itself is fine!",
    color: "#ec4899",
  },
  {
    num: 6,
    name: "Presentation",
    tcpip: "Application",
    pdu: "Encrypted / Formatted Data",
    protocols: "TLS/SSL, UTF-8, Gzip, JPEG",
    why: "Translates, compresses, and encrypts data so both sides agree on format & privacy.",
    headerAdded: "[TLS Encrypted Payload]",
    breakSymptom: "SSL/TLS Certificate Mismatch or garbled character encoding (mojibake).",
    color: "#a855f7",
  },
  {
    num: 5,
    name: "Session",
    tcpip: "Application",
    pdu: "Session Stream",
    protocols: "Auth Tokens, Keep-Alive, RPC",
    why: "Opens, maintains, and cleanly closes conversations between two apps.",
    headerAdded: "[Session ID: 9a4f]",
    breakSymptom: "You get randomly logged out mid-checkout because the session state dropped.",
    color: "#6366f1",
  },
  {
    num: 4,
    name: "Transport",
    tcpip: "Transport",
    pdu: "Segment (TCP) / Datagram (UDP)",
    protocols: "TCP, UDP, Ports (:443, :80)",
    why: "Chops big data into numbered chunks, adds Source/Destination Ports, and guarantees delivery (TCP).",
    headerAdded: "[SrcPort:51234 | DstPort:443 | Seq:1]",
    breakSymptom: "Connection Refused / Timeout! Firewall blocked Port 443 or app isn't listening on that port.",
    color: "#3b82f6",
  },
  {
    num: 3,
    name: "Network",
    tcpip: "Internet",
    pdu: "Packet",
    protocols: "IP (IPv4/IPv6), ICMP, BGP",
    why: "Adds global Source & Destination IP addresses so routers can steer packets across the planet.",
    headerAdded: "[SrcIP:192.168.1.5 | DstIP:54.21.8.9]",
    breakSymptom: "Destination Host Unreachable! Missing route or misconfigured subnet/CIDR.",
    color: "#14b8a6",
  },
  {
    num: 2,
    name: "Data Link",
    tcpip: "Network Access",
    pdu: "Frame",
    protocols: "Ethernet, Wi-Fi (802.11), MAC",
    why: "Moves frames hop-by-hop inside a local network (Switch/Router) using hardware MAC addresses.",
    headerAdded: "[SrcMAC:AA:11 | DstMAC:BB:22 | FCS]",
    breakSymptom: "Local switch drops frames; ARP fails to find the next-hop gateway's MAC address.",
    color: "#34d399",
  },
  {
    num: 1,
    name: "Physical",
    tcpip: "Network Access",
    pdu: "Raw Bits (010010...)",
    protocols: "Fiber Optics, Cat6 Copper, Radio",
    why: "Converts Frames into electrical voltage, laser light pulses, or radio waves on the wire.",
    headerAdded: "⚡ 01001000 01101001...",
    breakSymptom: "NO CARRIER! Cable unplugged, fiber cut by a shark/backhoe, or Wi-Fi out of range.",
    color: "#fbbf24",
  },
];

export function Phase1COsiEncapsulator() {
  const [selectedLayer, setSelectedLayer] = useState(7);
  const [brokenLayer, setBrokenLayer] = useState<number | null>(null);

  const active = OSI_LAYERS.find((l) => l.num === selectedLayer) ?? OSI_LAYERS[0];

  return (
    <div className="rounded-2xl border border-pink-500/25 bg-surface p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-pink-400 mono">
            <Layers size={15} /> Interactive OSI (7-Layer) &amp; TCP/IP (4-Layer) Encapsulator
          </div>
          <p className="mt-1 text-xs text-muted">
            Click any layer to inspect how your data gets wrapped like an onion—or click &ldquo;Break Layer&rdquo; to see what fails!
          </p>
        </div>
        {brokenLayer !== null && (
          <button
            onClick={() => setBrokenLayer(null)}
            className="rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-bold text-black hover:bg-emerald-400"
          >
            Repair Layer {brokenLayer}
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: 7 Layers Stack */}
        <div className="space-y-1.5 lg:col-span-6">
          {OSI_LAYERS.map((layer) => {
            const isSelected = selectedLayer === layer.num;
            const isBroken = brokenLayer === layer.num;
            return (
              <button
                key={layer.num}
                onClick={() => setSelectedLayer(layer.num)}
                className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                  isBroken
                    ? "border-red-500 bg-red-950/40"
                    : isSelected
                      ? "border-white/40 bg-white/10 shadow-lg"
                      : "border-border bg-black/30 hover:border-white/20"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-7 w-7 items-center justify-center rounded-lg text-xs font-black text-black mono"
                    style={{ backgroundColor: isBroken ? "#ef4444" : layer.color }}
                  >
                    L{layer.num}
                  </span>
                  <div>
                    <div className="text-xs font-bold text-white">{layer.name}</div>
                    <div className="text-[10px] text-muted mono">{layer.protocols}</div>
                  </div>
                </div>
                <span className="rounded bg-black/50 px-2 py-0.5 text-[10px] font-semibold text-slate-300 mono">
                  TCP/IP: {layer.tcpip}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right: Inspector & Packet Onion Preview */}
        <div className="flex flex-col justify-between space-y-4 rounded-xl border border-white/10 bg-black/45 p-5 lg:col-span-6">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-black uppercase text-white mono">
                Layer {active.num}: {active.name}
              </span>
              <button
                onClick={() => setBrokenLayer(brokenLayer === active.num ? null : active.num)}
                className={`flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors ${
                  brokenLayer === active.num
                    ? "bg-emerald-500 text-black"
                    : "border border-red-500/50 bg-red-500/15 text-red-300 hover:bg-red-500/30"
                }`}
              >
                <AlertTriangle size={12} /> {brokenLayer === active.num ? "Fix This Layer" : "Break This Layer"}
              </button>
            </div>

            <p className="mt-2 text-sm leading-relaxed text-slate-300">{active.why}</p>

            <div className="mt-4 rounded-xl border border-white/10 bg-[#070a10] p-3">
              <div className="text-[10px] font-bold uppercase text-muted-2 mono">PDU / Unit at This Layer</div>
              <div className="mt-1 text-xs font-bold text-emerald-400 mono">{active.pdu}</div>
              <div className="mt-2 rounded bg-white/5 p-2 text-[11px] text-amber-300 mono">
                Header Wrapped: {active.headerAdded}
              </div>
            </div>
          </div>

          {brokenLayer === active.num ? (
            <div className="rounded-xl border border-red-500/60 bg-red-950/40 p-3.5 text-xs text-red-200">
              <div className="font-bold text-red-400 uppercase mono">OUTAGE AT LAYER {active.num}!</div>
              <p className="mt-1">{active.breakSymptom}</p>
            </div>
          ) : (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <ShieldCheck size={16} /> Layer {active.num} healthy. Encapsulation passes cleanly to the next layer.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
