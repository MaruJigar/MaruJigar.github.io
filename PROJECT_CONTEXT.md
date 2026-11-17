# PROJECT CONTEXT: Jigar Maru — Portfolio Website

*This document serves as the central knowledge entry point for Antigravity. Read this document before beginning any development, refactoring, or maintenance task.*

---

## 1. Website Purpose & Professional Identity

- **Owner:** Jigar Maru
- **Role:** Project Manager & Software Analyst
- **Location:** Ahmedabad / Jamnagar, Gujarat, India
- **Core Value Proposition:** Delivering high-impact digital projects on time and within budget. Leading cross-functional teams, orchestrating complex software lifecycles (AI/ML healthcare platforms like HealioScan, headless e-commerce like IndiKnot & Gharsansar, B2B export platforms like Akshar Exports, mobile inventory ecosystems like Vikas Marketing & Qera Bath Fittings, bullion applications, enterprise CMS), and managing client expectations across multiple time zones (US & India).
- **Project Type:** Frontend-only personal portfolio and interactive resume.
- **Strict Scope:** Frontend only. No backend, no APIs, no databases, no authentication, and no automated testing suites.

---

## 2. Technology Stack & Frameworks

| Layer | Technology | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **Framework** | Next.js | `16.1.6` | App Router-based modern React framework (`src/app/`). |
| **UI Library** | React & React DOM | `19.2.3` | React 19 concurrent runtime. |
| **Styling** | Tailwind CSS & PostCSS | `^4.0.0` | Tailwind v4 with `@import "tailwindcss";` and `@theme` directives. |
| **Compiler** | Babel React Compiler | `1.0.0` | `reactCompiler: true` enabled in `next.config.mjs` for automatic memoization. |
| **Icons** | Lucide React | `^1.20.0` | Tree-shakeable SVG icons (`GraduationCap`, `Trophy`, `ClipboardList`, etc.). |
| **Typography** | `next/font/google` | Next.js native | Barlow Condensed (`--font-display`), Figtree (`--font-body`), Barlow (`--font-barlow`). |
| **Package Manager**| npm | Native | Lockfile version 3 (`package-lock.json`). |

---

## 3. Directory & File Inventory

```text
portfolio-2026-master/
├── .agent/                             # Antigravity operational rules & skills
│   ├── rules/                          # 6 strict development rules (global, design, etc.)
│   └── skills/                         # 10 specialized workflow skills (feature-dev, etc.)
├── docs/                               # 16 comprehensive technical documentation guides
├── public/                             # Static assets (photo.png, svgs)
├── src/
│   ├── app/
│   │   ├── favicon.ico                 # App icon
│   │   ├── globals.css                 # CSS variables, theme tokens, keyframes, noise
│   │   ├── layout.js                   # Root layout, Google fonts, static metadata
│   │   └── page.js                     # Root client page orchestrating all sections
│   └── components/
│       ├── About.js                    # Bio, stats grid, education timeline
│       ├── Contact.js                  # Direct contact details, lead form state
│       ├── Cursor.js                   # Trailing physics custom cursor (desktop only)
│       ├── Experience.js               # Career timeline, tags, achievement cards
│       ├── Footer.js                   # Navigation links, copyright, back to top
│       ├── Hero.js                     # 3D depth typography, photo, and CTA buttons
│       ├── Navbar.js                   # Scrolled blur header and mobile drawer toggle
│       ├── Projects.js                 # Filterable showcase with hover preview
│       └── Skills.js                   # 4-column categorized toolkit and metrics
├── .gitignore                          # Hardened exclusion rules
├── AGENTS.md                           # Universal agent handbook
├── GEMINI.md                           # Gemini / Antigravity operational instructions
├── jsconfig.json                       # Path alias mapping (@/* -> ./src/*)
├── next.config.mjs                     # Image remotePatterns & reactCompiler config
├── package.json                        # Manifest and script registry
├── postcss.config.mjs                  # PostCSS Tailwind v4 plugin config
└── README.md                           # Project landing guide
```

---

## 4. Design System & Tokens

- **Color Tokens (defined in `src/app/globals.css`):**
  - `--color-bg`: `#f8f8f6` (Warm off-white body canvas)
  - `--color-text`: `#111` (Obsidian black primary typography)
  - `--color-accent`: `#f5c842` (Primary gold accent)
  - `--color-accent-blue`: `#4f9cf9` (Secondary hover blue accent)
  - Neutral Section Gray: `#f0f0ec` (Experience section)
  - Dark Theme Container: `#111` (Skills section & Footer)
- **Typography Tokens:**
  - `var(--font-display)`: **Barlow Condensed** (700, 800, 900) — High-impact uppercase titles and section watermarks.
  - `var(--font-body)`: **Figtree** (300, 400, 500, 600) — Readable narrative body text and list items.
- **Micro-Interactions & Styling Classes:**
  - `.hero-outline`: Outlined text stroke (`-webkit-text-stroke: 2px #111; color: transparent`).
  - `.noise::before`: Global fixed SVG turbulence noise overlay (`opacity: 0.5; pointer-events: none`).
  - `.skill-pill`: Hover-inverting pill badge.
  - `.contact-input`: Minimalist underlined input field.
  - `.animate-fade-up`: Smooth cubic bezier entrance animation (`cubic-bezier(0.23, 1, 0.32, 1)`).

---

## 5. Responsive Design Conventions

- **Breakpoints:** Mobile (`< 640px`), Tablet (`640px – 1023px`), Desktop (`1024px+`), Workstation (`1400px` max container).
- **Fluid Sizing:** Extensive use of `clamp()` for headings (`clamp(36px, min(18dvh, 14vw), 220px)`), section numerals, and photo dimensions to prevent overflow.
- **Mobile Cursors:** On screens `<= 768px`, the custom trailing cursor in `Cursor.js` is automatically unmounted and native pointer cursor is restored via CSS media query (`cursor: auto !important`).
- **Mobile Menu:** Mobile navbar transitions an animated hamburger icon into an 'X', expanding an absolute backdrop-blurred dropdown drawer.

---

## 6. Development Scripts & Common Commands

```bash
# Start local development server (http://localhost:3000)
npm run dev

# Compile optimized production build
npm run build

# Run Next.js production server
npm run start

# Run ESLint checks
npm run lint
```

---

## 7. Direct Links to Project Documentation

| Topic | Documentation Link |
| :--- | :--- |
| **Documentation Index** | [docs/README.md](file:///c:/Users/jigar\Downloads\portfolio-2026-master\portfolio-2026-master\docs\README.md) |
| **Project Overview** | [docs/PROJECT_OVERVIEW.md](file:///c:/Users/jigar\Downloads\portfolio-2026-master\portfolio-2026-master\docs\PROJECT_OVERVIEW.md) |
| **Technology Stack** | [docs/TECHNOLOGY_STACK.md](file:///c:/Users/jigar\Downloads\portfolio-2026-master\portfolio-2026-master\docs\TECHNOLOGY_STACK.md) |
| **Project Structure** | [docs/PROJECT_STRUCTURE.md](file:///c:/Users/jigar\Downloads\portfolio-2026-master\portfolio-2026-master\docs\PROJECT_STRUCTURE.md) |
| **Website Sections** | [docs/WEBSITE_SECTIONS.md](file:///c:/Users/jigar\Downloads\portfolio-2026-master\portfolio-2026-master\docs\WEBSITE_SECTIONS.md) |
| **Component Documentation** | [docs/COMPONENT_DOCUMENTATION.md](file:///c:/Users/jigar\Downloads\portfolio-2026-master\portfolio-2026-master\docs\COMPONENT_DOCUMENTATION.md) |
| **Design System** | [docs/DESIGN_SYSTEM.md](file:///c:/Users/jigar\Downloads\portfolio-2026-master\portfolio-2026-master\docs\DESIGN_SYSTEM.md) |
| **Responsive Design** | [docs/RESPONSIVE_DESIGN.md](file:///c:/Users/jigar\Downloads\portfolio-2026-master\portfolio-2026-master\docs\RESPONSIVE_DESIGN.md) |
| **Asset Documentation** | [docs/ASSET_DOCUMENTATION.md](file:///c:/Users/jigar\Downloads\portfolio-2026-master\portfolio-2026-master\docs\ASSET_DOCUMENTATION.md) |
| **Animations & Interactions** | [docs/ANIMATIONS_AND_INTERACTIONS.md](file:///c:/Users/jigar\Downloads\portfolio-2026-master\portfolio-2026-master\docs\ANIMATIONS_AND_INTERACTIONS.md) |
| **SEO & Metadata** | [docs/SEO_AND_METADATA.md](file:///c:/Users/jigar\Downloads\portfolio-2026-master\portfolio-2026-master\docs\SEO_AND_METADATA.md) |
| **Development Guide** | [docs/DEVELOPMENT_GUIDE.md](file:///c:/Users/jigar\Downloads\portfolio-2026-master\portfolio-2026-master\docs\DEVELOPMENT_GUIDE.md) |
| **Coding Standards** | [docs/CODING_STANDARDS.md](file:///c:/Users/jigar\Downloads\portfolio-2026-master\portfolio-2026-master\docs\CODING_STANDARDS.md) |
| **UI/UX Guidelines** | [docs/UI_UX_GUIDELINES.md](file:///c:/Users/jigar\Downloads\portfolio-2026-master\portfolio-2026-master\docs\UI_UX_GUIDELINES.md) |
| **Known Issues** | [docs/KNOWN_ISSUES.md](file:///c:/Users/jigar\Downloads\portfolio-2026-master\portfolio-2026-master\docs\KNOWN_ISSUES.md) |
| **Improvement Roadmap** | [docs/IMPROVEMENT_ROADMAP.md](file:///c:/Users/jigar\Downloads\portfolio-2026-master\portfolio-2026-master\docs\IMPROVEMENT_ROADMAP.md) |
| **Changelog** | [docs/CHANGELOG.md](file:///c:/Users/jigar\Downloads\portfolio-2026-master\portfolio-2026-master\docs\CHANGELOG.md) |

---

## 8. Direct Links to Antigravity Rules & Skills

### Antigravity Rules (`.agent/rules/`)
- [Rule 1: Global Development Standards](file:///c:/Users/jigar\Downloads\portfolio-2026-master\portfolio-2026-master\.agent\rules\global.md)
- [Rule 2: Project Context Reading](file:///c:/Users/jigar\Downloads\portfolio-2026-master\portfolio-2026-master\.agent\rules\project-context.md)
- [Rule 3: Frontend Development](file:///c:/Users/jigar\Downloads\portfolio-2026-master\portfolio-2026-master\.agent\rules\frontend-development.md)
- [Rule 4: Design System Preservation](file:///c:/Users/jigar\Downloads\portfolio-2026-master\portfolio-2026-master\.agent\rules\design-system.md)
- [Rule 5: Responsive Design](file:///c:/Users/jigar\Downloads\portfolio-2026-master\portfolio-2026-master\.agent\rules\responsive-design.md)
- [Rule 6: Code Quality & Git Hygiene](file:///c:/Users/jigar\Downloads\portfolio-2026-master\portfolio-2026-master\.agent\rules\code-quality.md)

### Antigravity Skills (`.agent/skills/`)
- [Project Understanding](file:///c:/Users/jigar\Downloads\portfolio-2026-master\portfolio-2026-master\.agent\skills\project-understanding\SKILL.md)
- [Feature Development](file:///c:/Users/jigar\Downloads\portfolio-2026-master\portfolio-2026-master\.agent\skills\feature-development\SKILL.md)
- [UI/UX Improvement](file:///c:/Users/jigar\Downloads\portfolio-2026-master\portfolio-2026-master\.agent\skills\ui-ux-improvement\SKILL.md)
- [Responsive Development](file:///c:/Users/jigar\Downloads\portfolio-2026-master\portfolio-2026-master\.agent\skills\responsive-development\SKILL.md)
- [Component Development](file:///c:/Users/jigar\Downloads\portfolio-2026-master\portfolio-2026-master\.agent\skills\component-development\SKILL.md)
- [Bug Investigation](file:///c:/Users/jigar\Downloads\portfolio-2026-master\portfolio-2026-master\.agent\skills\bug-investigation\SKILL.md)
- [Code Refactoring](file:///c:/Users/jigar\Downloads\portfolio-2026-master\portfolio-2026-master\.agent\skills\code-refactoring\SKILL.md)
- [SEO Optimization](file:///c:/Users/jigar\Downloads\portfolio-2026-master\portfolio-2026-master\.agent\skills\seo-optimization\SKILL.md)
- [Performance Optimization](file:///c:/Users/jigar\Downloads\portfolio-2026-master\portfolio-2026-master\.agent\skills\performance-optimization\SKILL.md)
- [Documentation Maintenance](file:///c:/Users/jigar\Downloads\portfolio-2026-master\portfolio-2026-master\.agent\skills\documentation-maintenance\SKILL.md)
