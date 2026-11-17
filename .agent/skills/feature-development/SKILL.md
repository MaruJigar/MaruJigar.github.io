---
name: feature-development
description: Plan and implement new frontend features for the portfolio website following existing design patterns and constraints.
---

# Feature Development Skill

## 1. Skill Purpose
Guides the end-to-end implementation of new frontend UI features (e.g. project modal, new certification item, testimonials section, client logo ticker) cleanly within the existing Next.js 16 + React 19 + Tailwind CSS v4 architecture.

## 2. When to Activate
- When the user requests a new visual element, interactive widget, or section.
- When extending existing component functionality.

## 3. Required Project Context
- [PROJECT_CONTEXT.md](file:///c:/Users/jigar/Downloads/portfolio-2026-master/portfolio-2026-master/PROJECT_CONTEXT.md)
- [docs/DESIGN_SYSTEM.md](file:///c:/Users/jigar/Downloads/portfolio-2026-master/portfolio-2026-master/docs/DESIGN_SYSTEM.md)
- [docs/COMPONENT_DOCUMENTATION.md](file:///c:/Users/jigar/Downloads/portfolio-2026-master/portfolio-2026-master/docs/COMPONENT_DOCUMENTATION.md)

## 4. Files to Inspect
- Target component in `src/components/`.
- `src/app/globals.css` if new keyframe animations or theme tokens are involved.
- `src/app/page.js` if adding a new top-level section.

## 5. Step-by-Step Workflow
1. Clarify the user requirement and identify the affected section or component.
2. Review existing design patterns in neighboring components (e.g. badge styles, heading fonts, hover transitions).
3. Draft component changes using local React state (`useState`), keeping dependencies minimal.
4. If animations are required, reuse existing utility classes (`.animate-fade-up`, `.animate-fade-in`) or `IntersectionObserver` patterns.
5. Ensure mobile responsiveness via responsive Tailwind prefixes (`sm:`, `md:`, `lg:`).
6. Verify syntax and run `npm run lint` if appropriate.
7. Document the feature addition in `docs/CHANGELOG.md`.

## 6. Restrictions
- Strictly frontend only. No backend APIs, databases, or auth.
- Do not install new npm UI libraries without explicit authorization.
- Do not change unrelated components.

## 7. Manual Verification Checklist
- [ ] Visual styling adheres to `#f8f8f6`, `#111`, and `#f5c842`.
- [ ] Fonts use `--font-display` or `--font-body`.
- [ ] Mobile layout tested and verified without horizontal scroll.
- [ ] No console errors or broken links.

## 8. Expected Deliverables
Surgically updated component code, tested responsive layout, and changelog update.
