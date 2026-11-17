---
name: project-understanding
description: Rapidly analyze and understand the portfolio website structure, technology stack, design system, and component relationships.
---

# Project Understanding Skill

## 1. Skill Purpose
Provides an accelerated procedure to orient Antigravity inside the Jigar Maru portfolio codebase, locating relevant files, design tokens, and components without needing redundant user explanations.

## 2. When to Activate
- At the start of a new feature, inspection, or bug-fix session.
- When the user asks general architectural questions about how the portfolio operates.
- When identifying where specific content or styles live.

## 3. Required Project Context
- [PROJECT_CONTEXT.md](file:///c:/Users/jigar/Downloads/portfolio-2026-master/portfolio-2026-master/PROJECT_CONTEXT.md)
- [docs/WEBSITE_SECTIONS.md](file:///c:/Users/jigar/Downloads/portfolio-2026-master/portfolio-2026-master/docs/WEBSITE_SECTIONS.md)
- [docs/DESIGN_SYSTEM.md](file:///c:/Users/jigar/Downloads/portfolio-2026-master/portfolio-2026-master/docs/DESIGN_SYSTEM.md)

## 4. Key Files to Inspect
- `src/app/page.js` — Section composition and layout order.
- `src/app/globals.css` — CSS variables, `@theme`, keyframes, and utilities.
- `src/app/layout.js` — Fonts, metadata, and body classes.
- `package.json` — Dependencies and scripts.

## 5. Step-by-Step Workflow
1. Read `PROJECT_CONTEXT.md` to review the current architectural state.
2. If working on a specific section, locate the corresponding file in `src/components/`:
   - Navigation: `Navbar.js`
   - Hero / Headline / Photo: `Hero.js`
   - Bio / Stats / Education: `About.js`
   - Career Timeline / Certifications: `Experience.js`
   - Skills Toolkit / Metrics: `Skills.js`
   - Project Showcase / Filter tabs: `Projects.js`
   - Contact Form / Social Links: `Contact.js`
   - Footer / Back to top: `Footer.js`
   - Custom Cursor: `Cursor.js`
3. Inspect the component's imports, local state, and CSS class tokens.
4. Formulate the response or action plan using the established naming and design conventions.

## 6. Restrictions
- Do not modify files during orientation.
- Do not suggest backend, API, or automated test setups.

## 7. Manual Verification Checklist
- [ ] Correct component file identified.
- [ ] Design tokens verified against `globals.css`.
- [ ] No extraneous dependencies required.

## 8. Expected Deliverables
A clear architectural summary or exact file path reference to begin implementation.
