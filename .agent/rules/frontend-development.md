# Rule 3: Frontend Development & Framework Standards

## Scope
Applies to all code edits inside `src/` and configuration files.

## Technical Rules

1. **Next.js 16 App Router & Directives:**
   - Any component utilizing React state, effects, browser APIs (`window`, `IntersectionObserver`, `requestAnimationFrame`), or events must maintain `"use client";` as line 1.
2. **React 19 & React Compiler:**
   - Do not overuse manual `useMemo` or `useCallback` unless isolating specific dependency arrays. The project utilizes `babel-plugin-react-compiler` (`reactCompiler: true`).
3. **Module Resolution:**
   - Standardize all internal module imports using the `@/` prefix (e.g., `import Navbar from "@/components/Navbar";`).
4. **Browser API Protection:**
   - Always verify hydration guards (e.g. `typeof window !== "undefined"` or `mounted` state) before accessing `window`, `document`, or viewport metrics to avoid SSR mismatch errors.
