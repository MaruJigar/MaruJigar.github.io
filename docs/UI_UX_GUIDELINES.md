# UI / UX Guidelines & Editorial Standards

## 1. Editorial Voice & Personality

- **Tone:** Confident, executive, disciplined, results-oriented, yet warm and approachable.
- **Perspective:** First-person narrative ("I Manage & Develop Things That Ship", "My name is Jigar Maru").
- **Key Themes:** Reliability, high-budget cross-functional delivery, international stakeholder alignment, and software systems excellence.

## 2. Visual Hierarchy Principles

1. **Monospaced / Condensed Impact:** Use Barlow Condensed (`var(--font-display)`) in uppercase for major headings and milestones.
2. **Breathing Room:** Maintain high section padding (`py-28 md:py-40`) to convey quality and prevent visual clutter.
3. **Contrast Dynamics:** Seamlessly alternate between warm light canvases (`#f8f8f6`, `#f0f0ec`) and high-impact obsidian dark containers (`#111111`) in the Skills and Footer sections.
4. **Subtle Depth:** Employ 3D text sandwiching, text stroke outlines, and noise textures rather than heavy drop shadows.

## 3. Accessibility & Usability Standards

- **Interactive Targets:** Ensure all buttons and touch targets meet minimum accessible dimensions (minimum 44x44px padding on mobile).
- **Text Legibility:** Outlined text on mobile must maintain at least `1.5px` stroke thickness to remain legible on mobile displays.
- **Reduced Motion:** If introducing high-motion elements, provide fallbacks respecting `prefers-reduced-motion`.
- **Contrast Ratios:** Ensure light gray metadata text maintains acceptable contrast against `#f8f8f6`.
