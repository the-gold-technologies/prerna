# PRERNA — Design Theme & Look-and-Feel

The target look for the PRERNA website, taken from the approved mobile
mockups (8 screens: Hero, About, "Better questions", Services, Free Reports,
Closing CTA, Footer, Menu). Any person or AI changing the UI should follow
this file. It describes the target look, not the current code. Tokens marked
**sampled** were read from the mockup pixels. Tokens marked **derived** were
added for readability or contrast.

Stack: Next.js 16 (App Router) + Tailwind CSS v4 (`@theme` in
`src/app/globals.css`) + `lucide-react` icons + `next/font/google`.

---

## 1. Mood in one line

**Calm, warm, spiritual, premium.** It should feel like dawn light on cream
paper with a midnight-indigo sky. It feels soft, airy and reassuring, never
loud. Think of a wellness journal, not a tech product.

Keywords: serene · holistic · luminous · gentle · trustworthy · feminine-soft ·
celestial.

---

## 2. Colour palette

### Light surfaces (most of the site)

| Token         | Hex       | Source  | Use                                      |
| ------------- | --------- | ------- | ---------------------------------------- |
| `cream`       | `#FDF3E9` | sampled | Main page background                     |
| `cream-2`     | `#FEF0E3` | sampled | Menu sheet, alternate section background |
| `peach-cream` | `#FDEDDE` | sampled | Top of hero, warm gradients              |
| `sand`        | `#FAEBD8` | sampled | Bottom waves, soft dividers              |
| `blush`       | `#F2E4E2` | sampled | Question/list cards (pink-lavender tint) |
| `blush-2`     | `#F9EAE5` | sampled | Service and report cards                 |
| `glow`        | `#EED1C2` | sampled | Warm glow behind hero imagery, mist      |
| `line`        | `#EADBD2` | derived | Hairline borders on cards                |

### Midnight (dark sections, primary buttons, text)

| Token         | Hex       | Source  | Use                                                             |
| ------------- | --------- | ------- | --------------------------------------------------------------- |
| `indigo`      | `#221A4C` | sampled | **Primary colour.** Filled buttons, headings, footer background |
| `indigo-deep` | `#1A1840` | sampled | Darkest part of dark-panel gradients                            |
| `indigo-2`    | `#2C235A` | sampled | Lighter part of dark panels                                     |
| `violet`      | `#312763` | sampled | Zodiac/astrology image tiles, celestial circles                 |
| `lavender`    | `#604C73` | sampled | Misty violet inside illustrations and the hero halo             |

### Gold & peach (accents)

| Token        | Hex       | Source  | Use                                                          |
| ------------ | --------- | ------- | ------------------------------------------------------------ |
| `peach-gold` | `#F4CB9F` | sampled | Filled button on dark panels ("Begin Your Journey")          |
| `peach-glow` | `#F6D0A4` | sampled | Lotus glow, warm highlights on dark                          |
| `gold`       | `#DEB586` | sampled | Sparkles ✦, lotus line-icon, thin ornaments **on dark only** |
| `gold-deep`  | `#9A6A34` | derived | Gold text or icons on light backgrounds (meets contrast)     |

### Text

| Token       | Hex                      | Source                   | Use                                 |
| ----------- | ------------------------ | ------------------------ | ----------------------------------- |
| `ink`       | `#221A4C`                | sampled (same as indigo) | Headings, card titles, primary text |
| `ink-2`     | `#4A4363`                | derived                  | Body copy                           |
| `ink-3`     | `#7A7290`                | derived                  | Captions, helper text, placeholders |
| `on-dark`   | `#FDF3E9`                | = cream                  | Text on indigo                      |
| `on-dark-2` | `rgba(253,243,233,0.75)` | derived                  | Secondary text on indigo            |

### Ratio guide

About 70% cream/blush surfaces, 20% indigo (text, buttons, one or two dark
bands), 10% peach/gold accents. Gold is jewellery: use it only for small
touches, never large fills, except the peach button on dark.

### Gradients

- **Hero / page wash:** `linear-gradient(180deg, #FDEDDE 0%, #FDF3E9 45%, #F2E4E2 100%)`
- **Glow orb behind imagery:** `radial-gradient(circle, #EED1C2 0%, transparent 70%)`
- **Dark panel:** `linear-gradient(180deg, #2C235A 0%, #221A4C 55%, #1A1840 100%)`, with tiny gold stars and a glowing lotus at the bottom.

---

## 3. Typography

| Role               | Font                                                          | Style                                                                               |
| ------------------ | ------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Display / headings | **Cormorant Garamond** (already loaded as `--font-cormorant`) | Regular 400 (not bold), high-contrast serif, tight leading 1.05–1.15, sentence case |
| Body / UI          | **Plus Jakarta Sans** (already loaded as `--font-jakarta`)    | 400 body, 500–600 for card titles and buttons                                       |

Rules seen in the mockups:

- Headings are **large, light and centred** on most sections. The hero is left-aligned.
- Hero headline uses stacked one-word lines ending in full stops:
  "Discover. / Understand. / Transform."
- Section titles often have a second line or subtitle in the same serif, smaller:
  "Our Services — / Your Path to a Balanced Life".
- Card titles are sans, semibold, ink colour, about 18–20px. Card descriptions are sans, 13–15px, `ink-2`.
- Subtitles under headings are sans, `ink-2`, about 16–18px.
- No all-caps eyebrows in the mockup. Keep labels quiet. The brand wordmark
  "PRERNA" is serif with wide letter-spacing (≈0.08–0.15em).
- Use lining numerals for Cormorant (`font-variant-numeric: lining-nums`).

Approximate desktop scale: H1 72–96px · H2 48–60px · H3 24–28px · body 16–18px · small 13–14px.

---

## 4. Shape, depth and spacing

- **Radius:** generous and soft. Cards 20–28px, image tiles inside cards 16–20px,
  buttons fully rounded (pill, `rounded-full`), icon tiles 16px.
- **Borders:** 1px hairline, `line` colour or white at about 60% opacity, so cards look
  frosted rather than outlined.
- **Shadows:** very soft, wide, indigo-tinted, never grey/black.
  `0 20px 40px -28px rgba(34,26,76,0.35)`.
- **Glass feel:** cards are slightly translucent cream (`bg-white/40`–`/60` over the
  wash) with a light backdrop blur.
- **Whitespace:** airy. Sections get 96–128px vertical padding on desktop, and
  cards in a list get 12–16px gaps.
- **Max width:** content about 1200px. Text blocks max about 600px for comfortable reading.

---

## 5. Components (as drawn in the mockups)

### Header / Nav

- Lotus line-logo (gold/indigo) + "PRERNA" serif wordmark on the left. Hamburger
  (3 thin lines) on the right on mobile.
- Transparent over the cream hero. On scroll it becomes cream with blur and a hairline bottom border.
- Mobile menu: full-height cream sheet, close "X" top-right, large sans links
  stacked with generous spacing, an indigo pill **"Book a Session →"**, and a
  lotus line-drawing with gold sparkles at the bottom.
- Site pages for now: **Home · About · Services · Personalised Report · Contact.**
  Extra pages (Free Tools, Today's Sky, Blog, etc.) stay hidden (commented out).

### Buttons

| Variant              | Look                                                  | Example                         |
| -------------------- | ----------------------------------------------------- | ------------------------------- |
| Primary (light bg)   | Indigo `#221A4C` fill, cream text, pill, trailing `→` | "Begin Your Journey →"          |
| Secondary (light bg) | Transparent, 1px indigo border, indigo text, pill     | "Explore Our Services"          |
| Primary (dark bg)    | Peach-gold `#F4CB9F` fill, indigo text, pill, `→`     | "Begin Your Journey →"          |
| Secondary (dark bg)  | Transparent, 1px cream border, cream text, pill       | "Book a Consultation"           |
| Text link            | Indigo semibold small text + `→`                      | "Explore More →", "Know More →" |

Arrows are thin (`lucide ArrowRight`, stroke about 1.5). Buttons have medium weight
text, about 15–16px, padding about 14px × 28px.

### Question / list card ("Do any of these feel familiar?")

Full-width blush card, rounded about 20px, laid out as:
`[ line icon, indigo, no fill ]  Title (semibold) / question (small, ink-2)  [ › chevron ]`.
Items: Relationships ♡, Career & Purpose 💼, Understanding Myself 🧠,
Recurring Patterns ↻, Self-Worth ✦, Inner Growth ☀.

### Service card

Horizontal on mobile: **image tile left (≈40%) + text right**. Title in sans
semibold 2 lines ("Astrology & / AstroTherapy"), a short description, then "Explore More →".
Three services: **Astrology & AstroTherapy** (indigo zodiac wheel tile),
**Psychology & Counselling** (balanced stones at sunset), **Spirituality &
Self-Discovery** (glowing pink lotus). On desktop it can become 3 vertical cards.

### Report / tool card

Like the service card but compact: square indigo/zodiac thumbnail (rounded 16px) +
title + one-line description + `→` on the right.

### About block

Centred serif title, a two-line bold subtitle ("A deeper understanding. / A more
conscious you."), a paragraph, then a **3-circle Venn**
(Astrology ✦ top, Psychology 🧠 bottom-left, Spirituality 🪷 bottom-right,
"PRERNA" in the centre). The circles are translucent cream with soft glow and hairline gold edges.
Then a founder card: round photo, "With love and purpose," name, role, "Know More →".
Thin golden leaf/branch line-art decorates the corners.

### Dark CTA band

Indigo gradient panel, gold lotus line-icon at the top, centred cream serif
headline "Your journey inward begins with one small step.", a sub-line, a peach
primary and an outline secondary button, a glowing lotus on water at the bottom,
and scattered tiny gold stars.

### Footer

Indigo background. Lotus logo + "PRERNA" + "Purpose • Presence • Peace", a
one-line mission, social icons (Instagram, YouTube, WhatsApp, LinkedIn) as thin
white line icons, accordion rows **Explore / Resources / Connect** with `›`
divided by hairlines (on desktop these become columns), a newsletter field
(cream pill input with an indigo round `→` button), legal links
(Privacy Policy | Terms & Conditions | Refund Policy | Disclaimer), and the © line.

---

## 6. Imagery & illustration

- **Photography:** soft, warm, dreamy, low-contrast, golden-hour or pastel
  light. Subjects: a serene woman with eyes closed facing the light, lotus
  flowers, balanced stones, misty clouds/water. No harsh, busy or corporate stock.
- **Treatment:** photos fade into the cream background (gradient mask) instead
  of hard edges. Add a warm peach overlay for consistency.
- **Celestial motifs:** indigo circle with a gold zodiac wheel (rashi chakra),
  tiny gold 4-point sparkles ✦, faint stars.
- **Line art:** thin gold/indigo outline icons (lotus, leaves, branches).
  Use stroke icons only, never filled or emoji-style. `lucide-react` with `strokeWidth` 1.25–1.5.
- **Lotus** is the brand symbol: logo, menu footer, CTA, spirituality card.
- Image sources: free Unsplash photos (no attribution required, but credit
  in a comment is good practice).

---

## 7. Motion

Gentle and slow, never bouncy.

- Fade-up on scroll (about 0.8s, ease-out, small 20–30px rise).
- Zodiac wheel rotates very slowly (60–90s per turn).
- Stars twinkle (opacity 0.3 ↔ 1, about 4s).
- Floating scroll-down arrow in a round cream button under the hero.
- Hover: cards lift 2px and the border warms to gold, arrows nudge 4px right.
- Respect `prefers-reduced-motion` (disable rotation, twinkle, float).

---

## 8. Voice & copy

Warm, inviting, reflective second person. Short sentences. Questions that
mirror the user's inner thoughts.

- Hero: "Discover. Understand. Transform." + "A holistic journey of
  self-discovery through the wisdom of Astrology, the depth of Psychology and
  the light of Spirituality."
- "Sometimes, the answers begin with better questions."
- "Your journey inward begins with one small step."
- "Explore yourself. Understand your patterns. Discover your purpose."
- Tagline: "Purpose • Presence • Peace"

Avoid fear-based astrology language, hype and exclamation marks.

---

## 9. Ready-to-paste Tailwind v4 tokens

Drop into the `@theme inline { … }` block of `src/app/globals.css` (adjust the
existing names to match, e.g. `paper` → cream, `ink` → indigo):

```css
@theme inline {
  --font-display: var(--font-cormorant), "Cormorant Garamond", Georgia, serif;
  --font-sans:
    var(--font-jakarta), "Plus Jakarta Sans", ui-sans-serif, system-ui,
    sans-serif;

  /* light surfaces */
  --color-cream: #fdf3e9;
  --color-cream-2: #fef0e3;
  --color-peach-cream: #fdedde;
  --color-sand: #faebd8;
  --color-blush: #f2e4e2;
  --color-blush-2: #f9eae5;
  --color-glow: #eed1c2;
  --color-line: #eadbd2;

  /* midnight */
  --color-indigo: #221a4c;
  --color-indigo-deep: #1a1840;
  --color-indigo-2: #2c235a;
  --color-violet: #312763;
  --color-lavender: #604c73;

  /* accents */
  --color-peach-gold: #f4cb9f;
  --color-peach-glow: #f6d0a4;
  --color-gold: #deb586;
  --color-gold-deep: #9a6a34;

  /* text */
  --color-ink: #221a4c;
  --color-ink-2: #4a4363;
  --color-ink-3: #7a7290;
}
```

---

## 10. Do / Don't

**Do:** keep backgrounds cream, use indigo for weight, use gold sparingly, give
everything soft rounded corners and lots of breathing room, and use serif for emotion
and sans for clarity.

**Don't:** use pure white `#FFF` or pure black `#000`, saturated or neon colours,
sharp corners, heavy drop shadows, bold serif headings, filled or emoji icons, or
more than one dark band per page section group.
