# Component Technical Documentation

This document specifies the technical details of all React components located in `src/components/` and `src/app/`.

---

## 1. RootLayout (`src/app/layout.js`)

- **Component Type:** Server Component (Layout wrapper).
- **Props:** `{ children: React.ReactNode }`
- **Dependencies:** `next/font/google` (`Geist`, `Geist_Mono`, `Barlow`, `Barlow_Condensed`, `Figtree`), `agentation` (`Agentation`).
- **Functionality:**
  - Injects Google Font CSS custom variables into the `<body>` element.
  - Configures global static metadata (`title`, `description`).
  - Conditionally renders `<Agentation />` dev tools when `process.env.NODE_ENV === "development"`.

---

## 2. Home Page (`src/app/page.js`)

- **Component Type:** Client Component (`"use client"`).
- **Props:** None.
- **Children Structure:**
  - `<Cursor />`
  - `<Navbar />`
  - `<Hero />`
  - `<About />`
  - `<Experience />`
  - `<Skills />`
  - `<Projects />`
  - `<Contact />`
  - `<Footer />`
- **Root Element:** `<main className="noise">` wrapping all sections with the ambient SVG grain texture.

---

## 3. Navbar (`src/components/Navbar.js`)

- **Component Type:** Client Component (`"use client"`).
- **State:**
  - `scrolled: boolean` — Tracks whether viewport has scrolled past 30px (`window.scrollY > 30`).
  - `menuOpen: boolean` — Toggles mobile menu drawer expansion.
- **Lifecycle / Hooks:**
  - `useEffect` attaching a passive `scroll` event listener to `window`.
- **Key Methods / Handlers:**
  - `setMenuOpen(!menuOpen)` on mobile menu button toggle.
  - `onClick={() => setMenuOpen(false)}` on mobile link navigation.

---

## 4. Hero (`src/components/Hero.js`)

- **Component Type:** Client Component (`"use client"`).
- **State:** None.
- **Refs:** `heroRef: useRef(null)` pointing to the root `<section>`.
- **Lifecycle / Hooks:**
  - `useEffect` querying `.opacity-0-init` elements within `heroRef` and triggering `animate-fade-up` sequentially with a 120ms multiplier.
- **Key Subcomponents / Elements:**
  - `next/image` rendering `/photo.png` with priority loading, responsive sizes `(max-width: 768px) 200px, 30vw`, and object-bottom anchoring.

---

## 5. About (`src/components/About.js`)

- **Component Type:** Client Component (`"use client"`).
- **State:** None.
- **Refs:** `ref: useRef(null)` pointing to the root `<section>`.
- **Lifecycle / Hooks:**
  - `useEffect` instantiating an `IntersectionObserver` (threshold: 0.15) to trigger `.reveal-item` cascade when the section enters viewport, automatically disconnecting on cleanup.
- **Data Collections:**
  - `stats`: Array of `{ num, label }`.
  - `education`: Array of `{ degree, institution, period, cgpa }`.

---

## 6. Experience (`src/components/Experience.js`)

- **Component Type:** Client Component (`"use client"`).
- **State:** None.
- **Refs:** `ref: useRef(null)` pointing to the root `<section>`.
- **Lifecycle / Hooks:**
  - `IntersectionObserver` (threshold: 0.1) animating `.exp-reveal` items.
- **Data Collections:**
  - `experiences`: Array of `{ id, role, company, location, period, current, description, tags }`.
  - Achievements grid mapping Lucide icons (`GraduationCap`, `Trophy`, `Award`, `ScrollText`).

---

## 7. Skills (`src/components/Skills.js`)

- **Component Type:** Client Component (`"use client"`).
- **State:** None.
- **Refs:** `ref: useRef(null)` pointing to the root `<section>`.
- **Lifecycle / Hooks:**
  - `IntersectionObserver` (threshold: 0.1) animating `.skill-reveal` items with an 80ms cascade delay.
- **Data Collections:**
  - `skillCategories`: Array of `{ title, Icon, skills }` defining 4 distinct domains.
  - Metrics row mapping delivery rates.

---

## 8. Projects (`src/components/Projects.js`)

- **Component Type:** Client Component (`"use client"`).
- **State:**
  - `activeFilter: string` — Current category filter tab (defaults to `"All"`).
  - `headerRevealed: boolean` — Tracks whether parent section has been revealed by the IntersectionObserver.
- **Child Component: `ProjectRow`**
  - **Props:** `{ project: Object, index: number, revealed: boolean }`
  - **State:** `hovered: boolean` — Toggles visibility of the desktop floating image preview card.
  - **Refs:** `rowRef: useRef(null)`.
  - **Behavior:** Dynamically animates into view when parent `revealed` becomes true, or immediately on filter change. Displays title, tags, description, category type, and verified external action link button with hover preview imagery.
- **Data Collections:**
  - `projects`: Array of 11 project objects including HealioScan, Qera Bath Fittings, Ambaji Temple, Passport v3, Gharsansar, Zynext Ventures, IndiKnot, Vikas Marketing, Akshar Exports, Rotaract Club of Sarvam, and PM Bullion Application.

---

## 9. Contact (`src/components/Contact.js`)

- **Component Type:** Client Component (`"use client"`).
- **State:**
  - `form: { name: string, email: string, message: string }`.
  - `status: null | 'sending' | 'sent' | 'error'`.
- **Lifecycle / Hooks:**
  - `IntersectionObserver` (threshold: 0.1) animating `.contact-reveal` form items.
- **Form Handlers:**
  - `handleSubmit(e)`: Prevents default submission, sets status to `'sending'`, triggers a 1500ms mock delivery timer, sets status to `'sent'`, and resets the form inputs.

---

## 10. Footer (`src/components/Footer.js`)

- **Component Type:** Client Component (`"use client"`).
- **Props:** None.
- **Methods:**
  - `window.scrollTo({ top: 0, behavior: "smooth" })` bound to the "Back to top" action.
  - Dynamic copyright calculation via `new Date().getFullYear()`.

---

## 11. Cursor (`src/components/Cursor.js`)

- **Component Type:** Client Component (`"use client"`).
- **State:**
  - `mounted: boolean` (SSR hydration guard).
  - `isDesktop: boolean` (`window.innerWidth > 768`).
  - `hovering: boolean` (element hover detection).
  - `clicking: boolean` (mousedown/mouseup detection).
  - `visible: boolean` (pointer enter/leave tracking).
  - `label: string` (retrieved from `data-cursor` attribute).
- **Lifecycle & RAF Physics Loop:**
  - Tracks mouse coordinates `clientX` and `clientY`.
  - Maintains 8 trailing dot coordinates calculated via linear interpolation (lerp factors `0.25` and `0.35`).
  - Uses `createPortal` to attach cursor markup directly to `document.body`.
  - Self-disables on screens `<= 768px` to guarantee standard mobile touch behavior.
