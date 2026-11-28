# Product Requirements Document (PRD)
## CloudForge — DevOps & Cloud Academy

**Version:** 1.0.0  
**License:** MIT (Open Source)  
**North Star Goal:** Take a complete beginner who knows nothing today and make them a **hireable DevOps & Cloud Engineer in 2027** (and eventually a Platform Engineer), designed specifically for **ADHD learners** and **universal simplicity (5–10 year old / 60-year-old grandma friendly)**.

---

## 1. Product Vision & Problem Statement

### The Problem
Most DevOps and Cloud learning resources assume learners already understand electricity, networking, Linux, and how the Internet physically works. Beginners are dropped straight into Kubernetes YAML or AWS IAM policies without knowing *why* those tools were invented or *how* data actually moves across a wire.

### The Solution
**CloudForge** teaches DevOps, Cloud Engineering, and Platform Engineering **from absolute zero** in strict historical and logical chronology. Every concept is introduced through:
1. **A Relatable Story**: Why this problem existed in the real world.
2. **An Interactive Visual Simulator**: Watch physics, packets, ocean cables, OSI layers, or containers behave in real time.
3. **Hands-On Practice Without Spoilers**: Break things, read realistic errors in an in-browser Linux Terminal or Architecture Canvas, and fix them yourself.

---

## 2. Core User Personas

1. **The Complete Beginner ("Zero-to-One Learner")**: Uses apps on a phone every day, has never opened a terminal, and needs crystal-clear, clutter-free visual explanations starting from `0`s, `1`s, and wires.
2. **The Aspiring DevOps / Cloud Engineer**: Knows basic coding, wants to understand *why* CI/CD, Linux, Docker, Kubernetes, and Terraform exist, and needs hands-on simulation practice.
3. **The Open-Source Contributor**: Wants clean TypeScript architecture, strict conventions, and modular curriculum data to contribute new visual labs or cloud scenarios.

---

## 3. Chronological Curriculum Scope

| Phase | Module | Core Visual / Interactive Experience |
|---|---|---|
| **Phase 1A** | Signal Physics & History (1844–Now) | Copper Voltage, Fiber Laser, Wi-Fi Radio waveform visualizer + ASCII/24-bit RGB decoder |
| **Phase 1B** | Global Internet & Scales | 5-hop Ocean Cable & ISP ownership tracer + PAN/LAN/MAN/WAN scale zoomer |
| **Phase 1C** | OSI 7-Layer & TCP/IP | Interactive Packet Onion Encapsulator + Break-a-Layer outage simulator |
| **Phase 1D** | TCP/UDP, Ports & TLS | 3-Way Handshake vs. UDP stream with packet loss + Port explorer + Public Wi-Fi TLS sniffer |
| **Phase 2** | Why DevOps & Cloud Exist (2010) | Interactive Wall of Confusion vs. DevOps Loop + decision challenge |
| **Phase 3** | Linux & Shell Mastery | In-browser Linux Terminal Simulator (`ls`, `cat`, `grep`, `chmod +x`, `systemctl`, `ss`) |
| **Phase 4** | Git, GitHub & CI/CD | Visual PR & CI Runner gate flow + decision challenge |
| **Phase 5** | Containers & Docker | Heavy VM vs. Lightweight Container layer comparison + multi-stage build challenge |
| **Phase 6+** | Cloud Architecture & Platform Eng. | Interactive ReactFlow Canvas + Deterministic Simulation Engine (K8s, GitOps, IaC, Redis, Chaos) |

---

## 4. Functional Requirements

1. **Clutter-Free 4-Step Guided Lesson Wizard** (`/learn/training/[moduleId]`):
   - Step 1: *The Story & Why*
   - Step 2: *See & Play* (Full-width interactive visual stage)
   - Step 3: *Try It Yourself* (Linux simulator or Break-and-Learn challenge)
   - Step 4: *Done!* (+XP and one-click next phase)
2. **Interactive Hexagonal Roadmap** (`/roadmap`):
   - Displays all chronological zones and automatically unlocks the next node upon completion.
3. **Deterministic Simulation Canvas** (`/playground`, `/challenges`, `/learn/[lessonId]`):
   - Drag-and-drop 19 Cloud/DevOps components, wire edges, run deterministic traffic/DevOps checks, and inspect bottlenecks & score breakdowns.
4. **Zero Backend Dependency**:
   - Runs 100% locally in the browser with Zustand + `localStorage` persistence (`sdp-progress`).
