# Architecture Requirements & Design Document (ARD)
## CloudForge — DevOps & Cloud Academy

---

## 1. High-Level System Architecture

CloudForge is a **client-first Next.js 16 (App Router) + TypeScript** application with a pure, framework-agnostic **Deterministic Simulation Engine** (`lib/simulation/`) and interactive **Visual Training Simulators** (`components/training/`).

```
┌─────────────────────────────────────────────────────────────────┐
│                        Next.js App Router                       │
│  / (Home)  │  /learn (Academy)  │  /roadmap  │  /playground     │
└──────┬───────────────┬──────────────────┬──────────────┬────────┘
       │               │                  │              │
       ▼               ▼                  ▼              ▼
┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│ Visual Labs  │ │ Linux Term   │ │ Hex Roadmap  │ │ ReactFlow    │
│ (Phase 1A-D) │ │ Simulator    │ │ (ZoneBand)   │ │ Canvas       │
└──────────────┘ └──────────────┘ └──────┬───────┘ └──────┬───────┘
                                         │                │
                                         ▼                ▼
                              ┌───────────────────┐ ┌──────────────────┐
                              │   Zustand Store   │ │ Deterministic    │
                              │  (localStorage)   │ │ Simulation Engine│
                              └───────────────────┘ └──────────────────┘
```

---

## 2. Directory Topology

- `app/` — Next.js App Router pages and layouts (`page.tsx`, `learn/`, `roadmap/`, `playground/`, `challenges/`, `profile/`, `api/simulations/`).
- `components/`
  - `landing/` — Beginner-first Hero (`HeroSection.tsx`).
  - `training/` — `LinuxTerminalSim.tsx`, `VisualConceptStage.tsx`, and `networking/Phase1A–1D*.tsx`.
  - `canvas/` — ReactFlow `ArchitectureCanvas.tsx`, `ComponentPalette.tsx`, `PropertiesPanel.tsx`, `nodes.tsx`.
  - `simulation/` — `SimulationRunner.tsx`, `ResultsPanel.tsx`, `ValidationErrors.tsx`.
  - `roadmap/` — `HexNode.tsx`, `ZoneBand.tsx`, `PlayerHUD.tsx`, `CompletedTooltip.tsx`.
  - `ui/` — Reusable UI primitives (`button.tsx`, `primitives.tsx`, `xp-toast.tsx`).
- `data/`
  - `training/phases.ts` — Chronological DevOps/Cloud curriculum & Linux missions.
  - `roadmap.ts` — 7-zone hexagonal progression map.
  - `components.ts` — 19 Cloud, DevOps & Infrastructure node specifications.
  - `lessons.ts`, `challenges.ts`, `templates.ts` — Architecture drills & scenarios.
- `lib/`
  - `simulation/` — Pure TypeScript deterministic engine (`engine.ts`, `validators.ts`, `metrics.ts`, `rules.ts`, `scoring.ts`) + Vitest unit tests (`__tests__/`).
  - `architecture/` — ReactFlow state hook (`useArchitecture.ts`).
  - `gamification.ts` — Levels, XP thresholds, and Badges.
- `store/`
  - `progress-store.ts` — Persisted XP, completed modules/drills/challenges, and badges.
  - `playground-store.ts` — Saved user architectures in `localStorage`.
- `types/`
  - `architecture.ts` — Core domain types (`ComponentType`, `Architecture`, `Requirements`, `SimulationMetrics`, `SimulationResult`).

---

## 3. Core Subsystem Designs

### 3.1 Deterministic Simulation Engine (`lib/simulation/`)
- **Zero AI / Zero Randomness**: Given identical `Architecture` and `Requirements`, `runSimulation()` always outputs identical metrics, bottlenecks, warnings, and scores.
- **Pipeline**:
  1. `validateArchitecture()` — Checks non-empty graph, `Client` origin, orphan nodes, downstream connections, and cycle detection.
  2. `deriveGraph()` — Extracts node counts and topology flags (`hasLoadBalancer`, `hasRedis`, `hasCiCdPipeline`, `hasGitOps`, `hasK8s`, `hasSecretManagement`, `hasObservability`).
  3. `calculateMetrics()` — Computes latency, throughput, availability, DB load, monthly cost, deployment duration, blast radius, and chaos survival score.
  4. `evaluateRules()` — Emits severity-tagged `Bottleneck[]` and `Warning[]`.
  5. `calculateScore()` — Computes 0–100 score across 5 dimensions (Scalability, Reliability, Performance, Cost, Simplicity) and evaluates `meetsRequirements`.

### 3.2 In-Browser Linux Terminal Simulator (`LinuxTerminalSim.tsx`)
- Runs a sandboxed virtual filesystem (`files`, `permissions`), service state (`services`), and port table (`ports`).
- Parses user commands (`ls`, `cd`, `pwd`, `cat`, `grep`, `chmod +x`, `systemctl`, `ss`, `whoami`, `clear`, `help`) deterministically and validates mission success criteria without exposing solutions upfront.
