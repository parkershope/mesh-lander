# Tailwind CSS Reference for Mesh

This document maps the Mesh design system to exact Tailwind classes. When building, use THESE classes. Do not improvise.

## Backgrounds

```
Page background:        bg-[#fafafa]
Card surface:           bg-white
Alternating sections:   bg-[#f5f5f4]
Nav (scrolled):         bg-[#fafafa]/80 backdrop-blur-lg
```

**NEVER use:** `bg-blue-*`, `bg-purple-*`, `bg-indigo-*`, `bg-gradient-*`, `bg-slate-*` (too blue-tinted)

## Text Colors

```
Primary (headlines):    text-gray-900  or  text-[#111827]
Secondary (body):       text-gray-700  or  text-[#374151]
Muted (supporting):     text-gray-500  or  text-[#6b7280]
Faint (metadata):       text-gray-400  or  text-[#9ca3af]
```

**NEVER use:** `text-blue-*`, `text-purple-*`, `text-indigo-*`, or any chromatic text color

## CTA Buttons

```
Default:     bg-gray-900 text-white px-6 py-3 rounded-lg text-base font-medium
             hover:bg-gray-800 transition-colors duration-150
             
Small:       bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-medium
             hover:bg-gray-800 transition-colors duration-150
```

**NEVER use:** `bg-blue-600`, `bg-indigo-600`, `bg-purple-600`, or any colored button

## Borders

```
Default:          border border-black/[0.08]
Subtle:           border border-black/[0.04]
Card:             border border-black/[0.06]
Focus ring:       focus:ring-2 focus:ring-gray-900/10 focus:ring-offset-2
```

**NEVER use:** `border-blue-*`, `ring-blue-*`, colored borders of any kind

## Shadows

```
Small:       shadow-[0_1px_2px_rgba(0,0,0,0.04)]
Medium:      shadow-[0_1px_3px_rgba(0,0,0,0.06),0_1px_2px_rgba(0,0,0,0.04)]

Card:        shadow-[0_0_0_1px_rgba(0,0,0,0.03),0_1px_2px_rgba(0,0,0,0.04),0_2px_4px_rgba(0,0,0,0.03),0_4px_8px_rgba(0,0,0,0.02)]
```

Or define these as Tailwind plugin values in tailwind.config.

## Typography Classes

```
Hero headline:       font-display text-6xl font-bold leading-[1.1] tracking-tight
                     (mobile: text-4xl)
                     
Section headline:    font-display text-4xl font-semibold leading-[1.2] tracking-tight
                     (mobile: text-3xl)
                     
Subheading:          text-xl font-semibold leading-snug text-gray-900
                     
Body large:          text-lg text-gray-700 leading-relaxed
                     
Body:                text-base text-gray-700 leading-relaxed
                     
Label:               text-sm font-medium text-gray-500 tracking-wide uppercase
                     
Fine print:          text-xs text-gray-400 leading-normal

Price:               font-mono text-5xl font-semibold tabular-nums text-gray-900
```

## Spacing

```
Section padding:        py-32 lg:py-40     (128px / 160px)
Section max-width:      max-w-6xl mx-auto px-6 lg:px-8
Hero padding:           pt-40 lg:pt-52 pb-32 lg:pb-40
Card padding:           p-8 lg:p-10        (32px / 40px)
Card gap:               gap-6 lg:gap-8     (24px / 32px)
Component gap:          space-y-4 or gap-4  (16px)
Paragraph gap:          space-y-6           (24px)
```

## Card Surface Treatment

Every card on the page uses this EXACT treatment:

```tsx
<div className="bg-white rounded-xl border border-black/[0.06] shadow-[0_0_0_1px_rgba(0,0,0,0.03),0_1px_2px_rgba(0,0,0,0.04),0_2px_4px_rgba(0,0,0,0.03),0_4px_8px_rgba(0,0,0,0.02)] p-8">
  {/* content */}
</div>
```

No variation in the surface. The variation is in the CONTENT layout inside the card.

## Nav Component

```tsx
<nav className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between px-6 lg:px-8 transition-all duration-200 border-b border-transparent data-[scrolled=true]:bg-[#fafafa]/80 data-[scrolled=true]:backdrop-blur-lg data-[scrolled=true]:border-black/[0.06]">
  {/* Left: logo + wordmark */}
  {/* Right: CTA button */}
</nav>
```

## Email Form Component

```tsx
<form className="flex flex-col sm:flex-row gap-3 max-w-md">
  <input
    type="email"
    placeholder="Enter your work email"
    className="flex-1 px-4 py-3 rounded-lg border border-black/[0.08] bg-white text-base text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:ring-offset-2 transition-shadow duration-150"
  />
  <button
    type="submit"
    className="px-6 py-3 bg-gray-900 text-white rounded-lg text-base font-medium hover:bg-gray-800 transition-colors duration-150 whitespace-nowrap"
  >
    Join Early Access →
  </button>
</form>
```

## Animation Classes (Framer Motion or CSS)

```tsx
// Fade-up on scroll entry
const fadeUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.4, ease: [0.25, 1, 0.5, 1] },
  viewport: { once: true, margin: "-80px" }
};

// Stagger children
const stagger = {
  whileInView: { transition: { staggerChildren: 0.08 } },
  viewport: { once: true }
};
```

## Responsive Breakpoints

Follow Tailwind defaults:
- `sm`: 640px
- `md`: 768px (cards go from 1-col to 2-col)
- `lg`: 1024px (cards go to 3-col where applicable, spacing increases)

Mobile-first: write mobile styles as default, add `sm:`, `md:`, `lg:` for larger screens.
