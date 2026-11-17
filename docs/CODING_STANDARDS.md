# Coding Standards & Conventions

## 1. JavaScript & React Guidelines

- **Next.js Directives:** Ensure client components include `"use client";` at the very top of the file when using React hooks (`useState`, `useEffect`, `useRef`).
- **Function Syntax:** Use modern standard ES6+ syntax (`export default function ComponentName()`).
- **No Premature Architecture:** Do not introduce Redux, Zustand, React Context, or external state managers when local component state (`useState`) is sufficient.
- **Component Organization:** Keep components modular and self-contained within `src/components/`.

## 2. Styling & CSS Conventions

- **Tailwind CSS v4:** Prefer utility classes over arbitrary ad-hoc inline styles.
- **CSS Custom Variables:** When defining theme colors or fonts, reference the custom CSS variables configured in `globals.css` (`var(--font-display)`, `var(--font-body)`, `var(--color-bg)`).
- **Transitions & Easing:** For smooth animations, maintain the established cubic bezier curve `cubic-bezier(0.23, 1, 0.32, 1)`.

## 3. Naming Conventions

- **Components:** PascalCase (e.g., `Navbar.js`, `ProjectRow.js`).
- **Data Collections / Arrays:** camelCase (e.g., `navLinks`, `skillCategories`, `experiences`, `projects`).
- **CSS Classes:** kebab-case for custom component utility classes (e.g., `hero-title`, `hero-outline`, `skill-pill`, `contact-input`).

## 4. Git Hygiene & Diff Rules

- **Minimal Diffs:** Modify only lines directly tied to the requested feature or fix.
- **No Accidental Formatting Commits:** Avoid whole-file reformatting that obscures functional changes.
- **Commit Messages:** Clear, descriptive commit messages adhering to Conventional Commits (e.g., `feat:`, `fix:`, `docs:`, `style:`).
