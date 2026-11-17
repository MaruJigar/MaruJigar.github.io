# Technology Stack Specification

## 1. Core Framework & Runtime

| Component | Specified Version | Purpose / Architecture |
| :--- | :--- | :--- |
| **Next.js** | `16.1.6` | App Router-based modern React framework. Utilizes server component layout wrapping client interactive tree. |
| **React** | `19.2.3` | Modern React UI runtime with concurrent features and enhanced DOM reconciliation. |
| **React DOM** | `19.2.3` | React DOM renderer supporting React 19 portals and synthetic event dispatchers. |

## 2. Styling & Design Tooling

| Package | Version | Details |
| :--- | :--- | :--- |
| **Tailwind CSS** | `^4` | Next-generation CSS engine using native CSS `@import "tailwindcss";` and `@theme` directives without legacy `tailwind.config.js`. |
| **@tailwindcss/postcss** | `^4` | PostCSS plugin integration for compiling Tailwind CSS v4 in Next.js pipeline. |
| **PostCSS** | Native (Next.js) | Configured in `postcss.config.mjs`. |

## 3. Compiler & Performance Enhancements

- **Babel Plugin React Compiler (`1.0.0`):** Integrated via `next.config.mjs` (`reactCompiler: true`) to automatically memoize components, hooks, and calculations, reducing the necessity of manual `useMemo` and `useCallback`.

## 4. UI Icons & Utilities

- **Lucide React (`^1.20.0`):** Lightweight, tree-shakeable SVG icons (`GraduationCap`, `Trophy`, `Award`, `ScrollText`, `ClipboardList`, `SearchCode`, `Palette`, `Layers`).
- **Agentation (`^3.0.2`):** Development-only interactive feedback/annotation helper enabled conditionally (`process.env.NODE_ENV === "development"`).

## 5. Typography Engine (`next/font/google`)

Configured in `src/app/layout.js`:
- **Barlow (`--font-barlow`):** Weights 100 through 900.
- **Barlow Condensed (`--font-display`):** Weights 700, 800, 900 for high-impact uppercase titles and section identifiers.
- **Figtree (`--font-body`):** Weights 300, 400, 500, 600 for body copy and readable paragraphs.
- **Geist (`--font-geist-sans`) & Geist Mono (`--font-geist-mono`):** System fonts loaded as fallback variables.

## 6. Next.js Configuration (`next.config.mjs`)

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  reactCompiler: true,
};

export default nextConfig;
```

## 7. Package Manager & Script Registry

Managed via **npm** (`package-lock.json` lockfile v3):

- `npm run dev` — Starts local development server on `http://localhost:3000`.
- `npm run build` — Compiles optimized production build.
- `npm run start` — Runs the compiled Next.js production server.
- `npm run lint` — Runs ESLint 9 using `eslint.config.mjs` with `eslint-config-next`.
