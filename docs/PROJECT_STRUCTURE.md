# Project Directory & File Structure

## 1. Directory Tree

```text
portfolio-2026-master/
│
├── .agent/                             # Antigravity agent configuration
│   ├── rules/                          # Strict operational guidelines
│   │   ├── global.md                   # Core development & boundary rules
│   │   ├── project-context.md          # Architectural context reading requirements
│   │   ├── frontend-development.md     # Frontend-only scope constraints
│   │   ├── design-system.md            # Color, typography, spacing preservation
│   │   ├── responsive-design.md        # Responsive layout & touch criteria
│   │   └── code-quality.md             # Clean code, minimal diff, Git hygiene
│   └── skills/                         # Antigravity procedural workflows
│       ├── project-understanding/SKILL.md
│       ├── feature-development/SKILL.md
│       ├── ui-ux-improvement/SKILL.md
│       ├── responsive-development/SKILL.md
│       ├── component-development/SKILL.md
│       ├── bug-investigation/SKILL.md
│       ├── code-refactoring/SKILL.md
│       ├── seo-optimization/SKILL.md
│       ├── performance-optimization/SKILL.md
│       └── documentation-maintenance/SKILL.md
│
├── docs/                               # Comprehensive project documentation
│   ├── README.md                       # Documentation index and quick links
│   ├── PROJECT_OVERVIEW.md             # Project goals, identity, and branding
│   ├── TECHNOLOGY_STACK.md             # Stack specs (Next.js 16, React 19, Tailwind v4)
│   ├── PROJECT_STRUCTURE.md            # Directory and file organization (this file)
│   ├── WEBSITE_SECTIONS.md             # In-depth breakdown of all 7 sections
│   ├── COMPONENT_DOCUMENTATION.md      # React components, props, hooks, lifecycle
│   ├── DESIGN_SYSTEM.md                # Colors, fonts, spacing, shadows, micro-states
│   ├── RESPONSIVE_DESIGN.md            # Breakpoints, fluid typography, mobile behavior
│   ├── ASSET_DOCUMENTATION.md          # Images, icons, static files, Unsplash patterns
│   ├── ANIMATIONS_AND_INTERACTIONS.md  # Cursor physics, noise filter, keyframes
│   ├── SEO_AND_METADATA.md             # Meta tags, OpenGraph, semantic markup
│   ├── DEVELOPMENT_GUIDE.md            # Setup, dev workflow, build verification
│   ├── CODING_STANDARDS.md             # JavaScript, CSS, naming, Git standards
│   ├── UI_UX_GUIDELINES.md             # Editorial tone, design guidelines, accessibility
│   ├── KNOWN_ISSUES.md                 # Detected visual/functional bugs & missing assets
│   ├── IMPROVEMENT_ROADMAP.md          # Phased improvement initiatives
│   └── CHANGELOG.md                    # Record of changes and migrations
│
├── public/                             # Public static assets
│   ├── file.svg                        # Default template icon
│   ├── globe.svg                       # Default template icon
│   ├── next.svg                        # Next.js brand vector
│   ├── photo.png                       # Primary portrait photograph (227 KB)
│   ├── vercel.svg                      # Vercel brand vector
│   └── window.svg                      # Default template icon
│
├── src/                                # Application source code
│   ├── app/                            # Next.js App Router root
│   │   ├── favicon.ico                 # Application browser favicon
│   │   ├── globals.css                 # Global CSS, theme tokens, animations, noise
│   │   ├── layout.js                   # Root layout, Google Fonts, dev tools
│   │   └── page.js                     # Root client page orchestrating sections
│   │
│   └── components/                     # Modular React UI components
│       ├── About.js                    # Bio, stats grid, and education timeline
│       ├── Contact.js                  # Direct info, form state, and interactive submit
│       ├── Cursor.js                   # Trailing custom physics cursor with portal
│       ├── Experience.js               # Career timeline, tags, and achievement cards
│       ├── Footer.js                   # Navigation links, copyright, back to top
│       ├── Hero.js                     # 3D depth typography, photo, and CTA buttons
│       ├── Navbar.js                   # Scrolled blur header and mobile drawer toggle
│       ├── Projects.js                 # Filterable showcase with hover preview
│       └── Skills.js                   # 4-column categorized toolkit and metrics
│
├── .gitignore                          # Git exclusion rules
├── AGENTS.md                           # Universal agent operational handbook
├── eslint.config.mjs                   # ESLint 9 configuration
├── GEMINI.md                           # Gemini & Antigravity instruction context
├── jsconfig.json                       # Module path aliasing (`@/* -> ./src/*`)
├── next.config.mjs                     # Next.js compiler & remote image configuration
├── package-lock.json                   # Dependency lockfile
├── package.json                        # Manifest & script declarations
├── postcss.config.mjs                  # PostCSS Tailwind CSS v4 pipeline
├── PROJECT_CONTEXT.md                  # Central knowledge base for Antigravity
└── README.md                           # Project landing guide
```

## 2. Path Aliases (`jsconfig.json`)

Module resolution is standardized via:
```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```
All component imports inside `src/app/page.js` consume components through `@/components/*`.

## 3. Application Execution Flow

```mermaid
sequenceDiagram
    autonumber
    actor User as Browser / Visitor
    participant Layout as RootLayout (src/app/layout.js)
    participant Page as Home Page (src/app/page.js)
    participant Cursor as Cursor Component
    participant Nav as Navbar Component
    participant Sections as Content Sections (Hero, About, Exp, Skills, Proj, Contact, Footer)

    User->>Layout: Initial HTTP GET request
    Layout->>Layout: Load Google Fonts (Barlow, Figtree, Geist)
    Layout->>Layout: Mount globals.css (Theme tokens & noise)
    Layout->>Page: Render children inside body
    Page->>Cursor: Mount physics cursor (Portals to body)
    Page->>Nav: Mount fixed navigation bar
    Page->>Sections: Sequentially render UI sections
    Sections->>User: Interactive single-page presentation ready
```
