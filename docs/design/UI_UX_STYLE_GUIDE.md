# UI/UX & Styling Guide
## CloudForge — DevOps & Cloud Academy

---

## 1. Core UX Principles (ADHD-Friendly + 5–10 Year Old / 60-Year-Old Grandma Friendly)

1. **One Focus at a Time (ADHD Cognitive Load Rule)**:
   - Never dump walls of text, 5 stacked cards, and a quiz on one long scrolling page.
   - Use the **4-Step Guided Wizard** (`1. The Story` → `2. See & Play` → `3. Try It Yourself` → `4. Done!`) so learners always know what to read and what button to click next.
   - Keep copy to 1–3 short sentences per card; reward every action with immediate visual feedback.
2. **Universal Simplicity (5-Year-Old & 60-Year-Old Grandma Test)**:
   - Every screen has **one unmistakable primary CTA** (`Start Lesson 1`, `Let's See It Visually →`, `Verify Fix`).
   - Remove all unnecessary badges, jargon, or decorative clutter that doesn't directly help the learner.
3. **No Spoilers — Break & Learn**:
   - Give learners the story *why*, let them experiment in the visual simulator or Linux terminal, show realistic errors when something breaks, and offer optional progressive hints.
4. **Full-Width Space Utilization**:
   - Primary workspace & learning pages MUST use `max-w-7xl w-full` (`px-6 lg:px-10`) so desktop screens never have wasted empty margins.

---

## 2. Monochrome-First Color Rule (Signal vs. Noise)

The entire interface—including primary CTA buttons (`bg-white text-black`)—MUST remain **Black, White, and Zinc Gray** (`#09090b`, `#111114`, `#ffffff`, `#a1a1aa`). Color is reserved **strictly** for live semantic feedback (never decorative buttons or hero accents):
- **Green (`#34d399`)**: Passing/completed status or healthy state only.
- **Red (`#ef4444`)**: Broken layer, outage, or error in Linux terminal.
- **Amber (`#f59e0b`)**: Optional hint or warning.

| Token | Value | Usage |
|---|---|---|
| `--background` | `#09090b` | Pure dark canvas background |
| `--surface` | `#111114` | Cards, panels, modals |
| `--surface-2` | `#18181b` | Hover states, nested containers |
| `--border` | `#27272a` | Subtle card borders |
| `--border-strong` | `#3f3f46` | Interactive borders |
| `--foreground` | `#ffffff` | Primary readable text |
| `--muted` | `#a1a1aa` | Secondary descriptions |
| `--accent` | `#34d399` | Primary CTA & success states only |
| `--warning` | `#f59e0b` | Hints & warnings only |
| `--danger` | `#ef4444` | Outages, broken layers & errors only |

---

## 3. Typography & Styling Rules

- **Fonts**: `--font-geist-sans` (`Inter` / system sans) for prose; `--font-geist-mono` (`JetBrains Mono`) via `.mono` class for terminal commands, ports, binary bits, and XP/metrics.
- **Readable Sizing**:
  - Body text in lessons: minimum `text-sm` (`14px`) or `text-base` (`16px`) with `leading-relaxed`.
  - Primary action buttons: high-contrast solid fills (`bg-emerald-500 text-black font-black`) with clear directional icons (`→`).
- **Tailwind Class Ordering & Merging**:
  - Use `clsx` (or `tailwind-merge`) for conditional classes. Never build dynamic Tailwind class names via string interpolation (e.g. avoid `` `text-${color}-400` ``).
