---
name: mesh-landing-page
description: Build the Mesh landing page — a premium, human-designed marketing page for an AI paraplanner targeting financial advisors. Use this skill whenever working on the Mesh landing page, meshfp.com, or any marketing page for Mesh. This skill MUST be read before writing any code. It overrides all default aesthetic instincts. The design-principles skill MUST also be read alongside this one.
---

# Mesh Landing Page — Build Spec & Design System

## STOP. Read This Before Writing Any Code.

This skill exists because Claude Code's default design instincts produce pages that look AI-generated. Every rule below was written to counteract a specific failure mode. If you skip this, the output will be a generic SaaS template with blue buttons and purple gradients. That is unacceptable.

**Mandatory reading order:**
1. This entire file, top to bottom
2. `/mnt/skills/user/design-principles/SKILL.md` — the core craft principles (4px grid, typography hierarchy, depth strategy, anti-patterns)
3. The reference files in this skill's `references/` directory

**Then and only then** may you begin writing code.

---

## What Is Mesh

Mesh is an AI-powered execution layer for independent financial advisors. It automates the meeting aftermath — notes, CRM updates, follow-up emails, compliance flags, task creation — that currently consumes 30-40% of an advisor's workday. It competes with Jump AI ($80M Series B, 27,000+ advisors) and Zocks ($65M raised). Mesh's angle: it's built by people who actually run an advisory practice, priced at $197/month versus the $50-70K/year a human paraplanner costs.

**The audience:** Independent financial advisors and small RIA firms (1-3 advisors) managing $1M+ client portfolios. These are professionals in their 40s-60s who manage other people's money. They are conservative, compliance-conscious, and skeptical of flashy tech. They respond to: demonstrated competence, clear ROI, trustworthiness, and professionalism.

**The page goal:** Capture email addresses for an early access waitlist. The product is not live. Do NOT imply it is available. The CTA is "Join Early Access" or similar.

---

## Design Philosophy: Why Most AI-Generated Pages Fail

Claude Code's default output fails for specific, identifiable reasons. Understanding these failures is more important than understanding what to do — because the failures are what you'll unconsciously default to.

### Failure Mode 1: The Color Trap
AI models default to blue buttons, purple gradients, and teal accents because those appear most frequently in training data. Every SaaS landing page uses them. The result: instant visual anonymity. Your page looks like every other page.

**The fix:** Mesh uses NO color except the logo's blue/indigo tones. Everything else is grayscale. When you feel the urge to add a colored element, use a darker shade of gray instead. Color is reserved exclusively for the logo and, sparingly, for interactive states on the CTA button.

### Failure Mode 2: The Template Layout
AI models produce pages with predictable section patterns: centered hero → 3-column feature cards → testimonial carousel → pricing table → footer. Every element is centered. Every card is identical. The page has no visual rhythm or tension.

**The fix:** Break symmetry intentionally. Not every section needs to be centered. Cards can have varied internal layouts (even if their surface treatment is identical). The page should have a visual rhythm — sections alternate between tight/dense and open/airy.

### Failure Mode 3: The Decoration Instinct
AI models add gradients, glows, shadows, rounded corners, and animated backgrounds because they pattern-match to "looks polished." The result is over-decorated and noisy. It screams "generated."

**The fix:** Restraint is the entire aesthetic. Remove any element that doesn't communicate meaning. If a shadow isn't separating two surfaces, remove it. If a gradient isn't creating depth, remove it. If an animation isn't guiding attention, remove it. When in doubt, delete.

### Failure Mode 4: The Typography Flatness
AI models use one font weight, one size for body text, and generic font choices. There is no typographic hierarchy — everything has the same visual weight.

**The fix:** Typography does 80% of the design work on this page. You need at least 4 distinct levels of hierarchy, and the difference between them should be dramatic, not subtle.

### Failure Mode 5: Insufficient Whitespace
AI models fill space. They add padding where none is needed and reduce margins between sections. The page feels cramped and anxious.

**The fix:** When you think you have enough whitespace, add 50% more. Sections should be separated by 120-160px on desktop. The hero should breathe. A financial advisor should feel calm looking at this page.

---

## Brand Identity

### Logo
The Mesh logo is a 3×3 grid of rounded squares in varying shades of blue and indigo (from light periwinkle to deep navy). The logo file is included in the project assets. It should display at roughly 32-36px height in the nav, larger in the footer if used.

### Wordmark
"Mesh" appears next to the logo in a **serif font** — specifically a Georgia-esque typeface. Use one of these, in order of preference:
1. `Playfair Display` (Google Fonts) — has the right weight and character
2. `Lora` (Google Fonts) — slightly softer, still professional
3. `Georgia, serif` — system fallback

The wordmark should be in near-black (`#1a1a1a` or `#111827`), 600-700 weight, and sized proportionally to the logo (roughly 20-24px).

**The logo + wordmark together are the ONLY place blue/indigo appears on the page.** This is non-negotiable.

### Color System

```css
:root {
  /* Backgrounds */
  --bg-primary: #fafafa;          /* Main page background — warm white, not pure #fff */
  --bg-surface: #ffffff;          /* Cards and elevated surfaces */
  --bg-subtle: #f5f5f4;           /* Alternating section backgrounds */
  --bg-nav: rgba(250, 250, 250, 0.8); /* Nav with backdrop-blur */

  /* Text — four levels of hierarchy */
  --text-primary: #111827;        /* Headlines, most important text */
  --text-secondary: #374151;      /* Body text, descriptions */
  --text-muted: #6b7280;          /* Supporting text, labels */
  --text-faint: #9ca3af;          /* Metadata, timestamps, fine print */

  /* Borders & Dividers */
  --border: rgba(0, 0, 0, 0.08);
  --border-subtle: rgba(0, 0, 0, 0.04);

  /* Interactive — ONLY for CTA buttons */
  --cta-bg: #111827;              /* Near-black button */
  --cta-text: #ffffff;
  --cta-hover: #1f2937;           /* Slightly lighter on hover */

  /* Shadows — layered, subtle */
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.04);
  --shadow-md: 0 1px 3px rgba(0, 0, 0, 0.06), 0 1px 2px rgba(0, 0, 0, 0.04);
  --shadow-card: 
    0 0 0 1px rgba(0, 0, 0, 0.03),
    0 1px 2px rgba(0, 0, 0, 0.04),
    0 2px 4px rgba(0, 0, 0, 0.03),
    0 4px 8px rgba(0, 0, 0, 0.02);
}
```

**Rules:**
- NO blue anywhere except the logo image itself
- NO purple, teal, green, orange, or any chromatic color
- NO gradients (exception: a very subtle `bg-primary` to `bg-subtle` transition between sections)
- NO colored borders, colored shadows, or colored text
- CTA buttons are near-black (`#111827`), not blue, not colored

### Typography System

```css
/* Import from Google Fonts */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@600;700&display=swap');

:root {
  --font-body: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-display: 'Playfair Display', Georgia, serif;
  --font-mono: 'Geist Mono', 'SF Mono', 'Fira Code', monospace;
}
```

**Usage:**
- `--font-display` (Playfair Display): Headlines, the hero heading, section titles, the price figure. This is the personality font. It creates warmth and trust — the opposite of a cold tech startup.
- `--font-body` (Inter): Body text, descriptions, nav, buttons, labels. Clean and invisible.
- `--font-mono` (Geist Mono): The price (`$197`), data points, technical specs. Signals precision.

**Type Scale (desktop):**
```
Hero headline:     56-64px / Playfair Display 700 / line-height: 1.1 / letter-spacing: -0.03em
Section headlines:  36-40px / Playfair Display 600 / line-height: 1.2 / letter-spacing: -0.02em
Subheadings:       20-24px / Inter 600 / line-height: 1.3
Body large:        18px / Inter 400 / line-height: 1.7
Body:              16px / Inter 400 / line-height: 1.6
Small/labels:      14px / Inter 500 / line-height: 1.5 / letter-spacing: 0.01em
Fine print:        12-13px / Inter 400 / line-height: 1.5
Price display:     48-56px / Geist Mono 600 / tabular-nums
```

**Mobile adjustments:**
- Hero headline: 36-40px
- Section headlines: 28-32px
- Body remains 16px (never smaller)
- Spacing between sections reduces to 80-96px

### Spacing System

Follow the 4px grid from design-principles, but for a marketing page, go generous:

```
Section padding (vertical): 120-160px desktop, 80-96px mobile
Section max-width: 1120px (content), 1280px (full-bleed backgrounds)
Hero vertical padding: 160-200px top, 120px bottom
Card padding: 32-40px
Card gap: 24-32px
Paragraph spacing: 24px
Component gap (within cards): 16-20px
Nav height: 64px
Nav horizontal padding: 24-32px
```

### Border Radius

Commit to one system. For Mesh, use the **soft** system:
```
Cards: 12px
Buttons: 8px
Input fields: 8px
Small elements (tags, badges): 6px
```

### Depth Strategy

Use the **layered shadow** approach from design-principles. Cards sit on `--bg-primary` with `--shadow-card`. The shadow is nearly invisible but creates physical lift.

Additional rules:
- Cards have a `1px` border using `--border-subtle` in addition to the shadow
- On hover (where appropriate), shadow deepens slightly and card translates up 1-2px
- No `box-shadow` heavier than `--shadow-card` anywhere on the page
- Nav uses `backdrop-filter: blur(12px)` with `--bg-nav` background

---

## Page Structure

Build as a Next.js 14+ App Router project with Tailwind CSS. Single page, no routing needed beyond `page.tsx`.

### Section 1: Navigation (sticky)

```
[Logo + "Mesh" wordmark]                          [Join Early Access →]
```

- Left: Logo image (32px height) + "Mesh" in Playfair Display 600, dark gray
- Right: Single CTA button, near-black background, white text, 8px radius
- Sticky with backdrop-blur on scroll
- No hamburger menu on mobile — just logo + CTA
- Height: 64px, horizontally padded 24-32px
- Border-bottom: `1px solid var(--border-subtle)` — visible only when scrolled

### Section 2: Hero

This is the most important section. An advisor should understand what Mesh does in 5 seconds.

**Layout:** Left-aligned or centered (your call), with generous vertical padding (160-200px top).

**Content:**
```
[Small label — optional: "For Independent Financial Advisors" in Inter 500, 14px, text-muted, tracking-wide, uppercase]

[Headline — Playfair Display 700, 56-64px]
Your AI paraplanner.
A fraction of the cost.

[Subhead — Inter 400, 18-20px, text-secondary, max-width: 540px]
Mesh turns every client meeting into structured notes, action items, compliance flags, and follow-up emails — ready for your CRM in minutes, not hours.

[Email capture form: input + button, inline on desktop, stacked on mobile]
[placeholder: "Enter your work email"]  [Join Early Access →]

[Social proof line — Inter 400, 14px, text-muted]
Built by a team that runs a wealth management firm.
```

**The hero has no image, no illustration, no mockup.** The product doesn't exist yet. Typography and whitespace do all the work. Trust the type.

### Section 3: Problem Statement

**Layout:** Full-width background using `--bg-subtle`. Three cards in a row on desktop, stacked on mobile.

**Headline:** "Advisors spend 30-40% of their time on work that doesn't grow their practice."

**Cards (3):**
Each card represents a pain point. Cards use `--bg-surface` with `--shadow-card` and `--border-subtle`.

1. **Meeting notes** — "You leave a client meeting and spend 45 minutes writing notes, updating your CRM, and drafting a follow-up email."
2. **Compliance documentation** — "Compliance flags get missed. Action items fall through the cracks. Your documentation is always behind."
3. **Manual coordination** — "Tasks live in your head. Follow-ups depend on memory. Nothing flows from one system to the next."

Each card: icon (optional, Phosphor thin weight, gray only), title (Inter 600, 18px), description (Inter 400, 16px, text-secondary). Padding: 32px. No colored elements.

### Section 4: What Mesh Does

**Layout:** Alternating left-right blocks or a numbered step flow. Not cards — this section should feel different from Section 3.

**Headline:** "From meeting to done. Without touching a thing."

**Steps:**
1. **You take the meeting.** Mesh listens and understands — decisions, risks, action items, personal details your client shared.
2. **Notes write themselves.** Structured, compliance-ready meeting summaries in your voice, matching your firm's format.
3. **Your CRM updates.** Notes, tasks, and contact records push directly to Redtail. Wealthbox coming soon.
4. **Clients get follow-up.** A professional recap email drafted in your voice, ready to review and send.

Each step: large step number (Playfair Display or Geist Mono, 48px, text-faint), title (Inter 600, 20px), description (Inter 400, 16px, text-secondary).

### Section 5: Features / Differentiators

**Layout:** 2×2 or 2×3 grid of feature cards. Varied internal layouts (per design-principles: "Monotonous card layouts are lazy design").

**Features to highlight:**
- **Compliance-first** — Every note includes compliance flags, risk mentions, and suitability documentation
- **Your voice, your format** — Mesh learns your writing style and note structure. Notes sound like you wrote them.
- **Redtail integration** — One-click sync to Redtail CRM. Tasks, notes, and contact updates. Wealthbox coming soon.
- **Follow-up emails** — Professional recap emails drafted automatically. Review, edit, send.
- **Action item extraction** — Decisions, to-dos, and commitments pulled from every conversation. Nothing falls through.
- **No behavior change** — Mesh works with your existing meetings, your existing CRM, your existing workflow.

### Section 6: Pricing Anchor

**Layout:** Single centered card or a bold typographic treatment. This is a comparison anchor, not a pricing page.

**Content:**
```
A paraplanner costs $50,000-70,000 per year.
Mesh costs $197/month.

Same output. No PTO. No training. No overhead.

[Fine print: Founding member pricing. Locked in for early access members.]
```

The price `$197` should be in Geist Mono, large (48-56px), with `tabular-nums`. The paraplanner cost should also be in mono, smaller, with a subtle line-through or muted treatment.

### Section 7: Trust / Credibility

**Layout:** Simple, text-focused. No fake testimonials. No stock photos.

**Content options (pick 2-3):**
- "Built by a team that runs a wealth management firm serving $XXM in AUM"
- "Designed for independent RIAs and small practices"
- "Redtail API integrated. Wealthbox in development."
- "SOC 2 compliance in progress" (only if true)
- Integration logos (Redtail, with "coming soon" for Wealthbox) — grayscale

### Section 8: Final CTA

**Layout:** Full-width background in `--bg-subtle` or a slightly darker treatment. Generous padding.

**Content:**
```
[Headline — Playfair Display]
Stop doing work your AI paraplanner should handle.

[Subhead — Inter, text-secondary]
Join the waitlist. Lock in founding pricing. Be first when we launch.

[Email capture form — same as hero]
[placeholder: "Enter your work email"]  [Join Early Access →]
```

### Section 9: Footer

Minimal. Logo + wordmark, copyright, maybe a link to a privacy policy placeholder. No social links unless real accounts exist. No sitemap. No 4-column grid of links.

---

## Interaction Details

### Email Capture Form
- Input: `type="email"`, placeholder "Enter your work email", border `1px solid var(--border)`, radius 8px, padding 12px 16px, font-size 16px
- Button: `--cta-bg` background, white text, radius 8px, padding 12px 24px, font-size 16px, Inter 500
- On desktop: inline (input + button side by side)
- On mobile: stacked (full-width input, full-width button below)
- States: default → focus (border darkens) → submitting (button shows spinner or "..." ) → success ("You're on the list!" replaces form)
- Submit to: Supabase `waitlist` table (or just console.log for now with a TODO comment)

### Scroll Animations
- Sections fade-up on scroll entry: `opacity: 0 → 1`, `translateY: 16px → 0`, duration 400ms, ease-out
- Stagger children within a section by 80-100ms
- Use `IntersectionObserver` or Framer Motion — no heavy animation libraries
- NO parallax, NO horizontal scroll effects, NO scroll-jacking

### Hover States
- CTA buttons: subtle background lightening, slight translateY(-1px)
- Cards: shadow deepens subtly, translateY(-2px), transition 200ms
- Links: color shifts from `--text-secondary` to `--text-primary`
- All transitions: 150-200ms, `cubic-bezier(0.25, 1, 0.5, 1)`

---

## Technical Requirements

### Stack
- Next.js 14+ (App Router)
- Tailwind CSS v4 (or v3 — use whichever is standard)
- TypeScript
- Google Fonts (Playfair Display + Inter)
- Deploy target: Vercel

### File Structure
```
src/
├── app/
│   ├── page.tsx              # Landing page (all sections composed here)
│   ├── layout.tsx            # Root layout (fonts, metadata)
│   └── globals.css           # CSS variables, base styles
├── components/
│   └── landing/
│       ├── Nav.tsx
│       ├── Hero.tsx
│       ├── ProblemCards.tsx
│       ├── HowItWorks.tsx
│       ├── Features.tsx
│       ├── Pricing.tsx
│       ├── Trust.tsx
│       ├── FinalCTA.tsx
│       ├── Footer.tsx
│       └── EmailForm.tsx     # Reusable: used in Hero + FinalCTA
└── public/
    └── mesh-logo.png         # Logo file
```

### SEO / Meta
```tsx
export const metadata = {
  title: 'Mesh — AI Paraplanner for Financial Advisors',
  description: 'Turn every client meeting into structured notes, action items, compliance flags, and follow-up emails. Ready for your CRM in minutes.',
  openGraph: {
    title: 'Mesh — AI Paraplanner for Financial Advisors',
    description: 'Your AI paraplanner. A fraction of the cost.',
    url: 'https://meshfp.com',
    siteName: 'Mesh',
    type: 'website',
  },
};
```

### Performance
- No heavy images. Typography and layout carry the design.
- Lighthouse target: 95+ on all metrics
- Page load under 1.5 seconds
- Fonts: use `display=swap` and preload critical fonts

---

## Copy Principles

- **Write for financial advisors, not developers.** No jargon like "AI pipeline" or "NLP extraction." Say "meeting notes" and "action items."
- **Be specific.** "Compliance flags" beats "insights." "Push to Redtail" beats "CRM integration."
- **Be honest.** Product is in development. "Early access" not "sign up." "Coming soon" for unbuilt features.
- **Be concise.** Every word earns its place or gets cut. Advisors are busy.
- **Anchor on the paraplanner comparison.** $197/mo vs $50-70K/year is the number that stops scrolling.
- **No superlatives.** No "revolutionary," "groundbreaking," "game-changing." Professionals see through that instantly.

---

## What NOT to Build

- No blog, docs, or about page. Single page only.
- No login/signup flow. Email capture only.
- No product screenshots or mockups of UI that doesn't exist.
- No chat widget, no Intercom, no analytics beyond basic Vercel Analytics.
- No mobile app badges or download links.
- No "as seen in" logos unless they reference real publications.
- No dark mode toggle. This is a light page.
- No hamburger menu or complex mobile nav.

---

## Self-Check: Run This Before Considering the Build Done

Go through every single one of these. If any answer is wrong, fix it.

- [ ] Is there ANY chromatic color (blue, purple, teal, green) on the page besides the Mesh logo image? → Remove it.
- [ ] Are CTA buttons near-black (#111827), NOT blue? → Fix.
- [ ] Does the nav blur-through effect work on scroll?
- [ ] Does the page feel like stripe.com or mercury.com in restraint and quality?
- [ ] Are ALL cards using identical surface treatment (same shadow, radius, border, padding)?
- [ ] Is all spacing on the 4px grid?
- [ ] Is the type hierarchy dramatic? Can you clearly see 4 levels: primary → secondary → muted → faint?
- [ ] Does the email form have all states: default → focus → submitting → success?
- [ ] Is the price in mono with `tabular-nums`?
- [ ] On mobile: do cards stack? Does the form stack? Is spacing adjusted?
- [ ] Would a 55-year-old financial advisor trust this page enough to enter their email?
- [ ] If you removed all text, would the page still feel "designed" through its spacing and structure alone?
- [ ] Is there ANY element that feels decorative but doesn't communicate meaning? → Remove it.
- [ ] Does the hero communicate what Mesh does in under 5 seconds of reading?
- [ ] Is every section necessary? Could any be cut without losing conversion? → Cut it.

---

## Reference: What "Good" Looks Like

Study these before building. Not to copy — to internalize the level of craft.

- **stripe.com** — The whitespace confidence. The typography as hero. The warm-white background. The way elements breathe.
- **mercury.com** — The restraint. Almost no color. Professional gravitas. Every element earns its place.
- **linear.app** — The precision. Perfect spacing. Consistent surface treatment. Craft in every pixel.
- **vercel.com** — The boldness of negative space. Large type. Confidence.
- **jumpapp.com** — A direct competitor. Note what they do well (product storytelling, testimonials) but also where they're visually cluttered. Beat their craft quality.
- **zocks.io** — Another competitor. More enterprise-focused. Note their trust signals and integration emphasis.

## Reference: What "Bad" Looks Like

These are the patterns to AVOID:

- Generic SaaS templates with blue buttons and white backgrounds
- Hero sections with stock photos of smiling people
- 3-column feature grids where every card looks identical
- Purple/blue gradient backgrounds
- Oversized hero images of a product that doesn't exist
- "Trusted by" sections with fake logos
- Excessive use of icons (Phosphor or otherwise) as decoration
- Cards with colored left borders or top accents
- Testimonial carousels
- Animated particle backgrounds or floating shapes
- Any element that makes you think "I've seen this on 100 other pages"
