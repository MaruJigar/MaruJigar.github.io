# SEO Configuration, Semantic HTML & Metadata

## 1. Existing Metadata Configuration

Metadata is statically defined in `src/app/layout.js`:

```javascript
export const metadata = {
  title: "Jigar Maru | Project Manager & Software Analyst",
  description:
    "Portfolio of Jigar Maru — Project Manager and Software Analyst based in Jamnagar, Gujarat. Experienced in leading high-budget projects, managing cross-functional teams, and delivering on-time results across diverse industries.",
};
```

## 2. Semantic Document Structure

The document tree uses proper HTML5 landmarks:
- `<html lang="en">`
- `<body>`
  - `<header>` — Main navigation bar (`Navbar.js`)
  - `<main className="noise">` — Main container (`page.js`)
    - `<section>` — Hero section
    - `<section id="about">` — About section
    - `<section id="experience">` — Experience section
    - `<section id="skills">` — Skills section
    - `<section id="projects">` — Projects section
    - `<section id="contact">` — Contact section
  - `<footer>` — Footer section (`Footer.js`)

## 3. SEO Gaps & Optimization Opportunities

### Missing Social Graph & Indexing Meta
1. **OpenGraph & Twitter Cards:** Missing `openGraph: { type: 'website', locale: 'en_US', url: '...', images: [...] }` and `twitter: { card: 'summary_large_image', ... }`.
2. **Canonical URL:** Missing `alternates: { canonical: '...' }`.
3. **Robots & Sitemap:** Missing `robots.txt` or `app/robots.js`, and `sitemap.xml` or `app/sitemap.js`.
4. **Structured Data (JSON-LD):** No `Person` schema markup describing Jigar Maru's professional credentials, alumni organization (GLS University), and employer (Santushti Infotech).

### Image Accessibility
- Project preview images rendered inside `ProjectRow` use standard `<img>` tags without explicit height/width attributes and use generic `alt={project.title}` text. These can be enhanced with descriptive alt copy and migrated to `next/image`.
