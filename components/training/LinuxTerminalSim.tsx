"use client";

import { useState, useRef, useEffect } from "react";
import { CheckCircle2, HelpCircle, Terminal, AlertTriangle } from "lucide-react";
import type { LinuxMissionConfig } from "@/data/training/phases";

interface TerminalLine {
  type: "input" | "output" | "error" | "success";
  text: string;
}

export function LinuxTerminalSim({
  mission,
  onSuccess,
}: {
  mission: LinuxMissionConfig;
  onSuccess: () => void;
}) {
  const [cwd, setCwd] = useState(mission.initialDir);
  const [permissions, setPermissions] = useState<Record<string, string>>(mission.permissions);
  const [services, setServices] = useState<Record<string, "running" | "stopped" | "failed">>(mission.services);
  const [commandsRun, setCommandsRun] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<TerminalLine[]>([
    { type: "output", text: `Connected to ${mission.hostname} (Ubuntu 24.04 LTS)` },
    { type: "output", text: `Type 'help' for available commands, or 'cat README.txt' to start.` },
  ]);
  const [hintIndex, setHintIndex] = useState(0);
  const [statusMsg, setStatusMsg] = useState<{ passed: boolean; feedback: string } | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const resolvePath = (p: string) => {
    if (!p) return cwd;
    if (p.startsWith("/")) return p.replace(/\/+$/, "") || "/";
    if (p === "..") {
      const parts = cwd.split("/").filter(Boolean);
      parts.pop();
      return "/" + parts.join("/");
    }
    if (p === ".") return cwd;
    return cwd === "/" ? `/${p}` : `${cwd}/${p}`;
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const nextHistory: TerminalLine[] = [
      ...history,
      { type: "input", text: `${mission.promptUser}@${mission.hostname}:${cwd}$ ${trimmed}` },
    ];
    const nextCommands = [...commandsRun, trimmed];
    setCommandsRun(nextCommands);

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0];
    const args = parts.slice(1);

    let nextPerms = permissions;
    let nextServices = services;

    if (cmd === "clear") {
      setHistory([]);
      setInput("");
      return;
    } else if (cmd === "help") {
      nextHistory.push({
        type: "output",
        text: "Available commands: ls, ls -l, cd, pwd, cat <file>, grep <term> <file>, chmod +x <file>, systemctl status <svc>, systemctl restart <svc>, ss -tuln, clear",
      });
    } else if (cmd === "pwd") {
      nextHistory.push({ type: "output", text: cwd });
    } else if (cmd === "whoami") {
      nextHistory.push({ type: "output", text: mission.promptUser });
    } else if (cmd === "cd") {
      const target = resolvePath(args[0] || "/home/sre");
      const validDirs = new Set(["/", "/home", "/home/sre", "/var", "/var/log", "/opt", "/opt/aether"]);
      if (validDirs.has(target)) {
        setCwd(target);
      } else {
        nextHistory.push({ type: "error", text: `bash: cd: ${args[0]}: No such file or directory` });
      }
    } else if (cmd === "ls") {
      const longFmt = args.includes("-l") || args.includes("-la");
      const targetArg = args.find((a) => !a.startsWith("-"));
      const targetDir = resolvePath(targetArg || cwd);

      const allPaths = Object.keys(mission.files);
      const entries = new Set<string>();
      for (const fp of allPaths) {
        if (targetDir === "/") {
          entries.add(fp.split("/")[1]);
        } else if (fp.startsWith(targetDir + "/")) {
          const rest = fp.slice(targetDir.length + 1);
          entries.add(rest.split("/")[0]);
        }
      }
      if (entries.size === 0) {
        nextHistory.push({ type: "error", text: `ls: cannot access '${targetDir}': No such file or directory` });
      } else {
        const lines = Array.from(entries).map((name) => {
          const full = targetDir === "/" ? `/${name}` : `${targetDir}/${name}`;
          if (!longFmt) return name;
          const perm = nextPerms[full] ?? "drwxr-xr-x";
          return `${perm}  1 root sre  4096 Nov 29 02:51 ${name}`;
        });
        nextHistory.push({ type: "output", text: lines.join("\n") });
      }
    } else if (cmd === "cat") {
      const target = resolvePath(args[0]);
      if (mission.files[target]) {
        nextHistory.push({ type: "output", text: mission.files[target] });
      } else {
        nextHistory.push({ type: "error", text: `cat: ${args[0] ?? ""}: No such file or directory` });
      }
    } else if (cmd === "grep") {
      const term = args[0];
      const target = resolvePath(args[1]);
      if (!term || !mission.files[target]) {
        nextHistory.push({ type: "error", text: "Usage: grep <pattern> <file>" });
      } else {
        const matched = mission.files[target]
          .split("\n")
          .filter((l) => l.toLowerCase().includes(term.toLowerCase()));
        nextHistory.push({ type: "output", text: matched.length ? matched.join("\n") : "(no matches)" });
      }
    } else if (cmd === "chmod") {
      if (args[0] === "+x" && args[1]) {
        const target = resolvePath(args[1]);
        if (nextPerms[target]) {
          nextPerms = { ...nextPerms, [target]: "-rwxr-xr-x" };
          setPermissions(nextPerms);
          nextHistory.push({ type: "success", text: `Updated permissions on ${target} -> -rwxr-xr-x` });
        } else {
          nextHistory.push({ type: "error", text: `chmod: cannot access '${args[1]}': No such file` });
        }
      } else {
        nextHistory.push({ type: "error", text: "Usage: chmod +x <file>" });
      }
    } else if (cmd === "ss" || cmd === "netstat") {
      const lines = mission.ports.map((p) => {
        const isUp = nextServices[p.service] === "running";
        return `tcp  ${isUp ? "LISTEN" : "CLOSED"}  0  128  0.0.0.0:${p.port}  (${p.service})`;
      });
      nextHistory.push({ type: "output", text: lines.join("\n") });
    } else if (cmd === "systemctl") {
      const action = args[0];
      const svc = args[1];
      if (!svc || !nextServices[svc]) {
        nextHistory.push({ type: "error", text: `Unit ${svc ?? ""}.service could not be found.` });
      } else if (action === "status") {
        const st = nextServices[svc];
        nextHistory.push({
          type: st === "running" ? "success" : "error",
          text: `● ${svc}.service - Aether ${svc}\n   Active: ${st === "running" ? "active (running)" : "failed (Result: exit-code)"}`,
        });
      } else if (action === "restart" || action === "start") {
        if (svc === "checkout-api" && !nextPerms["/opt/aether/start.sh"]?.includes("x")) {
          nextHistory.push({
            type: "error",
            text: `Job for ${svc}.service failed! /opt/aether/start.sh: Permission denied (exit code 126).`,
          });
        } else {
          nextServices = { ...nextServices, [svc]: "running" };
          setServices(nextServices);
          nextHistory.push({ type: "success", text: `✓ ${svc}.service restarted and is now active (running)!` });
        }
      } else {
        nextHistory.push({ type: "error", text: "Usage: systemctl [status|restart] <service>" });
      }
    } else {
      nextHistory.push({ type: "error", text: `bash: ${cmd}: command not found (type 'help')` });
    }

    setHistory(nextHistory);
    setInput("");

    const check = mission.validateSuccess({
      commandsRun: nextCommands,
      services: nextServices,
      permissions: nextPerms,
    });
    if (check.passed) {
      setStatusMsg(check);
      onSuccess();
    }
  };

  const handleVerify = () => {
    const check = mission.validateSuccess({ commandsRun, services, permissions });
    setStatusMsg(check);
    if (check.passed) onSuccess();
  };

  return (
    <div className="space-y-4">
      {/* Objective Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-400/30 bg-amber-950/20 p-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-amber-400 mono">
            Hands-On Linux Simulator Mission
          </div>
          <p className="mt-1 text-sm text-foreground">{mission.objective}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setHintIndex((h) => Math.min(mission.hints.length, h + 1))}
            className="flex items-center gap-1.5 rounded-lg border border-border-strong bg-surface-2 px-3 py-1.5 text-xs font-semibold text-amber-300 hover:bg-surface"
          >
            <HelpCircle size={14} /> Hint ({hintIndex}/{mission.hints.length})
          </button>
          <button
            onClick={handleVerify}
            className="rounded-lg bg-emerald-500 px-4 py-1.5 text-xs font-bold text-black hover:bg-emerald-400"
          >
            Verify Fix
          </button>
        </div>
      </div>

      {/* Progressive Hints (Never spoils unless asked!) */}
      {hintIndex > 0 && (
        <div className="space-y-1.5 rounded-xl border border-cyan-500/30 bg-cyan-950/20 p-3.5 text-xs text-cyan-200">
          {mission.hints.slice(0, hintIndex).map((h, i) => (
            <div key={i}>
              <span className="font-bold text-cyan-400">Hint {i + 1}:</span> {h}
            </div>
          ))}
        </div>
      )}

      {/* Interactive Terminal Window */}
      <div className="overflow-hidden rounded-2xl border border-border-strong bg-[#070a10] shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 bg-[#0d121c] px-4 py-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 mono">
            <Terminal size={14} /> {mission.promptUser}@{mission.hostname} — bash
          </div>
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
          </div>
        </div>

        <div className="h-72 overflow-y-auto p-4 font-mono text-xs leading-relaxed">
          {history.map((line, i) => (
            <pre
              key={i}
              className={`whitespace-pre-wrap break-words mb-1.5 ${
                line.type === "input"
                  ? "text-white font-bold"
                  : line.type === "error"
                    ? "text-red-400"
                    : line.type === "success"
                      ? "text-emerald-400 font-semibold"
                      : "text-slate-300"
              }`}
            >
              {line.text}
            </pre>
          ))}
          <div ref={endRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(input);
          }}
          className="flex items-center gap-2 border-t border-white/10 bg-[#0b0f17] px-4 py-3 font-mono text-xs"
        >
          <span className="shrink-0 font-bold text-emerald-400">
            {mission.promptUser}@{mission.hostname}:{cwd}$
          </span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a Linux command (e.g., cat README.txt, ls -l /opt/aether)..."
            className="w-full bg-transparent text-white outline-none placeholder:text-slate-500"
            autoFocus
          />
        </form>
      </div>

      {/* Verification Feedback */}
      {statusMsg && (
        <div
          className={`flex items-center gap-2.5 rounded-xl border p-4 text-sm font-medium ${
            statusMsg.passed
              ? "border-emerald-500/50 bg-emerald-950/30 text-emerald-300"
              : "border-red-500/50 bg-red-950/30 text-red-300"
          }`}
        >
          {statusMsg.passed ? <CheckCircle2 size={18} /> : <AlertTriangle size={18} />}
          {statusMsg.feedback}
        </div>
      )}
    </div>
  );
}
