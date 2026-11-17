# Animations, Transitions & Interaction Architecture

## 1. Custom Physics Cursor System

Located in `src/components/Cursor.js`:

```mermaid
flowchart LR
    Pointer[Mouse Move Event] --> Direct[Direct Cursor Dot: clientX, clientY]
    Pointer --> Physics[Physics RAF Loop: requestAnimationFrame]
    Physics --> Trailing[8 Trailing Dots: Linear Interpolation lerp]
    Hover[Hover over a or button] --> Expand[Expand to 64px circle with mixBlendMode: difference]
```

- **Direct Dot:** Directly translates with zero lag (`cursorRef.current.style.transform = translate(x, y)`).
- **Trailing Dots:** 8 interconnected dots calculated using linear interpolation:
  - First dot follows mouse at factor `0.25`.
  - Subsequent dots follow preceding dot at factor `0.35`.
  - Scaled progressively smaller from `10px` down to `3px` with tapering opacity.
- **Micro-Interaction States:**
  - Default: `14px` diameter.
  - Hovering interactive element: Scales to `64px` with `mix-blend-mode: difference`, revealing data-cursor label if present.
  - Clicking: Shrinks to `8px` punch.

## 2. Global Texture Noise Layer

Implemented in `src/app/globals.css` via `.noise::before`:
```css
.noise::before {
  content: "";
  position: fixed;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
  pointer-events: none;
  z-index: 9997;
  opacity: 0.5;
}
```
Provides an editorial, printed tactile feel without degrading DOM render speeds or capturing pointer events.

## 3. Keyframe Animations

Defined in `src/app/globals.css`:

### 1. `fadeUp`
- **Class:** `.animate-fade-up`
- **Duration/Easing:** `0.8s cubic-bezier(0.23, 1, 0.32, 1) forwards`
- **Behavior:** Smoothly lifts elements from `translateY(40px)` and `opacity: 0` to `translateY(0)` and `opacity: 1`. Used for hero staggered sequence.

### 2. `marquee`
- **Class:** `.marquee-track`
- **Duration/Easing:** `18s linear infinite`
- **Behavior:** Translates marquee ticker horizontally by `-50%`. Pauses on `:hover`.

### 3. `scrollPulse`
- **Class:** `.scroll-dot`
- **Duration/Easing:** `1.5s ease infinite`
- **Behavior:** Oscillates scroll helper dot downwards by `8px` with opacity pulsing between `1` and `0.4`.

## 4. Scroll-Triggered Reveal Animations (`IntersectionObserver`)

Every content section incorporates an independent, lightweight `IntersectionObserver`:
- **About (`src/components/About.js`):** Threshold `0.15`, cascades `.reveal-item` elements with `i * 100ms` delay.
- **Experience (`src/components/Experience.js`):** Threshold `0.1`, cascades `.exp-reveal` elements with `i * 120ms` delay.
- **Skills (`src/components/Skills.js`):** Threshold `0.1`, cascades `.skill-reveal` cards with `i * 80ms` delay.
- **Projects (`src/components/Projects.js`):** Threshold `0.05`, cascades `.proj-reveal` rows with `i * 100ms` delay.
- **Contact (`src/components/Contact.js`):** Threshold `0.1`, cascades `.contact-reveal` inputs with `i * 100ms` delay.

All observers automatically invoke `observer.unobserve(entry.target)` or `observer.disconnect()` upon trigger to minimize CPU overhead.
