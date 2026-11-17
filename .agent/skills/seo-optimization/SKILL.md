---
name: seo-optimization
description: Audit and optimize page metadata, OpenGraph tags, semantic HTML hierarchy, and image alt text for search engine discoverability.
---

# SEO Optimization Skill

## 1. Skill Purpose
Guides the enhancement of search engine visibility, social sharing previews, and semantic HTML structure without altering the portfolio's visual aesthetic or branding.

## 2. When to Activate
- When configuring OpenGraph preview cards for LinkedIn or Twitter.
- When optimizing page titles, descriptions, canonical URLs, or sitemaps.
- When improving semantic HTML landmarks or image alternative descriptions.

## 3. Required Project Context
- [docs/SEO_AND_METADATA.md](file:///c:/Users/jigar/Downloads/portfolio-2026-master/portfolio-2026-master/docs/SEO_AND_METADATA.md)
- [src/app/layout.js](file:///c:/Users/jigar/Downloads/portfolio-2026-master/portfolio-2026-master/src/app/layout.js)

## 4. Files to Inspect
- `src/app/layout.js` (static metadata configuration).
- `src/components/` (heading tag levels `h1`, `h2`, `h3` and image `alt` attributes).
- `public/` (social share card preview image).

## 5. Step-by-Step Workflow
1. Audit existing `metadata` in `src/app/layout.js`.
2. Expand metadata with:
   - `openGraph: { title, description, url, siteName, images, locale, type: 'website' }`
   - `twitter: { card: 'summary_large_image', title, description, images }`
   - `robots: { index: true, follow: true }`
3. Audit heading structure across all sections:
   - Ensure a single, logical `h1` landmark in the Hero section.
   - Use `h2` for section titles (About, Experience, Skills, Projects, Contact).
   - Use `h3` for individual project and job titles.
4. Ensure all images possess meaningful, descriptive `alt` text.
5. If creating `sitemap.js` or `robots.js`, place them directly inside `src/app/`.

## 6. Restrictions
- Do not engage in keyword stuffing or introduce spammy hidden text.
- Preserve Jigar Maru's professional identity and executive branding.

## 7. Manual Verification Checklist
- [ ] Heading hierarchy is logical (`h1` -> `h2` -> `h3`).
- [ ] OpenGraph image and URL properly formatted.
- [ ] All images have descriptive `alt` attributes.

## 8. Expected Deliverables
Enhanced metadata and semantic HTML markup ready for search engine indexing.
