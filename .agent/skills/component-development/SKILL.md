---
name: component-development
description: Author modular, lightweight, reusable React UI components conforming to Next.js 16 and Tailwind CSS v4 patterns.
---

# Component Development Skill

## 1. Skill Purpose
Provides step-by-step instructions for authoring new React components in `src/components/`, ensuring clean props interfaces, proper Next.js directives, and zero bundle bloat.

## 2. When to Activate
- When creating a new reusable widget, modal, drawer, or section component.
- When decomposing a monolithic component into smaller subcomponents.

## 3. Required Project Context
- [docs/COMPONENT_DOCUMENTATION.md](file:///c:/Users/jigar/Downloads/portfolio-2026-master/portfolio-2026-master/docs/COMPONENT_DOCUMENTATION.md)
- [docs/CODING_STANDARDS.md](file:///c:/Users/jigar/Downloads/portfolio-2026-master/portfolio-2026-master/docs/CODING_STANDARDS.md)

## 4. Files to Inspect
- `src/components/` existing components for syntax and naming consistency.
- `src/app/page.js` for component orchestration.

## 5. Step-by-Step Workflow
1. Name the component in PascalCase (e.g. `src/components/Modal.js`).
2. Add `"use client";` at line 1 if the component manages state, effects, or user interactions.
3. Define clean prop contracts with sensible default values.
4. Apply Tailwind CSS v4 utility classes, referencing `--color-accent` and `--font-display` where applicable.
5. If DOM animations are required, coordinate with CSS keyframes in `globals.css` or `IntersectionObserver`.
6. Export the component cleanly (`export default function MyComponent()`).
7. Import and integrate into `src/app/page.js` or parent component via `@/components/MyComponent`.
8. Document the new component in `docs/COMPONENT_DOCUMENTATION.md`.

## 6. Restrictions
- Do not introduce class-based React components.
- Do not add external UI libraries (e.g. Radix, HeadlessUI) unless explicitly approved.

## 7. Manual Verification Checklist
- [ ] `"use client";` present if using hooks.
- [ ] Props are clearly destructured.
- [ ] Responsive classes included.
- [ ] No hydration mismatch warnings.

## 8. Expected Deliverables
A self-contained, documented React component integrated into the portfolio.
