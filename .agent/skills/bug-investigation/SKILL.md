---
name: bug-investigation
description: Investigate visual regressions, interactive glitches, broken links, or console warnings with surgical root-cause analysis.
---

# Bug Investigation Skill

## 1. Skill Purpose
Guides root-cause analysis and surgical remediation of frontend bugs, visual layout breaks, interaction glitches, and React warnings without introducing secondary regressions.

## 2. When to Activate
- When a visual element fails to render or animate properly.
- When console errors, hydration warnings, or broken links are detected.
- When interactive elements (cursor, mobile menu, filter tabs) misbehave.

## 3. Required Project Context
- [docs/KNOWN_ISSUES.md](file:///c:/Users/jigar/Downloads/portfolio-2026-master/portfolio-2026-master/docs/KNOWN_ISSUES.md)
- [docs/COMPONENT_DOCUMENTATION.md](file:///c:/Users/jigar/Downloads/portfolio-2026-master/portfolio-2026-master/docs/COMPONENT_DOCUMENTATION.md)

## 4. Files to Inspect
- Target component in `src/components/`.
- `src/app/globals.css` (for CSS specificity or keyframe bugs).
- Browser console logs / terminal build output.

## 5. Step-by-Step Workflow
1. **Reproduce & Isolate:** Identify the exact component, viewport size, and user action triggering the issue.
2. **Inspect Code:**
   - For visual/layout bugs: Check CSS specificity, flex/grid wrap, fixed width, or `z-index` conflicts.
   - For interaction bugs: Check `useEffect` dependencies, event listeners, or missing cleanup functions.
   - For hydration bugs: Verify that client-only code (e.g. `window`, `localStorage`, `Date`) is guarded behind `mounted` state.
3. **Formulate Minimal Fix:** Modify only the necessary lines of code to resolve the root cause.
4. **Verify Fix:** Check that neighboring components and responsive behaviors remain intact.
5. **Update Known Issues:** If resolving a tracked item in `docs/KNOWN_ISSUES.md`, update or remove the entry and note in `docs/CHANGELOG.md`.

## 6. Restrictions
- Do not perform broad refactoring while debugging.
- Never suppress errors with empty `catch` blocks or hacky `!important` chains unless necessary.

## 7. Manual Verification Checklist
- [ ] Root cause verified and documented.
- [ ] Minimal code diff implemented.
- [ ] No regression introduced in other viewports.

## 8. Expected Deliverables
A verified bug fix with concise explanation of the root cause and resolution.
