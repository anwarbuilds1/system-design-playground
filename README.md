# CloudForge — DevOps & Cloud Academy

Learn **DevOps, Cloud Engineering, and Platform Engineering** visually from absolute zero.

Built for complete beginners—starting from **1844 telegraph signals, binary physics, ocean fiber cables, OSI layers, and encryption**, moving chronologically into **why DevOps & Cloud exist**, hands-on **Linux Terminal simulation**, **Git/CI-CD**, **Docker**, and **Cloud Architecture & Platform Engineering**.

---

## Key Features

- **Chronological Visual Curriculum** (`/learn`):
  - **Phase 1A (1844–1990s)**: Signal Physics & History (Copper Voltage, Fiber Laser Pulses, Wi-Fi Radio, ASCII & 24-bit RGB Pixels).
  - **Phase 1B**: Global Physical Internet (Subsea Ocean Cables, Tier-1/2/3 ISPs, IXPs, PAN → LAN → MAN → WAN).
  - **Phase 1C**: OSI 7-Layer & TCP/IP 4-Layer Interactive Encapsulator + Break-a-Layer Lab.
  - **Phase 1D**: TCP 3-Way Handshake vs. UDP, Ports (`22`, `53`, `80`, `443`, `5432`), and HTTPS/TLS Encryption.
  - **Phase 2 (2009–2010)**: The Wall of Confusion & Why DevOps/Cloud Came Into Picture.
  - **Phase 3**: Interactive In-Browser **Linux Terminal Simulator** (`ls`, `cat`, `grep`, `chmod +x`, `systemctl`, `ss`).
  - **Phase 4–5**: Git, GitHub Actions CI/CD, and Multi-Stage Docker Containers.
- **Interactive Roadmap** (`/roadmap`): Hexagonal skill map syncing automatically with completed lessons.
- **Deterministic Simulation Sandbox** (`/playground` & `/challenges`): Drag-and-drop ReactFlow canvas with 19 Cloud/DevOps components (`git_repo`, `ci_runner`, `secret_vault`, `k8s_cluster`, `gitops_operator`, `iac_engine`, `observability`, `chaos_monkey`, `redis`, `postgres`, `read_replica`, etc.) powered by a zero-AI deterministic simulation engine.

---

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). All progress is persisted locally in `localStorage`—no external database or API keys required.

## Available Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start Next.js 16 Turbopack development server |
| `npm run build` | Type-check and create optimized production build |
| `npm test` | Run deterministic simulation unit tests (Vitest) |
| `npm run lint` | Run ESLint across the codebase |

---

## Documentation

- [Product Requirements Document (PRD)](docs/product/PRD.md)
- [Architecture Requirements & Design (ARD)](docs/architecture/ARD.md)
- [Technical & Engineering Standards](docs/engineering/TECH_DOC.md)
- [UI/UX & Styling Guide](docs/design/UI_UX_STYLE_GUIDE.md)
- [Contributing & Commit Rules](CONTRIBUTING.md)

## License

Licensed under the [MIT License](LICENSE).
