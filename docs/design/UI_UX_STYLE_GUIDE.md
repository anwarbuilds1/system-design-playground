# UI/UX & Styling Guide
## CloudForge — DevOps & Cloud Academy

---

## 1. Core UX Principles ("Grandma & 5-Year-Old Friendly")

1. **One Focus at a Time**:
   - Never dump walls of text, 5 stacked cards, and a quiz on one long scrolling page.
   - Use the **4-Step Guided Wizard** (`1. The Story` → `2. See & Play` → `3. Try It Yourself` → `4. Done!`) so learners always know what to read and what button to click next.
2. **No Spoilers — Break & Learn**:
   - Give learners the story *why*, let them experiment in the visual simulator or Linux terminal, show realistic errors when something breaks, and offer optional progressive hints.
3. **Full-Width Space Utilization**:
   - Primary workspace & learning pages MUST use `max-w-7xl w-full` (`px-6 lg:px-10`) so desktop screens never have wasted empty sidebars.

---

## 2. Design Tokens (`app/globals.css`)

All colors are defined via CSS custom properties and Tailwind v4 `@theme inline`:

| Token | Value | Usage |
|---|---|---|
| `--background` | `#090512` | Page background |
| `--surface` | `#120a1f` | Cards, panels, modals |
| `--surface-2` | `#1a102b` | Hover states, nested containers |
| `--border` | `#2a1b42` | Subtle card borders |
| `--border-strong` | `#3d2861` | Interactive borders |
| `--foreground` | `#f8fafc` | Primary readable text |
| `--muted` | `#a1a1b5` | Secondary descriptions |
| `--accent` | `#34d399` | Primary CTA & success states (Emerald) |
| `--warning` | `#fbbf24` | Hints, warnings, XP highlights (Amber) |
| `--danger` | `#f87171` | Outages, broken layers, errors (Coral Red) |

---

## 3. Typography & Styling Rules

- **Fonts**: `--font-geist-sans` (`Inter` / system sans) for prose; `--font-geist-mono` (`JetBrains Mono`) via `.mono` class for terminal commands, ports, binary bits, and XP/metrics.
- **Readable Sizing**:
  - Body text in lessons: minimum `text-sm` (`14px`) or `text-base` (`16px`) with `leading-relaxed`.
  - Primary action buttons: high-contrast solid fills (`bg-emerald-500 text-black font-black`) with clear directional icons (`→`).
- **Tailwind Class Ordering & Merging**:
  - Use `clsx` (or `tailwind-merge`) for conditional classes. Never build dynamic Tailwind class names via string interpolation (e.g. avoid `` `text-${color}-400` ``).
