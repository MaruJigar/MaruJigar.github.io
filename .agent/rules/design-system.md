# Rule 4: Design System Preservation

## Scope
Applies to any task touching layout, typography, colors, animations, or styling tokens.

## Directives

1. **Adhere to the Palette:**
   - Canvas: `#f8f8f6` (warm off-white), `#f0f0ec` (neutral gray), `#111` (obsidian dark).
   - Accents: `#f5c842` (primary yellow), `#4f9cf9` (secondary hover blue).
   - Do NOT introduce arbitrary rainbow colors, bright gradients, or external UI themes.
2. **Respect Font Hierarchy:**
   - Display Headings & Stats: `var(--font-display)` (Barlow Condensed, weights 700-900, uppercase).
   - Body & Descriptions: `var(--font-body)` (Figtree, weights 300-600, light/medium).
3. **Preserve Section Spacing:**
   - Maintain the standard section padding of `py-28 md:py-40` and container width `max-w-[1400px] mx-auto px-6 md:px-12`.
4. **Outlined Typography Effect:**
   - When using text stroke outlines, reuse `.hero-outline` (`-webkit-text-stroke: 2px #111` on desktop, `1.5px` on mobile).
5. **No Heavy Component Libraries:**
   - Do not install Shadcn, Material UI, Chakra, Ant Design, or Bootstrap. Build cleanly with Tailwind CSS v4.
