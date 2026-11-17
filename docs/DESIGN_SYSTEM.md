# Design System Specification

## 1. Color System

The website relies on a strict high-contrast, editorial palette defined in `src/app/globals.css`:

```css
@theme {
  --color-accent: #f5c842;
  --color-accent-blue: #4f9cf9;
  --color-bg: #f8f8f6;
  --color-text: #111;
}
```

### Color Palette Reference

| Token / Color | Hex Code | Purpose & Usage |
| :--- | :--- | :--- |
| **Primary Background** | `#f8f8f6` | Warm off-white canvas used across page body, hero, about, projects, contact. |
| **Secondary Background** | `#f0f0ec` | Neutral soft gray canvas used for the Experience section and timeline. |
| **Dark Theme Canvas** | `#111111` | Obsidian black background used for the Skills section and Footer. |
| **Primary Typography** | `#111111` | Primary text color for headlines, titles, and body paragraphs. |
| **Primary Accent Gold** | `#f5c842` | Hero highlights, active timeline dots, badge backgrounds, and text selection. |
| **Secondary Accent Blue**| `#4f9cf9` | Logo hover micro-transition state. |
| **Muted Text Low** | `rgba(17, 17, 17, 0.4)` | Sub-headings, category markers, and tracking lines. |
| **Muted Text Minimal**| `rgba(0, 0, 0, 0.04)` | Monumental background section watermark numbers (`.section-num`). |
| **Border Soft** | `rgba(17, 17, 17, 0.1)` | Section dividing rules and list item borders. |

## 2. Typography System

Typography is driven by Google Fonts loaded in `src/app/layout.js`:

| CSS Variable | Font Family | Intended Usage |
| :--- | :--- | :--- |
| `--font-display` | **Barlow Condensed** (700, 800, 900) | Big hero typography, section watermarks, section numerals, and statistics. |
| `--font-body` | **Figtree** (300, 400, 500, 600) | Long-form biographical copy, list items, and form labels. |
| `--font-barlow` | **Barlow** (100–900) | Complementary structural typography. |
| `--font-geist-sans`| **Geist** | Fallback system sans-serif font. |
| `--font-geist-mono`| **Geist Mono** | Fallback monospace font. |

### Typography Scale & Hierarchy

- **Hero Title (`.hero-title`):** `font-weight: 900; line-height: 0.88; letter-spacing: -0.02em; text-transform: uppercase;`
- **Fluid Hero Font Size:** `clamp(36px, min(18dvh, 14vw), 220px)`
- **Section Headings:** `clamp(48px, 6vw, 90px)`
- **Contact Big Display:** `clamp(60px, 10vw, 150px)`
- **Section Watermark Numbers (`.section-num`):** `clamp(100px, 15vw, 180px)`
- **Stats Numbers:** `clamp(36px, 4vw, 56px)`
- **Body Text:** `1rem (16px)` to `1.25rem (20px)` with `font-weight: 300` (light) and `leading-relaxed`.

## 3. Spacing, Containers & Layout Scale

- **Max Container Width:** `max-w-[1400px]` centered horizontally (`mx-auto`).
- **Standard Horizontal Padding:** `px-6 md:px-12` across all sections.
- **Section Vertical Rhythm:** `py-28 md:py-40` providing spacious editorial breathing room.
- **Divider Accents (`.hr-accent`):** `height: 1.5px; background: linear-gradient(to right, #111 40%, transparent 100%);`

## 4. UI Components & Micro-Interactions

### Button Styles
- **Primary Pill:** `bg-[#111] text-[#f8f8f6] font-medium rounded-full hover:bg-[#333] transition-all duration-300`
- **Secondary Outlined Pill:** `border border-[#111] text-[#111] font-medium rounded-full hover:bg-[#111] hover:text-[#f8f8f6] transition-all duration-300`

### Interactive Tags & Pills
- **Skill Pill (`.skill-pill`):** Inverts from outlined white/black to solid `#111` on hover.
- **Category Filter Tabs:** Toggle from `border border-[#111]/20` to solid `bg-[#111] text-[#f8f8f6]` on click.

### Outline Stroke Typography (`.hero-outline`)
- Desktop: `-webkit-text-stroke: 2px #111; color: transparent;`
- Mobile (`max-width: 768px`): `-webkit-text-stroke: 1.5px #111; color: transparent;`

### Contact Inputs (`.contact-input`)
- Underlined minimalist inputs without box borders:
  ```css
  .contact-input {
    background: transparent;
    border: none;
    outline: none;
    width: 100%;
    padding: 0.75rem 0;
    border-bottom: 1.5px solid rgba(17, 17, 17, 0.2);
    transition: border-color 0.3s ease;
  }
  .contact-input:focus {
    border-color: #111;
  }
  ```
