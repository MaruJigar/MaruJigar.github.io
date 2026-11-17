---
name: code-refactoring
description: Safely simplify component logic, eliminate redundancy, and improve readability while strictly preserving user-facing functionality.
---

# Code Refactoring Skill

## 1. Skill Purpose
Guides safe, behavior-preserving refactoring of frontend code—extracting repetitive markup, streamlining state logic, and cleaning obsolete comments without altering UX or design.

## 2. When to Activate
- When duplicate code patterns are detected across components.
- When cleaning up legacy or commented-out boilerplate code.
- When improving component readability.

## 3. Required Project Context
- [docs/CODING_STANDARDS.md](file:///c:/Users/jigar/Downloads/portfolio-2026-master/portfolio-2026-master/docs/CODING_STANDARDS.md)
- [docs/COMPONENT_DOCUMENTATION.md](file:///c:/Users/jigar/Downloads/portfolio-2026-master/portfolio-2026-master/docs/COMPONENT_DOCUMENTATION.md)

## 4. Files to Inspect
- Target component in `src/components/`.
- `src/app/globals.css` if consolidating CSS classes.

## 5. Step-by-Step Workflow
1. Identify the target for refactoring (e.g. repeated achievement cards, hardcoded arrays, unused comments).
2. Document the component's exact current behavior and visual output.
3. Apply surgical refactoring:
   - Extract static data into cleanly declared arrays or config objects.
   - Replace repetitive JSX with mapped iterations (`.map((item, index) => ...)`).
   - Clean up dead comments if instructed.
4. Verify that no visual changes, missing keys, or broken animations occur.
5. Verify build integrity (`npm run lint`).

## 6. Restrictions
- Never alter user-visible layout, typography, or functionality during a refactoring task.
- Do not refactor unrelated components in the same change.

## 7. Manual Verification Checklist
- [ ] Visual output is identical before and after refactoring.
- [ ] React key props properly assigned on mapped elements.
- [ ] No regression in performance or animations.

## 8. Expected Deliverables
Cleaned, more maintainable component source code with zero behavior drift.
