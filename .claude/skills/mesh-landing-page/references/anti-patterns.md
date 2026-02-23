# AI-Generated Design Anti-Patterns

This document catalogs the specific ways Claude Code produces landing pages that look "AI-generated" and provides exact fixes.

## Visual Anti-Patterns

### 1. The Blue Button Default
**What happens:** Every CTA button is `bg-blue-600` or similar. Links are blue. Accents are blue.
**Why it happens:** Blue is the most common CTA color in training data.
**Fix:** Mesh CTA buttons are `bg-gray-900` (near-black). Text links are `text-gray-600` that darken to `text-gray-900` on hover. NO blue anywhere.

### 2. The Purple Gradient Hero
**What happens:** Hero section has a `bg-gradient-to-r from-purple-600 to-blue-500` or similar.
**Why it happens:** Purple-to-blue gradients appear on thousands of SaaS landing pages.
**Fix:** Hero background is `#fafafa` (warm white). No gradient. No color. Typography does all the work.

### 3. The Perfectly Symmetric 3-Column Grid
**What happens:** Features are in a perfectly even 3×1 grid. Each card is identical: icon on top, title, description. Centered text. Equal heights.
**Why it happens:** This is the most common feature section pattern in templates.
**Fix:** Cards can have varied internal layouts. One might lead with a large number, another with a quote, another with a diagram. The surface treatment (shadow, radius, border) stays consistent, but the content layout varies. Text should be left-aligned inside cards, not centered.

### 4. The Oversized Icon Parade
**What happens:** Every feature card has a large (48-64px) colorful icon in a colored circle above it.
**Why it happens:** Icon-in-circle is the default pattern for feature cards.
**Fix:** Icons are optional and should be Phosphor thin/light weight, in `text-gray-400`, at 20-24px. No colored backgrounds behind icons. If removing the icon loses no meaning, remove it.

### 5. The "Trusted By" Logo Bar
**What happens:** A row of gray company logos appears early on the page, often fake or aspirational.
**Why it happens:** Social proof sections are in every SaaS template.
**Fix:** Only include integration logos (Redtail, with "coming soon" for Wealthbox) and only in the features section where they're contextually relevant. No fake "trusted by" logos. The credibility line is text-based: "Built by a team that runs a wealth management firm."

### 6. The Testimonial Carousel
**What happens:** A sliding carousel of testimonials with quotes, names, photos, and star ratings.
**Why it happens:** Testimonial carousels are training data staples.
**Fix:** No testimonials. The product doesn't exist yet. Any social proof should be factual and text-based.

### 7. The Cookie-Cutter Footer
**What happens:** A massive 4-column footer with links to pages that don't exist (Blog, Careers, Press, Resources, Documentation, API, Status, etc.)
**Why it happens:** Full footers appear on every production site in training data.
**Fix:** Minimal footer. Logo + wordmark, copyright line, maybe a privacy policy link. Nothing more.

### 8. Inconsistent Spacing
**What happens:** Section A has 64px padding, section B has 48px, section C has 80px. Cards have different internal padding.
**Fix:** All section vertical padding is 120-160px desktop, 80-96px mobile. All card padding is 32-40px. Stick to the 4px grid religiously.

### 9. The "Everything is Bold" Problem
**What happens:** Headings are bold. Subheadings are bold. Card titles are bold. Button text is bold. Body text is medium. There's no hierarchy because everything screams.
**Fix:** Headlines: 700 weight. Subheadings: 600. Body: 400. Labels: 500. The weight differences must be noticeable. The size differences must be dramatic (56px headline vs 16px body, not 24px vs 16px).

### 10. Decorative Dividers
**What happens:** Colored lines, gradient dividers, or SVG waves between sections.
**Fix:** Sections are separated by whitespace and background color shifts (`#fafafa` ↔ `#f5f5f4`). No decorative elements between sections.

## Copy Anti-Patterns

### 1. The Buzzword Headline
**Bad:** "Revolutionize Your Practice with AI-Powered Intelligence"
**Good:** "Your AI paraplanner. A fraction of the cost."

### 2. The Feature List That Says Nothing
**Bad:** "Smart AI • Seamless Integration • Real-time Insights • Enterprise Security"
**Good:** "Meeting notes → CRM update → Follow-up email. Done before you reach your car."

### 3. The Vague Value Proposition
**Bad:** "Transform the way you work with the power of AI."
**Good:** "Mesh turns every client meeting into structured notes, action items, compliance flags, and follow-up emails."

### 4. The Breathless Superlative
**Bad:** "The most revolutionary AI platform ever built for financial advisors."
**Good:** "Advisors spend 30-40% of their time on work that doesn't grow their practice."

### 5. Developer-Speak Leaking In
**Bad:** "Leveraging NLP and multi-agent orchestration for seamless workflow automation."
**Good:** "Mesh listens to your meetings and does the paperwork."

## Layout Anti-Patterns

### 1. Everything Centered
Not every section needs centered text. In fact, left-aligned text is easier to read for paragraphs. Center headlines if desired, but body text and card content should be left-aligned.

### 2. No Visual Rhythm
Good pages alternate between dense and airy, narrow and wide, dark and light. If every section has the same density and width, the page feels monotonous.

### 3. No Content Hierarchy Within Sections
Each section should have a clear focal point. In the problem section, the headline is the focus. In pricing, the $197 number is the focus. In the hero, the headline is the focus. Don't let multiple elements compete for attention within the same section.
