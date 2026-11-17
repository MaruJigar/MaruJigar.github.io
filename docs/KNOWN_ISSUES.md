# Known Issues & Observations

During the comprehensive repository inspection, the following issues, inconsistencies, and technical debt were identified:

## 1. Missing Assets

- **Missing `public/resume.pdf`:**
  - In `src/components/About.js` (line 202), the "Download Resume" link points to `/resume.pdf`.
  - The file does not exist in `public/`. Clicking the link results in a 404 error.

## 2. Copy & Location Inconsistencies

- **Location Mismatch:**
  - `src/app/layout.js` (line 37): Metadata describes Jigar Maru as based in **Jamnagar, Gujarat**.
  - `src/components/Hero.js` (line 123): Hero copy states "based in **Ahmedabad, Gujarat**."
  - `src/components/Experience.js` (line 11, 25, 39): Lists Ahmedabad for recent jobs and Jamnagar for earlier academic roles.
  - *Recommendation:* Standardize to "Ahmedabad, Gujarat" or clarify "Ahmedabad / Jamnagar, Gujarat".

## 3. Visual & Styling Bugs

- **Global Cursor Override:**
  - `src/app/globals.css` lines 214–218 apply:
    ```css
    *, *::before, *::after {
      cursor: none !important;
    }
    ```
  - While line 226 restores `cursor: auto !important` for `max-width: 768px`, on desktops if JavaScript fails, loads slowly, or if `Cursor.js` is unmounted, the user has no visible mouse pointer. A CSS fallback or non-forced cursor approach is recommended.
- **Unused Font Variables in Tailwind Config:**
  - `src/app/layout.js` injects `--font-geist-sans` and `--font-geist-mono`, but they are not mapped in `globals.css` `@theme` block or actively referenced in components.

## 4. Code & Asset Hygiene

- **Unused Bootstrap SVG Assets:**
  - `public/file.svg`, `public/globe.svg`, `public/next.svg`, `public/vercel.svg`, and `public/window.svg` remain from the initial `create-next-app` scaffolding and are not used anywhere in the portfolio.
- **Commented-out Code:**
  - `src/components/Hero.js` lines 148–160: Marquee ticker strip is commented out.
  - `src/components/Navbar.js` lines 56–63: Desktop direct mail CTA is commented out.
  - `src/components/Experience.js` lines 35–48: "Lab In-charge" role is commented out.
- **Form Submission Configured:**
  - `src/components/Contact.js`: The contact form is configured to send emails directly to `jigarmaru31@gmail.com` via FormSubmit with automatic direct mail client (`mailto:`) fallback.
- **ESLint Warning on Image Tag:**
  - `src/components/Projects.js` line 292 uses standard `<img>` with an eslint-disable comment (`// eslint-disable-next-line @next/next/no-img-element`) instead of Next.js `<Image />`.
