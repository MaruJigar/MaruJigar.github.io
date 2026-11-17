# Responsive Design & Multi-Device Behavior

## 1. Breakpoint Hierarchy

The portfolio follows Tailwind CSS breakpoint conventions:

| Breakpoint | Min-Width | Target Devices | Layout Behavior |
| :--- | :--- | :--- | :--- |
| **Default (Mobile)** | `< 640px` | Smart phones (iPhone, Pixel, Galaxy) | Single-column stack, mobile hamburger menu, system cursor. |
| **sm** | `640px` | Large phones, small phablets | 2-column grid in Skills cards. |
| **md** | `768px` | Tablets, iPads | Desktop horizontal navbar, custom physics cursor enabled, 2-column About/Experience. |
| **lg** | `1024px` | Laptops, small desktop monitors | 4-column Skills toolkit grid, expanded floating project hover preview. |
| **xl / 2xl** | `1280px+` | Desktop workstations | Centered max container (`1400px`) with full fluid margins (`px-12`). |

## 2. Dynamic Viewport Scaling (`clamp`)

To prevent text clipping or horizontal layout breaking on variable screen sizes, the application utilizes CSS `clamp()` expressions throughout:

- **Hero Primary Heading:** `clamp(36px, min(18dvh, 14vw), 220px)`
- **Hero Photo Dimensions:**
  - Width: `clamp(200px, 30vw, 480px)`
  - Height: `clamp(300px, 78dvh, 780px)`
- **Hero CTA Padding & Typography:**
  - Font Size: `clamp(11px, 1.4vh, 14px)`
  - Padding: `clamp(8px, 1.2vh, 12px) clamp(16px, 2vw, 24px)`
- **Section Titles:** `clamp(48px, 6vw, 90px)`
- **Watermark Section Numbers:** `clamp(100px, 15vw, 180px)`
- **Stats Numerals:** `clamp(36px, 4vw, 56px)`

## 3. Mobile vs. Desktop Specific Adaptations

### 1. Cursor Handling
- **Desktop (`> 768px`):** Native browser cursor is suppressed (`cursor: none !important`), replaced by dynamic trailing canvas/DOM physics cursor (`Cursor.js`).
- **Mobile (`<= 768px`):** Custom cursor is unmounted (`isDesktop === false`) and native cursor is explicitly restored via CSS media query:
  ```css
  @media (max-width: 768px) {
    *, *::before, *::after {
      cursor: auto !important;
    }
    body {
      cursor: auto;
    }
  }
  ```

### 2. Navigation Architecture
- **Desktop:** Horizontal link list with hover underlines.
- **Mobile:** Animated 3-line hamburger morphing to 'X' icon. The menu expands from `max-h-0` to `max-h-80` with a smooth transition and backdrop blur.

### 3. Hero Layout Stacking
- **Desktop:** 3D sandwich structure: Solid "Project Manager" behind photo (`z-10`), photo in middle (`z-20`), outlined "& Software Analyst" in front (`z-30`).
- **Mobile:** Outlined text stroke is softened from `2px` to `1.5px` (`-webkit-text-stroke: 1.5px #111`) to prevent thin illegible lines on high-DPI screens.

### 4. Horizontal Overflow Prevention
- Both `html` and `body` enforce `overflow-x: hidden;` in `globals.css`.
- Hero section specifies `overflow: hidden; height: 100dvh;` to handle modern mobile browser navigation bar collapse.
