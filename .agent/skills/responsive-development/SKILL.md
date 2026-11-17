---
name: responsive-development
description: Inspect and implement flawless responsive layouts across mobile, tablet, laptop, and desktop viewports without horizontal overflow.
---

# Responsive Development Skill

## 1. Skill Purpose
Guides the diagnosis and remediation of responsive layout issues, text clipping, navigation quirks, and horizontal overflow across all screen dimensions.

## 2. When to Activate
- When elements break or wrap awkwardly on mobile or tablet screens.
- When horizontal scrollbars appear unexpectedly.
- When creating or modifying components that require multi-breakpoint adaptation.

## 3. Required Project Context
- [docs/RESPONSIVE_DESIGN.md](file:///c:/Users/jigar/Downloads/portfolio-2026-master/portfolio-2026-master/docs/RESPONSIVE_DESIGN.md)
- [src/app/globals.css](file:///c:/Users/jigar/Downloads/portfolio-2026-master/portfolio-2026-master/src/app/globals.css)

## 4. Files to Inspect
- Target component in `src/components/`.
- `src/components/Navbar.js` (for mobile drawer mechanics).
- `src/components/Cursor.js` (for desktop vs mobile pointer management).

## 5. Step-by-Step Workflow
1. Check viewport dimensions against breakpoints:
   - Mobile: `< 640px`
   - Tablet: `640px – 1023px`
   - Desktop: `1024px+`
2. Audit fixed width values (`w-[...]px`) and replace with responsive percentages, flex wraps, or `clamp()` formulas.
3. Verify text overflow and ellipsis handling on small devices.
4. Ensure touch targets on mobile have minimum dimensions of 44x44px.
5. Verify that `Cursor.js` remains completely dormant on mobile screens (`<= 768px`) with native cursor restored.
6. Verify layout integrity under mobile browser viewport conditions (e.g., dynamic URL bar resizing using `100dvh`).

## 6. Restrictions
- Do not introduce horizontal scrollbars (`overflow-x: hidden` must remain enforced).
- Never force custom desktop cursors onto mobile touch screens.

## 7. Manual Verification Checklist
- [ ] No horizontal overflow on 375px mobile viewport.
- [ ] Mobile hamburger toggle opens/closes drawer smoothly.
- [ ] Text scales gracefully without overlapping images.

## 8. Expected Deliverables
Responsive code modifications verified across all target viewport breakpoints.
