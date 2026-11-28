"use client";

import { useState } from "react";
import { ArrowRight, Eye, EyeOff, Lock, ShieldAlert, Unlock, Zap } from "lucide-react";

const PORTS = [
  { port: 22, name: "SSH", desc: "Encrypted remote Linux terminal login." },
  { port: 53, name: "DNS", desc: "Translates domain names to IP addresses (usually UDP)." },
  { port: 80, name: "HTTP", desc: "Unencrypted web traffic (plaintext!)." },
  { port: 443, name: "HTTPS", desc: "TLS-encrypted web traffic (secure padlock)." },
  { port: 5432, name: "PostgreSQL", desc: "Relational database server port." },
  { port: 6379, name: "Redis", desc: "In-memory cache server port." },
];

export function Phase1DTransportTlsLab() {
  const [proto, setProto] = useState<"tcp" | "udp">("tcp");
  const [dropPacket, setDropPacket] = useState(false);
  const [tlsEnabled, setTlsEnabled] = useState(false);
  const [activePort, setActivePort] = useState(443);

  const selectedPort = PORTS.find((p) => p.port === activePort) ?? PORTS[3];

  return (
    <div className="space-y-6">
      {/* 1. TCP vs UDP Handshake & Packet Loss */}
      <div className="rounded-2xl border border-cyan-500/25 bg-surface p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 mono">
              <Zap size={15} /> Transport Lab: TCP (Reliable) vs UDP (Fast Stream)
            </div>
            <p className="mt-1 text-xs text-muted">
              Toggle TCP vs UDP and simulate a dropped packet on the ocean wire to see why each exists.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setDropPacket((d) => !d)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
                dropPacket
                  ? "border-red-500 bg-red-500/20 text-red-300"
                  : "border-border bg-black/40 text-muted hover:text-white"
              }`}
            >
              {dropPacket ? "Packet Loss: ON (15%)" : "Simulate Packet Drop"}
            </button>
            <div className="flex rounded-xl border border-border bg-black/40 p-1 text-xs mono">
              <button
                onClick={() => setProto("tcp")}
                className={`rounded-lg px-3 py-1 font-bold ${
                  proto === "tcp" ? "bg-cyan-500/25 text-cyan-300" : "text-muted"
                }`}
              >
                TCP
              </button>
              <button
                onClick={() => setProto("udp")}
                className={`rounded-lg px-3 py-1 font-bold ${
                  proto === "udp" ? "bg-amber-500/25 text-amber-300" : "text-muted"
                }`}
              >
                UDP
              </button>
            </div>
          </div>
        </div>

        {proto === "tcp" ? (
          <div className="space-y-3 rounded-xl border border-white/10 bg-black/45 p-4">
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-bold mono">
              <span className="rounded-lg bg-cyan-500/20 px-3 py-1.5 text-cyan-300">1. Client → SYN</span>
              <ArrowRight size={14} className="text-muted" />
              <span className="rounded-lg bg-emerald-500/20 px-3 py-1.5 text-emerald-300">2. Server → SYN-ACK</span>
              <ArrowRight size={14} className="text-muted" />
              <span className="rounded-lg bg-pink-500/20 px-3 py-1.5 text-pink-300">3. Client → ACK</span>
            </div>
            <p className="text-center text-xs text-slate-300">
              {dropPacket
                ? "⚠️ Packet #4 dropped! TCP detects missing ACK, pauses briefly, and RETRANSMITS Packet #4 so zero bytes are lost. (Great for Banks, Websites, APIs)"
                : "✓ 3-Way Handshake complete! Every byte is numbered and acknowledged in exact order."}
            </p>
          </div>
        ) : (
          <div className="space-y-3 rounded-xl border border-white/10 bg-black/45 p-4">
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-bold mono">
              <span className="rounded-lg bg-amber-500/20 px-3 py-1.5 text-amber-300">
                No Handshake! Fire Datagrams → [Frame 1] [Frame 2] [Frame 3]
              </span>
            </div>
            <p className="text-center text-xs text-slate-300">
              {dropPacket
                ? "⚡ Frame #2 dropped! UDP does NOT stop or retransmit—it keeps streaming Frame #3 immediately so live voice/video stays real-time! (Great for Zoom, Gaming, DNS)"
                : "✓ Ultra-low latency! Zero handshake overhead—just blast packets as fast as possible."}
            </p>
          </div>
        )}
      </div>

      {/* 2. Port Door Explorer */}
      <div className="rounded-2xl border border-amber-500/25 bg-surface p-6">
        <div className="mb-3 text-xs font-bold uppercase tracking-wider text-amber-400 mono">
          Ports (0–65,535): An IP is the Building Address; A Port is the Apartment Door
        </div>
        <div className="flex flex-wrap gap-2">
          {PORTS.map((p) => (
            <button
              key={p.port}
              onClick={() => setActivePort(p.port)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-bold mono transition-all ${
                activePort === p.port
                  ? "border-amber-400 bg-amber-500/20 text-white"
                  : "border-border bg-black/30 text-muted hover:text-white"
              }`}
            >
              :{p.port} ({p.name})
            </button>
          ))}
        </div>
        <div className="mt-3 rounded-xl border border-white/10 bg-black/45 p-3.5 text-xs text-slate-200">
          <span className="font-bold text-amber-300 mono">54.21.8.9:{selectedPort.port}</span> →{" "}
          <span className="font-bold text-white">{selectedPort.name}:</span> {selectedPort.desc}
        </div>
      </div>

      {/* 3. Encryption & Public Wi-Fi Sniffer ("Eve") */}
      <div className="rounded-2xl border border-emerald-500/25 bg-surface p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400 mono">
            {tlsEnabled ? <Lock size={15} /> : <Unlock size={15} className="text-red-400" />} Why Encryption (HTTPS / TLS) Matters
          </div>
          <button
            onClick={() => setTlsEnabled((t) => !t)}
            className={`rounded-xl px-4 py-1.5 text-xs font-bold transition-colors ${
              tlsEnabled ? "bg-emerald-500 text-black" : "bg-red-500 text-white"
            }`}
          >
            {tlsEnabled ? "HTTPS / TLS 1.3 ON 🔒" : "HTTP Plaintext (Unsafe!) 🔓"}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-black/45 p-4">
            <div className="text-[11px] font-bold uppercase text-sky-400 mono">Your Browser Sends</div>
            <div className="mt-2 rounded bg-white/5 p-2.5 text-xs text-white mono">
              POST /login &#123; user: &quot;alex&quot;, pass: &quot;S3cret!&quot; &#125;
            </div>
          </div>
          <div
            className={`rounded-xl border p-4 ${
              tlsEnabled ? "border-emerald-500/40 bg-emerald-950/20" : "border-red-500/50 bg-red-950/30"
            }`}
          >
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase mono">
              {tlsEnabled ? <EyeOff size={13} className="text-emerald-400" /> : <Eye size={13} className="text-red-400" />}
              <span className={tlsEnabled ? "text-emerald-300" : "text-red-300"}>
                Public Wi-Fi Attacker (&ldquo;Eve&rdquo;) Sees:
              </span>
            </div>
            <div className="mt-2 rounded bg-black/60 p-2.5 text-xs mono">
              {tlsEnabled ? (
                <span className="text-emerald-400">
                  9f8a3c7e11b40d... (Asymmetric TLS Handshake + AES-256 Symmetric Key!)
                </span>
              ) : (
                <span className="text-red-300 flex items-center gap-1.5">
                  <ShieldAlert size={14} /> pass: &quot;S3cret!&quot; — STOLEN IN PLAINTEXT!
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
