# Technical & Engineering Standards
## CloudForge — DevOps & Cloud Academy

---

## 1. Tech Stack

- **Framework**: Next.js 16.3+ (App Router, Turbopack)
- **Language**: TypeScript 5 (`strict: true`)
- **UI**: React 19, Tailwind CSS v4, Lucide React
- **Canvas**: ReactFlow 11
- **State**: Zustand 5 (`persist` middleware for `localStorage`)
- **Testing**: Vitest 4

---

## 2. Import & Export Rules

1. **Path Aliases Only**:
   - Always use the `@/*` path alias for cross-directory imports (e.g. `import { COMPONENTS } from "@/data/components"`).
   - Relative imports (`./Foo`) are permitted **only** for sibling files inside the same folder (e.g. `./networking/Phase1ASignalsLab`). Never use deep parent relative paths (`../../../`).
2. **Named Exports Preferred**:
   - All components, hooks, stores, and utility functions MUST use **named exports** (`export function HeroSection()`, `export const TRAINING_MODULES`).
   - Only Next.js App Router special files (`page.tsx`, `layout.tsx`, `not-found.tsx`) use `export default`.
3. **Type-Only Imports**:
   - Always use `import type { ... }` when importing TypeScript types/interfaces so bundlers strip them cleanly (`import type { Architecture } from "@/types/architecture"`).
4. **No Circular Dependencies**:
   - Dependency direction must remain strictly acyclic:
     `types/` ← `data/` ← `lib/` ← `store/` ← `components/` ← `app/`
   - `lib/simulation/` MUST NEVER import from `react`, `components/`, or `store/`.

---

## 3. Code Quality & Modularity Rules

- **Client vs. Server Components**:
  - Add `"use client";` only to components that use React hooks, browser APIs, or Zustand stores.
  - Keep `data/` and `lib/` modules pure and server/test-safe.
- **Single Responsibility**:
  - Keep components focused and under ~300 lines; extract interactive labs into dedicated subcomponents (`components/training/networking/`).
- **Zero Dead Code**:
  - Remove unused components, routes, assets, and npm dependencies before merging.

---

## 4. Testing Standards

- Every rule, metric, or scoring change in `lib/simulation/` MUST include deterministic unit tests in `lib/simulation/__tests__/`.
- Run the full verification suite before every PR:
  ```bash
  npm run typecheck
  npm run lint
  npm test
  npm run build
  ```
