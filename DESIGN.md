---
name: Clawmimoto
description: A rules-based BingX futures bot run from Telegram, sold by its public paper record.
colors:
  claw-orange: "#FF5500"
  claw-orange-soft: "#FF8040"
  claw-ink-light: "#B83F00"
  night-navy: "#03050D"
  deep-panel: "#080E1C"
  raised-panel: "#0D1526"
  moonlight: "#EEF2FF"
  slate-text: "#7B8FAD"
  slate-muted: "#6F7F9C"
  gain-teal: "#00D4AA"
  loss-red: "#FF3B5C"
  paper-light: "#F2F4FF"
  surface-light: "#FFFFFF"
  ink-light: "#0D1224"
  slate-text-light: "#5A6A85"
  gain-teal-light: "#00735D"
  loss-red-light: "#C8102E"
  session-amber: "#F59E0B"
  session-blue: "#3B82F6"
  session-violet: "#8B5CF6"
typography:
  display:
    fontFamily: "Bebas Neue, sans-serif"
    fontSize: "clamp(3.5rem, 7vw, 6.5rem)"
    lineHeight: 0.95
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Bebas Neue, sans-serif"
    fontSize: "clamp(2.5rem, 5vw, 4rem)"
    lineHeight: 1.05
    letterSpacing: "0.02em"
  title:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "1rem"
    fontWeight: 300
    lineHeight: 1.75
  data:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.82rem"
    fontWeight: 400
    fontFeature: "tnum"
  label:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
rounded:
  control: "8px"
  faq: "12px"
  tile: "14px"
  card: "16px"
  panel: "18px"
  pill: "100px"
spacing:
  section-y: "7rem"
  section-x: "2.5rem"
  section-y-phone: "4.5rem"
  section-x-phone: "1.25rem"
  container: "1100px"
components:
  button-primary:
    backgroundColor: "{colors.claw-orange}"
    textColor: "{colors.night-navy}"
    rounded: "{rounded.control}"
    padding: "0.85rem 1.8rem"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.moonlight}"
    rounded: "{rounded.control}"
    padding: "0.85rem 1.8rem"
  book-tab:
    backgroundColor: "transparent"
    textColor: "{colors.slate-text}"
    rounded: "{rounded.control}"
    height: "44px"
  book-tab-active:
    backgroundColor: "{colors.claw-orange}"
    textColor: "{colors.night-navy}"
  book-panel:
    backgroundColor: "{colors.deep-panel}"
    rounded: "{rounded.panel}"
  telegram-card:
    backgroundColor: "{colors.deep-panel}"
    textColor: "{colors.moonlight}"
    rounded: "{rounded.card}"
  faq-item:
    rounded: "{rounded.faq}"
    padding: "1.05rem 1.25rem"
---

# Design System: Clawmimoto

## Overview

**Creative North Star: "The Open Ledger"**

The page is a public trading record first and marketing second. Two artifacts carry it: the example Telegram trade card in the hero, and the live paper book with its tabs, figures and curve. Everything else on the page exists to introduce, explain or point back to those two. Slogans are loud and short; the record underneath them is plain, exact and complete.

The frame is a dark trading terminal at night: near-black navy, one signal orange, moonlight text, and numbers set in a monospace with tabular figures. Density is moderate: big Bebas headlines with air around them, then tight, data-dense panels. Light theme is a full equal, not an afterthought; every colour has a light-theme ink that passes AA.

The atmosphere comes from the artifacts and the type, not from decoration. Owner decision 2026-12-12: the wormhole canvas, the radial glows, the hero grid, the ghost numerals 01–04 and the emoji icon tiles are retired from the baseline (removed in `U-LANDING-BASELINE1`, 2026-12-12).

**Key Characteristics:**
- Evidence leads: the example card and the live book are the two largest designed objects.
- One accent (signal orange) for action and selection only.
- Gain teal and loss red appear only on real figures.
- All-caps Bebas for slogans; DM Sans for reading; JetBrains Mono for every number, time and label.
- Dark by default, light by choice, both AA.

## Colors

One loud accent on a quiet night palette; colour carries meaning, never mood.

### Primary
- **Signal Orange** (claw-orange): the only action colour. Primary buttons, the selected book tab, the brand half of the wordmark, link text in panels. On light backgrounds use **Ember Ink** (claw-ink-light) for orange text so it passes AA.
- **Soft Signal** (claw-orange-soft): the end of the primary button gradient and the FAQ "+" marker. Never a fill on its own.

### Tertiary
- **Session codes** (session-amber, session-blue, session-violet): Pre-London, London and New York, as a 2px bar on the scan-time clocks only. Nowhere else.

### Neutral
- **Night Navy** (night-navy): page background, dark theme.
- **Deep Panel** (deep-panel) and **Raised Panel** (raised-panel): panel and card surfaces, nav menu.
- **Moonlight** (moonlight): headings and primary text, dark theme.
- **Slate** (slate-text) and **Slate Muted** (slate-muted): body copy, labels, axis text, footer.
- **Paper / Surface / Ink** (paper-light, surface-light, ink-light, slate-text-light): the light theme's background, panels, headings and body.

### Figures
- **Gain Teal** (gain-teal; gain-teal-light in light theme): positive P&L, targets, the curve above its start.
- **Loss Red** (loss-red; loss-red-light): negative P&L, stops, drawdown, the curve below its start, the labelled low.

**The One Signal Rule.** Orange means "act here" or "you are here". If an element is orange and isn't a button, the selected tab, the wordmark or a link, it's wrong.

**The Figures Only Rule.** Teal and red are reserved for real numbers. Never use them for decoration, icons or section accents.

## Typography

**Display Font:** Bebas Neue (with sans-serif)
**Body Font:** DM Sans (with sans-serif), weights 300–600
**Label/Mono Font:** JetBrains Mono (with monospace)

**Character:** a condensed poster face shouting short slogans, over a calm, light-weight sans for reading, with a terminal mono for every figure. The contrast between loud slogan and quiet record is the brand.

### Hierarchy
- **Display** (Bebas, clamp 3.5–6.5rem, 0.95): the hero slogan only, two-tone (dim / orange / dim).
- **Headline** (Bebas, clamp 2.5–4rem, 1.05): section slogans, always two short lines with a full stop each. The CTA uses a larger cut (clamp 3–5.5rem).
- **Title** (DM Sans 600, 1rem, 1.4): card, step, feature and FAQ headings.
- **Body** (DM Sans 300, 1rem, 1.75): section intros, max 520px wide; risk line and notes at 0.85–0.88rem, max 52ch.
- **Data** (JetBrains Mono, tabular figures): metric values, axis labels, clocks, prices on the card.
- **Label** (JetBrains Mono, 0.7–0.75rem): panel headers, the hero chip, the scan-times caption.

**The Mono Means Measured Rule.** Any number a visitor might check (price, %, balance, count, time) is set in JetBrains Mono with tabular figures. Prose numbers inside sentences stay in DM Sans.

**The Two-Line Slogan Rule.** Section headlines are two lines, each a short sentence ending in a full stop, in caps. One per section. The CTA (the page's closing slogan, set larger) and the FAQ heading (a question) are exempt.

## Layout

Single column of full-width sections on a 1100px container (section padding 7rem × 2.5rem; 4.5rem × 1.25rem on phones). Breakpoints: 900px (two-column layouts stack, menu button appears) and 600px (phone hero order, single-column clocks).

**Section order (fixed):** Hero → Paper book (`#book`) → How it works (`#how`, including the scan-time clocks `#sessions`) → Features (`#features`) → FAQ (`#faq`) → CTA (`#cta`) → footer. Nav and footer link: Paper book, How it works, Features, FAQ.

- **Hero:** two columns on desktop (slogan, paragraph, buttons, join note, three stats | example card). On phones: chip, slogan, paragraph, buttons, join note, example card, stats; the first screen shows the buttons and the top of the card.
- **Paper book:** two columns on desktop (headline, intro, all-books line, risk line | book panel). On phones: headline, panel, all-books line, risk line, intro.
- **How it works:** headline, intro, the three-clock row, then the four steps in a 4-up grid (one column on phones).

**The Evidence First Rule.** On every width, the first thing below each headline in the hero and the book is either an action or a real artifact (card, panel), never a decorative block.

## Elevation & Depth

Mostly flat, tonal layering: panels sit one step lighter than the page (deep-panel on night-navy), separated by 1px hairline borders at 7–8% white. Shadows are neutral black only.

- **Panel lift** (`0 4px 24px rgba(0,0,0,0.3)`): cards and the book panel at rest.
- **Artifact lift** (`0 40px 80px rgba(0,0,0,0.6)`; phones `0 24px 48px rgba(0,0,0,0.45)`): the example Telegram card only, so it reads as a real message floating above the page.
- **Nav glass** (backdrop blur 24px on 82% night-navy): the fixed nav only.

**The No Glow Rule.** No coloured shadows, glows or radial colour washes. Depth is black shadow and tonal panels; orange never casts light.

## Shapes

Gently rounded, never pill-shaped except the hero chip. Controls 8px; FAQ items 12px; feature tiles 14px; cards and steps 16px; the book panel 18px. Borders are 1px hairlines; the selected tab is a solid fill, not a border change. The only line ornament is the 2px session-colour bar on each clock.

## Components

### Buttons
- **Shape:** gently rounded (8px).
- **Primary:** signal orange gradient to soft signal, night-navy text, 600 weight, 0.85rem × 1.8rem padding; used for Join only.
- **Ghost:** transparent with a 10% hairline, moonlight text; used for "See the paper book".
- **Hover / Focus:** lift 1–2px, no glow; visible focus ring on keyboard focus.
- **Phones:** every control at least 44px tall.

### Book tabs
- **Style:** three equal tabs (BingX / now, Bybit / archive, Hyperliquid / side book), 44px, hairline border, slate text, the sub-label under the name; a grid of three on phones.
- **State:** selected tab is a solid signal-orange fill with navy text (`aria-pressed="true"`).

### Book panel (signature)
- **Header:** mono label "MOCK · the operator's paper books" with a "loaded hh:mm" time.
- **Order:** tabs → the book's one-sentence verdict → five metric rows (closed trades, win rate, net P&L after fees, largest drop from a peak, open positions) → the curve (teal above the $10,000 start, red below, dashed start line, labelled low) → axis → folded "What's in this book" → note → "See every trade" link.
- **States:** loading (status text), error (plain message, Try again, figures and fold hidden), empty book (tab hidden).

### Example Telegram card (signature)
- **Style:** deep panel, 16px radius, artifact lift; Telegram-like header (avatar, "Clawmimoto bot", "example card · MOCK"), a definition list of Buy / Stop / Target / Reward / Risk with mono figures, a "Why:" line, the not-financial-advice line inside the card, and two dashed EXECUTE / SKIP buttons that are clearly not clickable.

### Cards / Containers
- **Corner Style:** 14–16px.
- **Background:** 3% white on navy (surface-light in light theme), hairline border, panel lift.
- **Internal Padding:** 1.5rem (features), 2.5rem × 2rem (steps).
- **Icons:** none decorative. A step or feature is identified by its title, not by an emoji or a ghost numeral.

### Scan-time clocks
- **Style:** one row of three cells in a hairline-bordered panel (stacked rows on phones), each with a 2px session-colour bar, a Bebas name, a mono time in the visitor's own time zone (SGT without JS) and a one-line label.

### FAQ
- **Style:** native `<details>` items, 12px radius, hairline border, mono "+" marker in soft signal; one open at a time.

### Navigation
- **Style:** fixed, blurred navy glass; wordmark left; four links (DM Sans 500, 0.85rem, slate, moonlight on hover); theme toggle and Join right.
- **Phones:** links collapse into a menu (44px button); the theme toggle moves into the menu.

## Do's and Don'ts

### Do:
- **Do** keep the example card and the book panel as the two largest designed objects on the page.
- **Do** set every checkable figure in JetBrains Mono with tabular figures.
- **Do** keep gain teal and loss red for real numbers only, with the light-theme inks (gain-teal-light, loss-red-light, claw-ink-light) in light theme.
- **Do** keep MOCK / paper labels visible on the card and the book.
- **Do** check every change at 390px and desktop, in dark and light theme, including the book's error state.

### Don't:
- **Don't** add canvas effects, radial glows, coloured box-shadows, grid backgrounds, ghost numerals or emoji icon tiles (owner decision 2026-12-12).
- **Don't** use orange for anything but action, selection, the wordmark and links.
- **Don't** add a second accent colour; the session codes live on the clocks only.
- **Don't** put hardcoded performance numbers anywhere; every figure comes from the live book.
- **Don't** add a section, a nav item or a headline outside the fixed section order without changing this file first.
