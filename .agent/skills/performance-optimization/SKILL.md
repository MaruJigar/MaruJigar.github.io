---
name: performance-optimization
description: Audit and optimize asset sizes, font loading, re-renders, and animation frame rates for optimal Core Web Vitals.
---

# Performance Optimization Skill

## 1. Skill Purpose
Guides auditing and improving page loading speed, Largest Contentful Paint (LCP), Cumulative Layout Shift (CLS), and smooth 60fps animation rendering across all devices.

## 2. When to Activate
- When animations appear janky or drop frames.
- When page load or image render times degrade.
- When bundle size or unnecessary dependencies need auditing.

## 3. Required Project Context
- [docs/TECHNOLOGY_STACK.md](file:///c:/Users/jigar/Downloads/portfolio-2026-master/portfolio-2026-master/docs/TECHNOLOGY_STACK.md)
- [docs/ANIMATIONS_AND_INTERACTIONS.md](file:///c:/Users/jigar/Downloads/portfolio-2026-master/portfolio-2026-master/docs/ANIMATIONS_AND_INTERACTIONS.md)

## 4. Files to Inspect
- `src/components/Cursor.js` (`requestAnimationFrame` physics loop).
- `src/components/Hero.js` (priority image loading and viewport sizing).
- `src/app/layout.js` (font preloading and variable definitions).
- `next.config.mjs` (compiler optimization settings).

## 5. Step-by-Step Workflow
1. **Hero LCP Audit:** Ensure `public/photo.png` uses `next/image` with `priority` attribute enabled and responsive `sizes` to prevent layout shifts.
2. **Animation Performance:**
   - Verify that transforms and opacities use GPU acceleration (`will-change: transform`).
   - Ensure `Cursor.js` requestAnimationFrame loop properly pauses/cancels on component unmount and is disabled on mobile (`<= 768px`).
3. **IntersectionObserver Hygiene:**
   - Confirm that observers call `unobserve()` or `disconnect()` once elements enter viewport to free memory.
4. **React Re-renders:**
   - Leverage React Compiler optimization (`reactCompiler: true` in `next.config.mjs`) rather than adding excessive manual memoization boilerplate.
5. **Image Compression:** Check that external Unsplash images request sized and webp-compressed variants (`w=800&q=80`).

## 6. Restrictions
- Do not remove intentional visual design elements (such as the SVG noise overlay) without measuring actual impact.
- Avoid premature optimizations that sacrifice code clarity.

## 7. Manual Verification Checklist
- [ ] No animation jank or dropped frames during scroll.
- [ ] Observers disconnect after triggering.
- [ ] Cursor physics loop cleans up properly on unmount.

## 8. Expected Deliverables
Optimized code and asset delivery ensuring smooth 60fps performance and minimal layout shift.
