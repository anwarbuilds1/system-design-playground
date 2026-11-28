"use client";

import { useState } from "react";
import { ArrowRight, Eye, EyeOff, Lock, ShieldAlert, Unlock, Zap } from "lucide-react";

const PORTS = [
  { port: 22, name: "SSH", desc: "Remote Linux terminal login." },
  { port: 53, name: "DNS", desc: "Turns domain names into IP addresses." },
  { port: 80, name: "HTTP", desc: "Unencrypted web traffic." },
  { port: 443, name: "HTTPS", desc: "Encrypted web traffic (TLS padlock)." },
  { port: 5432, name: "PostgreSQL", desc: "Database server door." },
  { port: 6379, name: "Redis", desc: "In-memory cache door." },
];

export function Phase1DTransportTlsLab({ slide }: { slide: 0 | 1 | 2 }) {
  const [proto, setProto] = useState<"tcp" | "udp">("tcp");
  const [dropPacket, setDropPacket] = useState(false);
  const [tlsEnabled, setTlsEnabled] = useState(false);
  const [activePort, setActivePort] = useState(443);

  const selectedPort = PORTS.find((p) => p.port === activePort) ?? PORTS[3];

  if (slide === 0) {
    return (
      <div className="rounded-2xl border border-border-strong bg-surface p-7">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted mono">
              <Zap size={14} className="text-white" /> 1. TCP (Reliable) vs UDP (Fast Stream)
            </div>
            <p className="mt-1 text-sm text-muted">Switch protocol or drop a packet to see the difference.</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setDropPacket((d) => !d)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
                dropPacket ? "border-red-500 bg-red-500/15 text-red-300" : "border-border bg-background text-muted hover:text-white"
              }`}
            >
              {dropPacket ? "Packet Drop: ON" : "Simulate Packet Drop"}
            </button>
            <div className="flex rounded-xl border border-border bg-background p-1 text-xs mono">
              <button
                onClick={() => setProto("tcp")}
                className={`rounded-lg px-3 py-1 font-bold ${proto === "tcp" ? "bg-white text-black" : "text-muted"}`}
              >
                TCP
              </button>
              <button
                onClick={() => setProto("udp")}
                className={`rounded-lg px-3 py-1 font-bold ${proto === "udp" ? "bg-white text-black" : "text-muted"}`}
              >
                UDP
              </button>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-background p-5 text-center">
          {proto === "tcp" ? (
            <>
              <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-bold text-white mono">
                <span className="rounded-lg border border-border bg-surface px-3 py-1.5">1. Client → SYN</span>
                <ArrowRight size={14} className="text-muted" />
                <span className="rounded-lg border border-border bg-surface px-3 py-1.5">2. Server → SYN-ACK</span>
                <ArrowRight size={14} className="text-muted" />
                <span className="rounded-lg border border-border bg-surface px-3 py-1.5">3. Client → ACK</span>
              </div>
              <p className={`mt-4 text-sm ${dropPacket ? "text-amber-300" : "text-muted"}`}>
                {dropPacket
                  ? "Packet #4 dropped! TCP pauses briefly and RETRANSMITS Packet #4 so zero bytes are lost."
                  : "3-Way Handshake complete. Every byte arrives in exact order."}
              </p>
            </>
          ) : (
            <>
              <div className="inline-block rounded-lg border border-border bg-surface px-4 py-2 text-xs font-bold text-white mono">
                No Handshake → [Frame 1] [Frame 2] [Frame 3]
              </div>
              <p className={`mt-4 text-sm ${dropPacket ? "text-amber-300" : "text-muted"}`}>
                {dropPacket
                  ? "Frame #2 dropped! UDP does NOT pause—it keeps streaming Frame #3 live (used for video calls & gaming)."
                  : "Zero handshake delay—packets stream immediately."}
              </p>
            </>
          )}
        </div>
      </div>
    );
  }

  if (slide === 1) {
    return (
      <div className="rounded-2xl border border-border-strong bg-surface p-7">
        <div className="mb-4 text-xs font-bold uppercase tracking-wider text-muted mono">
          2. Ports: IP = Building Address, Port = Apartment Door
        </div>
        <div className="flex flex-wrap gap-2">
          {PORTS.map((p) => (
            <button
              key={p.port}
              onClick={() => setActivePort(p.port)}
              className={`rounded-xl border px-4 py-2.5 text-xs font-bold mono transition-all ${
                activePort === p.port ? "border-white bg-white text-black" : "border-border bg-background text-muted hover:text-white"
              }`}
            >
              :{p.port} ({p.name})
            </button>
          ))}
        </div>
        <div className="mt-5 rounded-xl border border-border bg-background p-5 text-sm text-white">
          <span className="font-bold mono">54.21.8.9:{selectedPort.port}</span> —{" "}
          <span className="text-muted">{selectedPort.desc}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border-strong bg-surface p-7">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted mono">
          {tlsEnabled ? <Lock size={14} className="text-emerald-400" /> : <Unlock size={14} className="text-red-400" />}
          3. Why Encryption (HTTPS / TLS) Matters
        </div>
        <button
          onClick={() => setTlsEnabled((t) => !t)}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
            tlsEnabled ? "bg-emerald-500 text-black" : "bg-red-500 text-white"
          }`}
        >
          {tlsEnabled ? "HTTPS / TLS ON" : "HTTP Plaintext (Unsafe)"}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-border bg-background p-4">
          <div className="text-xs font-bold uppercase text-muted mono">Your Browser Sends</div>
          <div className="mt-2 rounded bg-surface p-3 text-xs text-white mono">
            POST /login &#123; pass: &quot;S3cret!&quot; &#125;
          </div>
        </div>
        <div
          className={`rounded-xl border p-4 ${
            tlsEnabled ? "border-emerald-500/40 bg-emerald-500/10" : "border-red-500/50 bg-red-500/10"
          }`}
        >
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase mono">
            {tlsEnabled ? <EyeOff size={13} className="text-emerald-400" /> : <Eye size={13} className="text-red-400" />}
            <span className={tlsEnabled ? "text-emerald-300" : "text-red-300"}>Public Wi-Fi Attacker Sees:</span>
          </div>
          <div className="mt-2 rounded bg-black/50 p-3 text-xs mono">
            {tlsEnabled ? (
              <span className="text-emerald-300">9f8a3c7e11b40d... (Encrypted!)</span>
            ) : (
              <span className="flex items-center gap-1.5 text-red-300">
                <ShieldAlert size={14} /> pass: &quot;S3cret!&quot; — STOLEN!
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
