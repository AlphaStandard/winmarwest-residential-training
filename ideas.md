# Design Brainstorm — Insulation Installation Training Program

## Context
A professional staff training module for a construction/restoration company. The audience is new workers with no prior experience. The tone must be authoritative, clear, and approachable. The design must feel like a professional trade school or corporate training platform — not a consumer app.

---

<response>
<text>
## Idea 1: Industrial Blueprint

**Design Movement:** Industrial Modernism — Technical documentation meets trade school manual

**Core Principles:**
- Clarity above all: every element serves comprehension, not decoration
- Visual hierarchy through weight and contrast, not color variety
- The interface feels like a well-printed trade manual brought to screen
- Structured, grid-aligned, no decorative excess

**Color Philosophy:** Deep charcoal background (#1C1F26) with off-white text (#F0EDE8). A single warm amber accent (#D4840A) for progress, highlights, and CTAs. This evokes safety signage, construction equipment, and professional trade documentation.

**Layout Paradigm:** Left sidebar navigation with section numbers. Main content area is wide with generous line-height. Section headers are large and left-aligned. No centered hero — the training starts immediately.

**Signature Elements:**
- Thick amber left-border rule on section headings
- Monospaced font for code-like callouts (warnings, code numbers, R-values)
- Subtle grid-line texture on the background

**Interaction Philosophy:** Minimal animation. Sections collapse/expand with smooth accordion. Progress bar at top tracks completion through sections.

**Animation:** Fade-in on section load (150ms). Sidebar active state slides in from left. No bouncing or playful motion.

**Typography System:** IBM Plex Sans (body, professional and readable) + IBM Plex Mono (callouts, R-values, warnings). Strong weight contrast between H1 (700) and body (400).
</text>
<probability>0.08</probability>
</response>

<response>
<text>
## Idea 2: Prairie Workbook — Clean Trade Manual

**Design Movement:** Scandinavian Functionalism meets Canadian Trades Education

**Core Principles:**
- Warm, clean, and highly readable — like a well-designed textbook
- Strong typographic hierarchy with generous whitespace
- Section-by-section progression feels like turning pages in a professional workbook
- Trust and authority through restraint and consistency

**Color Philosophy:** Warm white background (#FAFAF7) with dark slate text (#1E2A35). A deep forest green (#2D5A3D) for primary actions and section markers — evoking Canadian forests and construction site safety. Soft warm gray (#E8E4DC) for card backgrounds.

**Layout Paradigm:** Sticky top navigation bar with section tabs. Full-width content with a max-width content column (750px). Section cards have a slight left-border accent. Videos are embedded in full-width cards. The test section is visually distinct with a cream/parchment background.

**Signature Elements:**
- Left-border accent bars in forest green on each major section
- Section number badges (01, 02, 03...) in large muted numerals behind section titles
- Warm paper-like card backgrounds for content blocks

**Interaction Philosophy:** Smooth scroll between sections. Sticky progress indicator. Each section has a "Mark as Read" toggle that turns the section badge green.

**Animation:** Gentle slide-up on section entry (200ms, ease-out). Progress bar fills smoothly. Section checkmarks animate with a satisfying tick.

**Typography System:** Source Serif 4 (headings — authoritative, readable, slightly editorial) + Inter (body text — clean and functional). H1 at 2.5rem/700, body at 1rem/400 with 1.75 line-height.
</text>
<probability>0.09</probability>
</response>

<response>
<text>
## Idea 3: High-Visibility Safety Manual

**Design Movement:** Construction Site Safety Documentation — Bold, high-contrast, unmistakably trade

**Core Principles:**
- High contrast and bold typography to ensure readability in any environment
- Safety-orange and black palette evokes PPE, safety signage, and trade authority
- Structured like a laminated job-site safety card, but digital and interactive
- No ambiguity — every element has a clear purpose

**Color Philosophy:** Near-black background (#111318) with bright white text. Safety orange (#F05A28) as the primary accent — used for section numbers, CTAs, warning callouts, and the progress bar. This is instantly recognizable as a construction-industry product.

**Layout Paradigm:** Full-width sections with alternating dark/darker backgrounds. Top sticky header with module title and progress. Each section opens as a full-screen "card" that slides into view. The test section uses a stark white-on-black quiz card format.

**Signature Elements:**
- Diagonal orange stripe pattern on section dividers (like caution tape)
- Large section numbers in orange (01 / 02 / 03) as visual anchors
- Warning/failure point callouts styled like job-site hazard signs (orange border, bold text)

**Interaction Philosophy:** Bold and decisive. Clicking "Next Section" triggers a slide transition. Failure points have a subtle pulse animation to draw attention.

**Animation:** Horizontal slide between sections (300ms, ease-in-out). Warning callouts pulse once on entry. Progress bar fills with an orange glow effect.

**Typography System:** Barlow Condensed (headings — bold, space-efficient, industrial) + Barlow (body — clean, readable, same family). H1 at 3rem/800, body at 1rem/400.
</text>
<probability>0.07</probability>
</response>

---

## Selected Approach: Idea 2 — Prairie Workbook

Chosen for its balance of professionalism, readability, and approachability. The warm paper tones and forest green palette are appropriate for a Canadian trades training context without being aggressive or distracting. The workbook-style layout prioritizes content comprehension, which is the primary goal of a training module.
