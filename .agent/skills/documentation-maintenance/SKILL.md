---
name: documentation-maintenance
description: Keep project documentation, PROJECT_CONTEXT.md, and changelogs strictly synchronized whenever features or components change.
---

# Documentation Maintenance Skill

## 1. Skill Purpose
Maintains complete accuracy and synchronization across the portfolio documentation suite whenever architectural shifts, component modifications, or new sections are introduced.

## 2. When to Activate
- Immediately following the completion of any feature, bug fix, or refactoring task.
- When new dependencies, assets, or scripts are added or updated.

## 3. Required Project Context
- [PROJECT_CONTEXT.md](file:///c:/Users/jigar/Downloads/portfolio-2026-master/portfolio-2026-master/PROJECT_CONTEXT.md)
- [docs/README.md](file:///c:/Users/jigar/Downloads/portfolio-2026-master/portfolio-2026-master/docs/README.md)
- [docs/CHANGELOG.md](file:///c:/Users/jigar/Downloads/portfolio-2026-master/portfolio-2026-master/docs/CHANGELOG.md)

## 4. Files to Inspect
- `docs/` Markdown files matching the affected domain.
- `PROJECT_CONTEXT.md`
- `docs/CHANGELOG.md`

## 5. Step-by-Step Workflow
1. Identify the files and components that were modified during the task.
2. Determine which documentation files need updates:
   - Component changes -> `docs/COMPONENT_DOCUMENTATION.md`
   - Design / Color changes -> `docs/DESIGN_SYSTEM.md`
   - Breakpoint / Layout changes -> `docs/RESPONSIVE_DESIGN.md`
   - Bug resolutions -> `docs/KNOWN_ISSUES.md`
   - New assets -> `docs/ASSET_DOCUMENTATION.md`
3. Update `PROJECT_CONTEXT.md` if high-level architecture or section structure changed.
4. Add an entry to `docs/CHANGELOG.md` under `[Unreleased]` or dated release section following Keep a Changelog conventions.
5. Verify that all Markdown file links remain valid.

## 6. Restrictions
- Do not add inaccurate, speculative, or obsolete information.
- Always maintain clickable `file:///` markdown links to relevant files.

## 7. Manual Verification Checklist
- [ ] Documentation reflects actual current source code.
- [ ] File paths and links are accurate.
- [ ] Changelog entry is concise and descriptive.

## 8. Expected Deliverables
Synchronized, accurate documentation updates across `docs/`, `PROJECT_CONTEXT.md`, and `CHANGELOG.md`.
