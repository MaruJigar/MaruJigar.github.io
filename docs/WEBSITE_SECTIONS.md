# Website Section Inventory & Architecture

The portfolio website is structured as a continuous vertical single-page presentation. Below is a detailed breakdown of each section.

---

## 1. Navbar & Header

- **Relevant File:** `src/components/Navbar.js`
- **Purpose:** Persistent top navigation, brand identity, and mobile drawer menu.
- **Content & Links:**
  - Logo: `JM` in bold display font with an accent dot (`#f5c842` transitioning to `#4f9cf9` on hover).
  - Navigation anchors: Work (`#projects`), About (`#about`), Experience (`#experience`), Skills (`#skills`), Contact (`#contact`).
- **Styling & Effects:**
  - Dynamic scroll listener triggers a frosted glass background (`bg-[#f8f8f6]/90 backdrop-blur-md border-b border-black/8 py-3`).
  - Active hover underline animation on navigation links via CSS pseudo-element `.nav-link::after`.
- **Responsive Behavior:**
  - Desktop: Horizontal flex link row.
  - Mobile (`< 768px`): Animated hamburger icon (rotates to 'X') toggling a smooth dropdown drawer (`max-h-80 py-6`).

---

## 2. Hero Section

- **Relevant File:** `src/components/Hero.js`
- **Purpose:** Immediate visual impact, personal introduction, and call-to-action buttons.
- **Content:**
  - Friendly greeting: "👋 Hi there, My name is Jigar Maru and I am a"
  - Primary headline (3 layers): "Project Manager", "& Software", "Analyst"
  - Sub-location: "based in Ahmedabad, Gujarat."
  - Action buttons: "View my work" (`#projects`) and "Hire me" (`#contact`).
- **Styling & Visual Stacking (3D Depth Effect):**
  - Text Line 1 (`Project Manager`): Solid `#111` fill positioned behind photograph (`z-10`).
  - Personal Photo (`public/photo.png`): Absolute anchored to section bottom center (`z-20`).
  - Text Lines 2 & 3 (`& Software Analyst`): Outlined text using `.hero-outline` (`-webkit-text-stroke: 2px #111; color: transparent`) layered in front of the photograph (`z-30`).
- **Interactive & Staggered Reveal:**
  - CSS staggered animation `.animate-fade-up` triggered via `useEffect` timeout sequence.

---

## 3. About Section

- **Relevant File:** `src/components/About.js`
- **Purpose:** Narrative biography, quantifiable career statistics, and academic credentials.
- **Content:**
  - Section marker: `01` background numeral and `About me` tracker.
  - Core philosophy: "I Manage & Develop Things That Ship".
  - Metrics grid:
    - 3+ Years Experience
    - 10+ Projects Managed
    - 2 Degrees Earned
    - 7.98 CGPA
  - Academic background:
    - M.C.A. — GLS University (2022 – 2024, 7.98 CGPA)
    - B.C.A. — Smt C.Z.M. Gosrani BCA College (2019 – 2022, 8.75 CGPA)
  - Career narrative: Highlights role at Santushti Infotech (Fiverr Pro), international cross-timezone coordination, and college awards ("Excellent Leader", "Student of the Year").
  - Resume link: `/resume.pdf` with animated arrow indicator.
- **Interactive Elements:**
  - Scroll-triggered reveal powered by `IntersectionObserver` observing `.reveal-item` elements.

---

## 4. Experience Section

- **Relevant File:** `src/components/Experience.js`
- **Purpose:** Detailed chronological employment history, project responsibilities, and achievements.
- **Content:**
  - Background typographic watermark: `Experience`.
  - Roles documented:
    1. **Project Manager** at Santushti Infotech Pvt. Ltd. (Fiverr Pro) — Sep 2024 – Present (Current)
    2. **Software Analyst & Project Manager** at BinTech Services — Dec 2023 – Jul 2024
  - Responsibilities: High-budget project leadership, multi-timezone delivery, software analysis, QA oversight, and cross-functional team coordination.
  - Achievement cards:
    - IT Event Management & CSR Trip (GLS University)
    - "Excellent Leader" & "Student of the Year" awards
    - Co-curricular activity certificates
    - C, C++, and Tally government-recognized certifications
- **Styling & Layout:**
  - High-contrast background container (`bg-[#f0f0ec]`).
  - Vertical timeline with connected dot markers (`bg-[#f5c842]` for active role).

---

## 5. Skills & Toolkit Section

- **Relevant File:** `src/components/Skills.js`
- **Purpose:** Categorized breakdown of tools, methodologies, and delivery performance metrics.
- **Content:**
  - 4 Category Cards:
    1. **Project Management:** ClickUp, Monday.com, Asana, Agile/Scrum, Risk Management, Stakeholder Mgmt, Timeline Planning, Budget Control.
    2. **Software Analysis:** Requirements Gathering, System Design, QA & Testing, UX Research, API Review, Documentation, Cross-platform Dev, AI/ML Projects.
    3. **Design & Productivity:** Adobe Photoshop, Illustrator, XD, Microsoft Office, Google Workspace, Notion, Slack, Zoom.
    4. **Tech Stack Awareness:** Full Tech Stack, React/Next.js, Node.js, Android/iOS, E-commerce, AI/ML Platforms, REST APIs, Cloud Deployment.
  - Delivery Reliability Metrics:
    - 98% On-Time Delivery
    - 95% Client Satisfaction
    - 100% Budget Adherence
- **Styling:**
  - High-contrast inverted dark mode card container (`bg-[#111] text-[#f8f8f6]`).
  - Interactive skill pills (`.skill-pill`) that invert fill color on hover.

---

## 6. Projects Showcase Section

- **Relevant File:** `src/components/Projects.js`
- **Purpose:** Interactive portfolio of delivered client and enterprise projects.
- **Content:**
  - Background marker: `02`.
  - Category filter tabs: `All`, `AI / Healthcare`, `Mobile App`, `Web Platform`, `E-Commerce`.
  - Featured projects list:
    1. **HealioScan:** Pancreatic Cancer detection AI/ML web platform ([https://healioscan.com/](https://healioscan.com/)).
    2. **Qera Bath Fittings:** Bath accessories coupon and marketing cross-platform app on Google Play Store ([https://play.google.com/store/apps/details?id=com.qerabathassets.app&hl=en_IN](https://play.google.com/store/apps/details?id=com.qerabathassets.app&hl=en_IN)).
    3. **Ambaji Temple:** Official temple website and administrative CMS panel ([https://ambajitemple.in](https://ambajitemple.in)).
    4. **Passport v3:** Android & iOS passport management application ([https://passportv3.io/](https://passportv3.io/)).
    5. **Gharsansar:** E-commerce web platform for home essentials ([https://gharsansar.shop/](https://gharsansar.shop/)).
    6. **Zynext Ventures:** Tech venture firm corporate presence ([https://www.zynextventures.com/](https://www.zynextventures.com/)).
    7. **IndiKnot – Fashion E-commerce Platform:** Headless commerce architecture combining a Next.js storefront with a customized Medusa.js v2 backend, fashion-specific product management, and production integrations for Stripe, Shiprocket, and Resend ([https://indiknot.com/](https://indiknot.com/)).
    8. **Vikas Marketing:** Multi-platform business management and sales automation application connecting manufacturers, distributors, sales representatives, and retailers with verified catalogue discovery, inventory management, and role-based access control. Unhosted internally without public external link.
    9. **Akshar Exports:** Corporate web platform for an agricultural commodities export business focused on international markets ([https://www.akshar-exports.com/](https://www.akshar-exports.com/)).
    10. **Rotaract Club of Sarvam:** Community and social impact organization web platform presenting youth leadership initiatives and community service ([https://rcsarvam.in/](https://rcsarvam.in/)).
    11. **PM Bullion Application:** Precious metals bullion trading and tracking web application developed with Flutter and deployed on Vercel ([https://pm-bullion-application.vercel.app/](https://pm-bullion-application.vercel.app/)).
- **Interactions & Visual Polish:**
  - Reactive category filtering using React state (`activeFilter`).
  - Project descriptions rendered directly under titles in light typographic weight.
  - Desktop hover preview card displaying high-resolution project cover art from Unsplash.
  - External link buttons opening verified destinations in a new tab securely (`target="_blank" rel="noopener noreferrer"`), with specialized Google Play Store iconography distinguishing mobile app store pages from web platforms.
  - Projects without verified public destinations (e.g. Vikas Marketing) remain free of external buttons.
  - Direct external link button to GitHub (`https://github.com/Marujigar`).

---

## 7. Contact Section

- **Relevant File:** `src/components/Contact.js`
- **Purpose:** Inbound client inquiry lead capture and direct communication channels.
- **Content:**
  - Hero headline: `Let's Work Together.`
  - Background marker: `03`.
  - Direct contact links:
    - Email: `jigarmaru31@gmail.com`
    - Phone: `+91 81411 55884`
    - LinkedIn: `linkedin.com/in/jigarmaru`
    - GitHub: `@Marujigar`
  - Availability pill: Animated green pulsing indicator ("Available for new projects").
  - Inquiry form: Name, Email, and Message text fields.
- **Interactive State Machine:**
  - Form state handling: Idle -> `sending` (displays animated SVG spinner) -> `sent` (displays confirmation state `✓ Message Sent!`).

---

## 8. Footer Section

- **Relevant File:** `src/components/Footer.js`
- **Purpose:** Closing brand mark, copyright timestamp, quick anchor links, and smooth scroll to top.
- **Content:**
  - Logo badge: `JM` with gold accent.
  - Quick anchors: Work, About, Skills, Contact.
  - Social profile links: GitHub & LinkedIn.
  - Dynamic copyright string utilizing `new Date().getFullYear()`.
  - "Back to top" button triggering `window.scrollTo({ top: 0, behavior: "smooth" })`.
