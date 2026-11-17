# AGENTS.md — Universal Agent Handbook

Welcome to the **Jigar Maru — Portfolio Website** repository.

This handbook establishes standard instructions, boundaries, and operational workflows for autonomous AI agents (Antigravity, Codex, Copilot, Claude Code, and cursor agents) operating in this project.

---

## 1. Project Identity & Architecture

- **Role & Persona:** Jigar Maru — Project Manager & Software Analyst based in Ahmedabad / Jamnagar, Gujarat.
- **Application Type:** Frontend-only personal portfolio and interactive resume.
- **Frameworks:** Next.js 16 (App Router), React 19, Tailwind CSS v4, Lucide React.
- **Application Entry Point:** `src/app/page.js` wrapped by `src/app/layout.js`.

---

## 2. Strict Boundary Rules for Agents

1. **Frontend Only:**
   - Never introduce backend servers, microservices, databases, authentication, or server-side business logic.
   - Never introduce automated testing suites (Jest, Cypress, Playwright).
2. **Read Project Context First:**
   - Always read [PROJECT_CONTEXT.md](file:///c:/Users/jigar/Downloads/portfolio-2026-master/portfolio-2026-master/PROJECT_CONTEXT.md) before making code edits.
3. **Preserve Design Identity:**
   - Reuse existing color tokens (`#f8f8f6`, `#111`, `#f5c842`), typography (`var(--font-display)` Barlow Condensed, `var(--font-body)` Figtree), and spacing.
   - Do not introduce external UI component libraries (e.g., Shadcn, MUI).
4. **Preserve User Content & Assets:**
   - Never modify or delete `public/photo.png`.
   - Never overwrite personal biographical text without explicit instructions.
5. **Minimal Diffs:**
   - Change only lines strictly needed for the task. Do not reformat unaffected code.

---

## 3. Recommended Skills & Workflows

Agents should invoke or follow the project-specific skills in `.agent/skills/`:
- General codebase navigation: `project-understanding`
- New UI elements: `feature-development`
- Styling and spacing tweaks: `ui-ux-improvement`
- Breakpoints and mobile layout: `responsive-development`
- Reusable UI blocks: `component-development`
- Bug resolution: `bug-investigation`
- Code cleanup: `code-refactoring`
- Metadata and SEO: `seo-optimization`
- Speed and frame rates: `performance-optimization`
- Documentation sync: `documentation-maintenance`

---

## 4. Documentation Index

- Detailed technical specifications are located in [docs/README.md](file:///c:/Users/jigar/Downloads/portfolio-2026-master/portfolio-2026-master/docs/README.md).
- Enforceable Antigravity rules are located in [.agent/rules/](file:///c:/Users/jigar/Downloads/portfolio-2026-master/portfolio-2026-master/.agent/rules/).
