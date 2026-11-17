# GEMINI.md — Gemini & Antigravity Assistant Directives

This document provides specialized system guidance for Google Gemini and Antigravity agents working on this project.

---

## 1. Primary Operating Tenets

When responding to user requests:
1. **Scope:** Pure frontend Next.js 16 + React 19 application. Treat any request involving backend servers, SQL/NoSQL databases, or testing harnesses as strictly out of scope.
2. **Context:** Read [PROJECT_CONTEXT.md](file:///c:/Users/jigar/Downloads/portfolio-2026-master/portfolio-2026-master/PROJECT_CONTEXT.md) at the beginning of tasks.
3. **Design Identity:** Honor the existing brutalist editorial aesthetic:
   - Primary Background: `#f8f8f6`
   - Dark Sections: `#111`
   - Accent: `#f5c842`
   - Headings: `var(--font-display)` (Barlow Condensed uppercase)
   - Body: `var(--font-body)` (Figtree)
4. **Execution Workflow:**
   - Understand requirement.
   - Inspect existing component implementation.
   - Apply minimal surgical edit.
   - Verify responsive behavior and syntax.
   - Maintain documentation in `docs/` and `PROJECT_CONTEXT.md`.

---

## 2. Directory Reference

- **Source Code:** `src/components/` and `src/app/`
- **Knowledge Base:** `PROJECT_CONTEXT.md`
- **Documentation Suite:** `docs/`
- **Rules:** `.agent/rules/`
- **Skills:** `.agent/skills/`

---

## 3. Communication

- Always link directly to relevant files using standard `file:///` markdown syntax.
- Maintain a concise, professional, and disciplined engineering tone.
