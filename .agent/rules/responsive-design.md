# Rule 5: Responsive Design & Mobile Usability

## Scope
Applies to all UI changes, new component creation, and layout refactoring.

## Strict Guidelines

1. **Mobile-First Layout Testing:**
   - Every layout must gracefully support:
     - Mobile: 320px – 639px
     - Tablet: 640px – 1023px
     - Laptop/Desktop: 1024px – 1440px+
2. **Prevent Horizontal Scrolling:**
   - Never allow child elements with fixed large widths (`w-[600px]`, `w-screen`) to cause horizontal scrolling on mobile.
   - Use fluid `clamp()` functions or responsive percentage widths.
3. **Cursor Behavior:**
   - Mobile devices (`<= 768px`) MUST use native touch cursors (`cursor: auto !important`). Never display custom lagging dots or hide the pointer on touch screens.
4. **Touch Target Sizing:**
   - All interactive elements (links, buttons, filter chips) must have at least 44x44px accessible touch areas on mobile.
5. **Mobile Navigation:**
   - Mobile menu links must be accessible via the expandable hamburger drawer, closing automatically upon link selection.
