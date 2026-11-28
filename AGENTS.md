<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

---

# Project North Star: CloudForge — DevOps & Cloud Academy

> **Read this before writing any feature, UI, or lesson.**

## 1. Core Mission
We are building an open-source, visual-first learning platform to take **a complete beginner who knows nothing about tech today** and turn them into a **hireable DevOps & Cloud Engineer in 2027** (and eventually a Platform Engineer).

## 2. Who We Design For (ADHD + Universal Simplicity)
Every screen, simulation, and lesson MUST pass two strict tests:
1. **ADHD-Friendly Cognitive Design**:
   - **Zero walls of text**: Short, punchy sentences (1–3 lines max per card).
   - **One focus at a time**: Use the 4-step guided wizard (`1. The Story` → `2. See & Play` → `3. Try It Yourself` → `4. Done!`). Never dump 6 stacked sections on one page.
   - **Instant visual feedback**: Clicking, toggling, or typing a command must immediately show a visual reaction (waveforms, packet hops, terminal logs, XP).
   - **No spoilers**: Never hand out the answer upfront. Give the story *why*, let the learner break things, show real failure symptoms, and offer optional hints.
2. **5–10 Year Old / 60-Year-Old Grandma Usability**:
   - Every page must be self-explanatory with **one obvious primary action button**.
   - Full-width layouts (`max-w-7xl w-full`) with zero wasted sidebars or decorative SaaS clutter.
   - Plain human English first—always explain *why* a term exists before introducing jargon.

## 3. Strict Chronological Teaching Order
Never teach tools out of order. Maintain this exact historical & logical progression:
1. **1844–1990s Signal Physics & History** (Telegraph → Phone → ARPANET → Binary `0`/`1`s → Text & RGB Pixels)
2. **Physical Internet & Scales** (Subsea Ocean Cables, Who Owns the Internet, ISPs, PAN → LAN → MAN → WAN)
3. **OSI 7-Layer & TCP/IP Encapsulation** (Why layers exist & Break-a-Layer debugging)
4. **Transport, Ports & Encryption** (TCP 3-Way Handshake vs. UDP, Ports, HTTPS/TLS)
5. **Why DevOps & Cloud Exist (2010)** (The Wall of Confusion between Dev & Ops, Cattle vs. Pets, Role of DevOps/SRE)
6. **Linux & Shell Mastery** (In-browser Linux Terminal Simulator)
7. **Git, GitHub & CI/CD** (Branches, PRs, Automated Pipelines)
8. **Containers & Docker** (Images, Layers, Multi-Stage Builds)
9. **Cloud Architecture, Kubernetes, IaC, GitOps & Platform Engineering**

## 4. Key Architecture Docs
- Product Vision & Scope: `docs/product/PRD.md`
- System Architecture: `docs/architecture/ARD.md`
- Import/Export & Code Rules: `docs/engineering/TECH_DOC.md`
- UI/UX & Styling Tokens: `docs/design/UI_UX_STYLE_GUIDE.md`

