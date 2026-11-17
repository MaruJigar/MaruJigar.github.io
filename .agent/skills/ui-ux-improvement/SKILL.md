---
name: ui-ux-improvement
description: Analyze and refine visual layouts, typography, spacing, contrast, and interactive micro-states while preserving established brand identity.
---

# UI/UX Improvement Skill

## 1. Skill Purpose
Provides structured guidelines to polish typography, spacing hierarchy, subtle hover states, color contrast, and micro-interactions without violating the established editorial brutalist design language.

## 2. When to Activate
- When refining layout alignments, font scaling, or button interactions.
- When resolving visual friction, awkward margins, or contrast deficiencies.

## 3. Required Project Context
- [docs/DESIGN_SYSTEM.md](file:///c:/Users/jigar/Downloads/portfolio-2026-master/portfolio-2026-master/docs/DESIGN_SYSTEM.md)
- [docs/UI_UX_GUIDELINES.md](file:///c:/Users/jigar/Downloads/portfolio-2026-master/portfolio-2026-master/docs/UI_UX_GUIDELINES.md)

## 4. Files to Inspect
- `src/app/globals.css`
- Target component in `src/components/`

## 5. Step-by-Step Workflow
1. Identify the visual inconsistency or enhancement opportunity.
2. Verify that proposed changes align with established tokens:
   - Gold accent: `#f5c842`
   - Dark canvas: `#111`
   - Light canvas: `#f8f8f6` / `#f0f0ec`
   - Easing: `cubic-bezier(0.23, 1, 0.32, 1)`
3. Ensure generous whitespace is preserved (`py-28 md:py-40`, `px-6 md:px-12`).
4. Apply refinements via Tailwind classes or CSS component utilities.
5. Manually verify transitions and hover micro-states across desktop and mobile.

## 6. Restrictions
- Do not redesign the portfolio from scratch unless explicitly commanded.
- Do not introduce flashy gradients or external icons that clash with Lucide SVG styling.

## 7. Manual Verification Checklist
- [ ] Contrast meets legibility standards.
- [ ] Hover states behave smoothly with appropriate transitions.
- [ ] Spacing consistency maintained across neighboring sections.

## 8. Expected Deliverables
Refined CSS/Tailwind classes, clean code diff, and preserved brand aesthetics.
