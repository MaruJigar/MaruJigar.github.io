# Project Overview: Jigar Maru Portfolio

## 1. Executive Summary

This project is a high-performance, single-page personal portfolio website for **Jigar Maru**, an experienced **Project Manager and Software Analyst** based in Ahmedabad/Jamnagar, Gujarat, India.

The website serves as an interactive resume and showcase of executive leadership in software delivery. It highlights successful deliveries across diverse domains—including AI/ML healthcare platforms (HealioScan), cross-platform mobile apps (Passport v3, Qera Bath Fittings), headless e-commerce platforms (IndiKnot, Gharsansar), B2B agricultural export platforms (Akshar Exports), bullion market applications, community web platforms (Rotaract Club of Sarvam), enterprise distribution & inventory ecosystems (Vikas Marketing), and corporate CMS solutions (Ambaji Temple, Zynext Ventures).

```mermaid
flowchart TD
    Site["Portfolio Website (Single Page)"]
    Hero["Hero Section (3D Depth Typography)"]
    About["About Section (Stats & Education)"]
    Exp["Experience Section (Timeline & Achievements)"]
    Skills["Skills Section (Interactive Categorized Toolkit)"]
    Projects["Projects Section (Filterable Showcase & Modal/Link)"]
    Contact["Contact Section (Interactive Lead Form)"]
    Footer["Footer (Quick Nav & Social Links)"]

    Site --> Hero
    Site --> About
    Site --> Exp
    Site --> Skills
    Site --> Projects
    Site --> Contact
    Site --> Footer
```

## 2. Core Identity & Personal Branding

- **Professional Identity:** Project Manager & Software Analyst
- **Owner:** Jigar Maru
- **Location references:** Ahmedabad, Gujarat (Hero line 123) / Jamnagar, Gujarat (Metadata line 37)
- **Primary Value Proposition:** Driving digital initiatives from inception to delivery on time and within budget, bridging cross-functional engineering teams and international stakeholders (US & India).
- **Key Metrics Highlighted:**
  - 3+ Years of Experience
  - 10+ Projects Managed
  - 2 Degrees Earned (M.C.A. & B.C.A.)
  - 7.98 MCA CGPA / 8.75 BCA CGPA
  - 98% On-Time Delivery Rate
  - 95% Client Satisfaction Rate
  - 100% Budget Adherence Rate

## 3. Scope & Architectural Boundaries

This project is strictly scoped as a **Frontend-Only Application**:

- **No Server-Side Business Logic:** No server-side API handlers, backend controllers, or microservices.
- **No Databases:** No SQL/NoSQL storage layer, ORM, or persistent backend queries.
- **No Authentication:** No user login, OAuth, sessions, or role management.
- **No External Paid APIs:** Client-side only interactions; external assets are limited to Unsplash image hosting.
- **No Automated Test Suites:** Kept lean without heavyweight testing frameworks (Jest, Cypress, Playwright) to prevent development friction.

## 4. Visual Aesthetics & Editorial Voice

The portfolio adopts an **editorial brutalist / modern typographic** aesthetic:
- **Off-White Warm Foundation:** `#f8f8f6` paired with obsidian `#111` typography.
- **Signature Yellow Accent:** `#f5c842` for badges, selection highlights, and subtle accents.
- **High-Impact Typographic Hierarchy:** Condensed uppercase headlines with `-webkit-text-stroke` outlined elements creating a 3D depth layer with personal photography.
- **Fine-Grain Texture:** Global SVG noise filter layer giving an editorial, printed tactile feel.
- **Fluid Micro-Interactions:** Custom canvas/DOM cursor tracking physics with trailing dots and interactive expand states.
