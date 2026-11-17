# Changelog

All notable changes, updates, and maintenance activities for the portfolio project are recorded here.

## [Unreleased]

### Planned
- Addition of `public/resume.pdf`.
- OpenGraph image generation and metadata enhancement.
- Contact form integration with client-side form provider.

## [Mobile Accessibility Fixes & Contact Form Integration] — 2026-11-17

### Added
- **Contact Form Delivery to `jigarmaru31@gmail.com`:** Integrated asynchronous form submission in [src/components/Contact.js](file:///c:/Users/jigar/Downloads/portfolio-2026-master/portfolio-2026-master/src/components/Contact.js) via FormSubmit AJAX endpoint (`https://formsubmit.co/ajax/jigarmaru31@gmail.com`) delivering visitor name, email, and inquiry directly to inbox with automated client-side fallback to direct `mailto:jigarmaru31@gmail.com`.

### Changed
- **Mobile Touch-Target Optimization (WCAG 2.2 AA Compliance):**
  - Expanded mobile hamburger toggle button bounding box in [src/components/Navbar.js](file:///c:/Users/jigar/Downloads/portfolio-2026-master/portfolio-2026-master/src/components/Navbar.js) from 28×28px to 44×44px (`min-w-[44px] min-h-[44px] w-11 h-11`).
  - Expanded `JM` brand logo anchor link height in [src/components/Navbar.js](file:///c:/Users/jigar/Downloads/portfolio-2026-master/portfolio-2026-master/src/components/Navbar.js) to minimum 44px (`min-h-[44px]`).
  - Expanded Hero CTA buttons ("View my work" and "Hire me") in [src/components/Hero.js](file:///c:/Users/jigar/Downloads/portfolio-2026-master/portfolio-2026-master/src/components/Hero.js) to minimum 44px height (`min-h-[44px] inline-flex items-center justify-center`).
  - Expanded project category filter pills in [src/components/Projects.js](file:///c:/Users/jigar/Downloads/portfolio-2026-master/portfolio-2026-master/src/components/Projects.js) to 44px height on mobile (`min-h-[44px] py-2.5`) while strictly preserving compact desktop layout (`md:min-h-0 md:py-1.5`).

## [Section Heading Spacing Harmonization: 01, 02 & 03] — 2026-11-17

### Changed
- Standardized section heading spacing across all numbered sections (`01 - About Me`, `02 - Selected Work`, and `03 - Get In Touch`) to match the benchmark set by `01`:
  - **Section Top Padding:** Set `pt-28 md:pt-40` uniformly across [src/components/About.js](file:///c:/Users/jigar/Downloads/portfolio-2026-master/portfolio-2026-master/src/components/About.js), [src/components/Projects.js](file:///c:/Users/jigar/Downloads/portfolio-2026-master/portfolio-2026-master/src/components/Projects.js), and [src/components/Contact.js](file:///c:/Users/jigar/Downloads/portfolio-2026-master/portfolio-2026-master/src/components/Contact.js), establishing exactly 160px desktop (112px mobile) clearance from section boundaries.
  - **Label-to-Heading Gap:** Standardized margin-bottom to `mb-8` (32px) for all section labels (`About me`, `Selected work`, `Get in touch`).
  - **Headline Typography:** Scaled headlines across 01, 02, and 03 to identical `text-[clamp(48px,6vw,90px)] leading-[0.92] uppercase text-[#111]` tokens with brutalist `hero-outline` styling.
  - **Grid Alignment:** In `Contact.js`, positioned the section label at the top of the container (`mb-8`) followed by the balanced 2-column grid (`grid-cols-1 md:grid-cols-2`), mirroring `About.js` where the headline and inquiry copy anchor the left column and the inquiry form occupies the right column.
- Migrated all 11 project entries in `src/components/Projects.js` to local authentic mockups in `public/` and established ASCII-safe asset path for PAMLEE mockup to ensure standard HTTP ByteString header compatibility in Turbopack.

## [Project Inventory Update: Akshar Exports, Rotaract Club of Sarvam, PM Bullion & Verified URLs] — 2026-11-17

### Added
- Added **Akshar Exports** (`id: "09"`) under Web Platform with live URL `https://www.akshar-exports.com/`, featuring agricultural product catalogue, export workflows, and verified Next.js frontend architecture.
- Added **Rotaract Club of Sarvam** (`id: "10"`) under Web Platform with live URL `https://rcsarvam.in/`, featuring community leadership and youth service engagement.
- Added **PM Bullion Application** (`id: "11"`) under Web Platform with live URL `https://pm-bullion-application.vercel.app/`, featuring live market pricing and bullion trading workflows developed with Flutter.
- Updated all existing project entries with exact verified public destinations:
  - HealioScan: `https://healioscan.com/`
  - Qera Bath Fittings: `https://play.google.com/store/apps/details?id=com.qerabathassets.app&hl=en_IN` (with specialized Google Play Store iconography)
  - Ambaji Temple: `https://ambajitemple.in`
  - Passport v3: `https://passportv3.io/`
  - Gharsansar: `https://gharsansar.shop/`
  - Zynext Ventures: `https://www.zynextventures.com/`
  - IndiKnot: `https://indiknot.com/`
- Maintained Vikas Marketing as an internal/unhosted project without external link buttons.
- Excluded unhosted items (Urban Closet, Urban Closet Android, Telegram Upload Bot).

## [Project Additions: IndiKnot & Vikas Marketing] — 2026-11-17

### Added
- Added **IndiKnot – Fashion E-commerce Platform** (`id: "07"`) under E-Commerce with headless architecture details, Medusa.js v2, production integrations (Stripe, Shiprocket, Resend), and live link to `https://indiknot.com`.
- Added **Vikas Marketing** (`id: "08"`) under Mobile App with multi-platform distribution and inventory architecture (React Native, Expo, NestJS, PostgreSQL).
- Enhanced `ProjectRow` in `src/components/Projects.js` to render descriptive text directly below the title and tags, while safely rendering external link actions only when verified URLs are present.

## [Documentation & Knowledge Base System] — 2026-11-17

### Added
- Created comprehensive documentation suite in `docs/`:
  - `README.md` (Documentation index)
  - `PROJECT_OVERVIEW.md` (Project mission & scope)
  - `TECHNOLOGY_STACK.md` (Technical specification)
  - `PROJECT_STRUCTURE.md` (Directory & architectural mapping)
  - `WEBSITE_SECTIONS.md` (Section-by-section breakdown)
  - `COMPONENT_DOCUMENTATION.md` (React component inventory)
  - `DESIGN_SYSTEM.md` (Colors, fonts, tokens, and components)
  - `RESPONSIVE_DESIGN.md` (Breakpoint rules & fluid clamp scaling)
  - `ASSET_DOCUMENTATION.md` (Static assets & remote image rules)
  - `ANIMATIONS_AND_INTERACTIONS.md` (Cursor physics, noise, keyframes)
  - `SEO_AND_METADATA.md` (SEO audit & recommendations)
  - `DEVELOPMENT_GUIDE.md` (Workflow & script guide)
  - `CODING_STANDARDS.md` (Clean code & React standards)
  - `UI_UX_GUIDELINES.md` (Editorial voice & accessibility)
  - `KNOWN_ISSUES.md` (Catalogue of detected bugs & inconsistencies)
  - `IMPROVEMENT_ROADMAP.md` (Phased roadmap)
  - `CHANGELOG.md` (Repository log)
- Created central knowledge base: `PROJECT_CONTEXT.md`.
- Created universal agent operational handbooks: `AGENTS.md` and `GEMINI.md`.
- Created 6 dedicated Antigravity rules in `.agent/rules/`.
- Created 10 specialized, project-aware Antigravity skills in `.agent/skills/`.

### Changed
- Hardened `.gitignore` to prevent committing build directories (`dist/`, `build/`, `.next/`), logs, temporary files, OS metadata (`Thumbs.db`), and IDE caches while explicitly preserving agent rules and project documentation.
