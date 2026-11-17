# Improvement Roadmap

A prioritized, frontend-only roadmap for the iterative refinement of the Jigar Maru portfolio website.

## Phase 1: High Priority (Critical Functionality & Assets)

1. **Provide Resume Asset:**
   - Add `public/resume.pdf` so the primary "Download Resume" action in the About section works seamlessly.
2. **Standardize Location References:**
   - Align `src/app/layout.js` metadata ("Jamnagar") with `src/components/Hero.js` ("Ahmedabad") to maintain consistent personal branding.
3. **Form Integration (Client-Side / Serverless Form Handler):**
   - Connect the interactive contact form in `src/components/Contact.js` to a free static form endpoint (e.g. Formspree or Web3Forms) without requiring a custom backend.

## Phase 2: Medium Priority (SEO & Performance)

1. **Complete Social & OpenGraph Metadata:**
   - Add OpenGraph (`og:image`, `og:title`, `og:description`, `og:url`) and Twitter card tags to `src/app/layout.js`.
   - Add `src/app/sitemap.js` and `src/app/robots.js`.
2. **Optimize Images & Next.js Image Migration:**
   - Convert `<img>` inside `ProjectRow` in `src/components/Projects.js` to Next.js `<Image />` with blurred placeholder or responsive layout.
3. **Clean Up Unused Boilerplate Assets:**
   - Remove unused bootstrap SVGs (`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`) to keep the public asset directory pristine.

## Phase 3: Low Priority (UI Polish & Accessibility)

1. **Cursor Fallback Protection:**
   - Replace the blanket `* { cursor: none !important; }` rule with a class-scoped approach (e.g., `.custom-cursor-active`) added only after `Cursor.js` mounts on desktop, preventing invisible pointer bugs if JS fails.
2. **Interactive Project Modals / Case Study Drawers:**
   - Expand project rows to allow clicking for a lightweight modal showcasing project problem statements, responsibilities, and architecture diagrams.
3. **Structured Data (JSON-LD):**
   - Inject schema.org `Person` structured data for search engine rich results.
