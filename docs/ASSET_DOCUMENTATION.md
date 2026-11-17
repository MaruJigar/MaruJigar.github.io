# Asset Documentation & Management

## 1. Static Assets (`public/`)

### Personal Assets
| File Name | File Size | Description & Usage |
| :--- | :--- | :--- |
| **`photo.png`** | 227 KB | The primary personal portrait of Jigar Maru used in `src/components/Hero.js`. High-resolution PNG with transparent background. **Must not be modified, replaced, or deleted without explicit user authorization.** |

### Project Mockup Assets
All 11 active project entries in `src/components/Projects.js` reference high-fidelity visual mockups located directly in `public/`:

| Project ID | Project Name | Image File Name | Format | Context / Subject |
| :---: | :--- | :--- | :---: | :--- |
| **01** | HealioScan | `HealioScan PAMLEE™ Device Mockup.png` | PNG | Pancreatic cancer detection AI/ML web platform & PAMLEE™ device mockup |
| **02** | Qera Bath Fittings | `Qera Bath Asset Rewards App Poster.png` | PNG | Bath fittings contractor rewards & loyalty mobile application poster |
| **03** | Ambaji Temple | `Ambaji Mohanthal Prasad Website Mockup.png` | PNG | Official Mohanthal Prasad booking & temple management web platform |
| **04** | Passport v3 | `Portl Dubai Experiences Showcase.png` | PNG | Portl Dubai social discovery & events passport mobile app |
| **05** | Gharsansar | `GHAR SANSAR E-Commerce Mockup.png` | PNG | Multi-vendor home & living e-commerce marketplace storefront |
| **06** | Zynext Ventures | `Zynext Ventures Futuristic Website Mockup.png` | PNG | Futuristic corporate venture studio & technology consulting portal |
| **07** | IndiKnot | `INDIKNOT Editorial Shop on Laptop.png` | PNG | Headless direct-to-consumer fashion e-commerce storefront on laptop |
| **08** | Vikas Marketing | `vikas marketing.png` | PNG | Mobile business management & inventory application interface |
| **09** | Akshar Exports | `akshar-exports.png` | PNG | B2B international agricultural export & commodities catalogue |
| **10** | Rotaract Club of Sarvam | `rotaract-sarvam.png` | PNG | Youth leadership, community initiatives & Rotaract event portal |
| **11** | PM Bullion Application | `PM Jewellers App Showcase.png` | PNG | Live bullion rates, market charting & gold trading app showcase |

### Template Assets (Bootstrap Defaults)
| File Name | File Size | Status |
| :--- | :--- | :--- |
| **`file.svg`** | 391 B | Standard template icon from Next.js bootstrap. Unused in production UI. |
| **`globe.svg`** | 1,035 B | Standard template icon from Next.js bootstrap. Unused in production UI. |
| **`next.svg`** | 1,375 B | Next.js logo vector from bootstrap. Unused in production UI. |
| **`vercel.svg`** | 128 B | Vercel triangular brand mark. Unused in production UI. |
| **`window.svg`** | 385 B | Standard template icon from Next.js bootstrap. Unused in production UI. |

---

## 2. Remote Image Patterns

Configured in `next.config.mjs`:
```javascript
images: {
  remotePatterns: [
    {
      protocol: "https",
      hostname: "images.unsplash.com",
    },
  ],
}
```

*Note: As of November 2026, all active portfolio projects have been migrated from external Unsplash placeholders to authentic static assets in `public/`. Remote pattern configuration is retained in `next.config.mjs` for future external asset support.*

---

## 3. UI Iconography

All functional interface icons are imported from `lucide-react`:
- `GraduationCap` — Education milestones
- `Trophy` — Awards & recognition
- `Award` — Co-curricular achievement certificates
- `ScrollText` — Technical course certifications
- `ClipboardList` — Project management domain
- `SearchCode` — Software analysis domain
- `Palette` — Design & productivity domain
- `Layers` — Tech stack domain
- `ExternalLink` / `ArrowUpRight` — Web project destinations
- Google Play Store SVG icon — Android application distribution

---

## 4. Asset Safeguards & Usage Rules

1. **Personal Photographs:** `photo.png` must preserve its bottom-center alignment and aspect ratio. Do not apply filters that distort skin tone.
2. **Local Mockup Integrity:** Project images must remain in `public/` and be referenced with leading slashes (e.g., `/akshar-exports.png`). Sizing must adhere to `aspect-video` (16:9) with `object-cover` to prevent distortion.
3. **Missing Asset Notice:** The "Download Resume" link in `src/components/About.js` references `/resume.pdf`, which is currently absent from `public/`. Adding `public/resume.pdf` is planned.
4. **Template Cleanup:** `file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, and `window.svg` may be safely archived or removed in a future cleanup cycle as they are not referenced in source code.
