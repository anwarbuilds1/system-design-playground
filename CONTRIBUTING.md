# Contributing to CloudForge — DevOps & Cloud Academy

Thank you for helping make DevOps, Cloud Engineering, and Platform Engineering accessible to complete beginners!

---

## 1. Branching Strategy

We follow a clean **GitHub Flow** model:
- `main`: Always deployable, production-ready, and passes all CI checks (`lint`, `typecheck`, `test`, `build`).
- Feature / Fix branches: Always branch off `main` using descriptive prefixes:
  - `feat/<short-name>` — New training modules, visual labs, or simulation rules (e.g. `feat/k8s-hpa-lab`)
  - `fix/<short-name>` — Bug fixes (e.g. `fix/linux-chmod-parser`)
  - `docs/<short-name>` — Documentation updates (e.g. `docs/update-ard`)
  - `refactor/<short-name>` — Code cleanup without behavior change
  - `test/<short-name>` — Adding or improving unit tests

Never commit directly to `main`.

---

## 2. Commit Message Rules (Conventional Commits)

All commits MUST follow [Conventional Commits](https://www.conventionalcommits.org/):

```text
<type>(<scope>): <short imperative summary>
```

**Allowed `<type>` values:**
- `feat`: A new feature, lesson, visual lab, or simulation capability
- `fix`: A bug fix
- `docs`: Documentation only changes
- `style`: Formatting, Tailwind/CSS tweaks (no logic change)
- `refactor`: Code restructuring without changing external behavior
- `test`: Adding or fixing Vitest tests
- `chore`: Build config, dependency updates, tooling

**Examples:**
- `feat(training): add interactive Kubernetes Pod autoscaling visual`
- `fix(simulator): handle relative paths in LinuxTerminalSim`
- `docs(ard): document Zustand persistence schema`

---

## 3. Local Development Setup

```bash
git clone <repo-url>
cd system-design-playground
npm install
npm run dev
```

Before opening a Pull Request, verify all checks pass locally:
```bash
npm run lint
npm test
npm run build
```

---

## 4. Coding, Import/Export & Styling Rules

Please read our engineering standards before submitting code:
- [Technical & Engineering Doc](docs/engineering/TECH_DOC.md) (Import/Export rules, TypeScript rules, testing)
- [UI/UX & Styling Guide](docs/design/UI_UX_STYLE_GUIDE.md) (Tailwind tokens, full-width layouts, beginner-friendly UX)

---

## 5. Pull Request Checklist

- [ ] Branch created from up-to-date `main`
- [ ] Commits follow Conventional Commits
- [ ] `npm run lint`, `npm test`, and `npm run build` all pass with exit code `0`
- [ ] New UI follows the 4-step clutter-free beginner UX guidelines
- [ ] No hardcoded secrets, unused imports, or dead files
