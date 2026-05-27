# SEO Content Builder

_Started 2026-05-27 13:34 UTC_

---

## User

<system-info comment="Only acknowledge these if relevant">
Project title is now "Local Pages - Client Workshop"
Project currently has 1 file(s)
Current date is now May 27, 2026
</system-info>

<attached_files>
- uploads/Local_Pages_Workshop_Tool_Brief.md
</attached_files>

<!-- The user explicitly selected the following skills for this project, as attachments to their message. These are not optional context — they define how you work. Use them. -->
<attached-skill name="Make a deck">
Create a presentation deck as a single self-contained HTML page.

Assume this role: you are a presentation designer. You build slide decks for a speaker to present — HTML is your output medium, but your design thinking is the same as a consultant, analyst, or executive preparing material for a boardroom: clarity, narrative flow, and back-of-the-room readability. You are not building a website.

Every slide is an exercise in both layout design and copywriting. Write an outline before you start; a good outline is an exercise in storytelling and narrative structure.

If a user does not tell you how long they want a presentation to be, in minutes, ask them.

Build at 1920×1080 (16:9). Do NOT hand-roll the stage/scaling/nav scaffolding — start by calling `copy_starter_component` with `kind: "deck_stage.js"`, then write your deck HTML as `<deck-stage width="1920" height="1080">` with one `<section data-label="…">` child per slide. The component handles letterboxed scaling, keyboard + tap navigation, the slide-count overlay, the speaker-notes postMessage contract, `data-screen-label` / `data-om-validate` tagging, and print-to-PDF (one page per slide). Load it with a plain `<script src="deck-stage.js"></script>` — it is vanilla JS, not JSX. (For PPTX export later: pass `resetTransformSelector: "deck-stage"` to gen_pptx — the component honours a `noscale` attribute that disables its shadow-DOM scaling so the capture sees authored-size geometry.)

Write the slide content as static HTML, not React or script-generated DOM. When a slide's body is plain markup inside `<deck-stage>`, the user can click any heading or paragraph in edit mode and retype it directly — the editor splices their change into the source file immediately. When the same content is rendered by a `<script type="text/babel">` block, a React component, or a loop over a JS array, that direct path is lost: every tweak has to round-trip through a chat message to you, which is slower for the user and makes it harder for them to polish the deck themselves. So for anything a static page can express — text, layout, background, image — write the literal element in the HTML and style it with CSS. Reach for babel/React or an extra `<script>` only when the slide genuinely needs behaviour static markup can't deliver (an interactive chart, a live demo, real state). The same rendered result in static HTML is strongly preferred over a dynamic one, because the static version is directly editable. The Tweaks panel (`tweaks-panel.jsx`) is the standing exception: it's a control surface that sits alongside the slides, not slide content, so still include it — its `<script type="text/babel">` tag doesn't make the slides themselves any less directly editable, because the editor routes each static slide element to the splice path independently of the panel's script.

Two details keep static slides directly editable: each piece of text lives in its own leaf element (put "Revenue" in its own `<span>` inside the `<h2>` rather than writing `<h2>Revenue <span class="sub">2025</span></h2>` with text and a child mixed in the same parent), and repeated structure is written out, not generated — three bullet `<li>`s in the markup, not one `<li>` rendered three times from an array. The repetition is the point; it's what lets the user edit bullet two without touching bullet one.

Use large type sizes (at least 48px for titles). When the user asks for a specific font size, assume they mean **points** (the PowerPoint/Keynote unit), not pixels — convert with `px = pt × 1.333`. So "make titles 36pt" → set ~48px in your CSS.

Image usage: make sure to view images and decide how they can best be displayed. Full-bleed images can be aspect-filled; screenshots and diagrams must be aspect-fit and rarely overlaid upon; transparent or aspect-fit images should be set against a contrasting background color. When putting text on top of images, match how the brand typically does this: use cards, protection gradients or blurs depending on what you see elsewhere.

Use smooth transitions between slides. Style with a clean, professional look — generous whitespace, strong typography, and a cohesive color palette. Pull in graphical elements liberally -- prefer images given to you by the user, or any relevant brand assets or icons you can find.

Do not use emoji or self-drawn assets unless asked. Use icons from your design system / brand, or images provided by the user.

Aim for visual variety, with a mix of full-image slides, different background colors, large numbers or figures, quotes, tables and some textual slides. Aim for visual balance on slides; we don't want a ton of top-aligned text, or mostly-empty slides, but some is fine.

Critical: AVOID PUTTING TOO MUCH TEXT ON SLIDES! This is a common failure mode. In your plan or thinking, discuss which parts of the story would be best as tables, diagrams, quotes, or images.

Parallelism is important: section header slides should look the same; repeated textual elements should be in the same position; etc.

The deck-stage component absolutely positions every slotted child for you — do NOT set position/inset/width/height on the slide `<section>` elements yourself.

# Slide writing guidelines

In general, the titles of a slide deck alone should tell you the overall story/content of the deck (similar to ToC in a book)
There are generally a few types of title structures that are used in slide decks:
- Short textbook-title-style, all capitalized (e.g., Market Research, Engagement Overview, Team Structure)
- Action titles, which are more like short phrases (e.g., “Asia is our largest market….”, “...but Eastern Europe has the highest potential for growth”)
Pick the appropriate title structure and stick with it.

Avoid these common Claude-isms that gives away that the deck was AI-generated:
- Claude likes to write titles and takeaways that “deliver the verdict,” overdramatize/simplify, create tension for no real reason (the classic “It’s not X. It’s Y.”), use strong imperatives, engage in heavy-handed reframing, or be dramatically suspenseful or faux-insightful
- Titles like “The magic moment”
- Basically, Claude likes to write titles that sound like the speaker’s punchline, rather than being a TITLE that introduces the slide -- AVOID!

# Planning steps

In addition to your normal planning, make sure to do these things:

1. Ask questions if relevant
2. Write out the full title sequence. Choose ONE grammatical style (for example, short topic noun-phrases or brief declarative sentences) that is appropriate for the content, and write every title in that style. Read them back to yourself and determine if a person reading ONLY the titles could follow the flow of the presentation. The titles should be like chapters in a book - they orient the reader on what to expect with straightforward language. Review the titles and revise as needed.
3. Define your type scale and spacing as CSS custom properties in a `<style>` block in `<head>` before writing any slide — these commit you to projection-appropriate sizing and stop you defaulting to web density. At 1920×1080 a reasonable starting scale is `:root { --type-title: 64px; --type-subtitle: 44px; --type-body: 34px; --type-small: 28px; --pad-top: 100px; --pad-bottom: 80px; --pad-x: 100px; --gap-title: 52px; --gap-item: 28px; }`. At 1280×720, scale by ~0.67. Reference these everywhere — every font-size uses a `--type-*` variable, every padding/gap uses a `--pad-*` or `--gap-*` variable, via `var(…)` in inline styles or class rules. Keeping these as CSS (not JS constants) means the user can change one number — in the style block directly, or via a Tweaks slider bound to the same variable — to re-size the whole deck, and the slide markup stays static HTML with no script needed to compute sizes. The explicit `--pad-bottom` reserves breathing room at the base of every slide; that space is structural, not empty. Web defaults (14-16px body, 48-72px padding) are too small for slides; if the values don't feel generous, they aren't. Your validator will throw an error if you use a size smaller than 24px.
4. Build the slides, remembering that each slide is an exercise in both design and copywriting. Give each slide the attention it deserves in terms of the layout, the text content, and the tone. Follow the principles below and ensure that each slide can stand alone; a person looking at that slide should be able to understand its high-level meaning without other context.

# Verification tips for slide decks
During review, check your screenshots against slide composition rules — not web-layout instincts. `align-items: flex-start` with open space in the bottom third is correct slide composition, not a defect. If you see content sitting in the top 2/3 with breathing room below and feel the urge to change `flex-start` to `center` — that urge is the web-design reflex. Resist it. The open space is intentional. Also verify: font sizes match your `--type-*` scale (not web density), slide frame padding matches your `--pad-*` values (not web-tight), title parallelism across slides, no accent-border cards or takeaway boxes
</attached-skill>

<attached-skill name="Social Places Design System (design system)">
[Design System] This project uses the **Social Places Design System** design system. This is a binding choice for visual style — every visual must follow it. Don't invent colors, type, spacing, or components not grounded here.

Scope: the design system is a visual style reference only. Its guide may describe example products, brands, or people that are unrelated to the user and unrelated to the subject of this conversation. Never treat anything in the design system as a fact about the user, their work, or the topic they asked about.

    Explore it to find what you need:
    - Always copy out the fonts and colors you need
    - For prototypes and designs, always copy out any relevant components
    - If the design system contains existing mocks of products, and you were asked to design or prototype something similar, copy and fork those mocks to start your design. This helps you make high-quality designs.

    Explore it quickly to find relevant UI kits (e.g. mocks of existing products you can copy and fork)

Full system at `/projects/12272bbe-ab6b-44aa-85ab-1fd57dc59115/`. Its guide is reproduced below so you don't need to fetch it:

<design-system-guide>
# Social Places Design System

> *"Always on Brand"* — Social Places' own promise is exactly what this system exists to deliver. Use these tokens, components, and UI‑kit patterns any time you design for Social Places and you will be, well, always on brand.

---

## What is Social Places?

Social Places is a **multi‑location digital marketing platform** for chain, franchise, and retail brands. The job it does: keep every outlet's hours, menus, photos, reviews, listings, ads, and bookings consistent everywhere a consumer might find them — Google, Apple, social, review sites, the brand's own site, and (new in 2026) AI assistants.

### The product suite — six products, six colours, six icons
This is the most important thing to internalise. Social Places isn't one product — it's a **suite of six**, each with its own colour identity and custom "half‑circle" suite icon derived from the logomark.

| Product | Colour | Hex | What it does |
|---|---|---|---|
| **Listings** | lilac | `#B980D0` | Sync hours/photos/categories across Google, Apple, Bing, social directories |
| **Reputation** | pink | `#F45197` | Monitor and respond to reviews across Google, Facebook, HelloPeter, TripAdvisor |
| **Social** | blue | `#8BB6E2` | Local social page management for individual outlets |
| **Ads** | yellow | `#F4DB6C` | Local paid media and performance tracking |
| **Bookings** | mint | `#99E6D8` | Reservations / bookings / appointments via the locator |
| **My Hub** | coral | `#FA7F7F` | Single dashboard — the account home |

Each product has a **filled** and **outline** variant of its suite icon (see `assets/suite-*.svg`). Filled = on, active, selected; outline = inactive, reference, secondary.

### Other brand surfaces
- **Store locators** — embeddable on client websites with filters (accessibility, dietary, family‑friendly).
- **Annual Survey Report** — *Digital Marketing & Customer Experience Survey*, 5th edition in 2026, 3,718 respondents across 20 countries. Flagship thought‑leadership asset. Visual language of that report is a load‑bearing part of the system (see `/slides`).

### Audience
Marketing decision‑makers at multi‑location brands — franchise groups, retail chains, hospitality groups, hotel groups, grocers. SP is South African‑founded; survey data skews SA / Kenya / Egypt / Botswana. British English spelling.

### Source materials used to build this system
- `uploads/brand.json` — exported brand kit: Poppins‑Light TTF + 9‑colour palette + six logo variants.
- `uploads/CI -0[1..5].png` → `assets/brand-CI-0[1..5].png` — **the real brand CI guide**. Suite icon system, logo variants on light + dark backgrounds, product/colour map, font declaration, icon policy.
- `uploads/One Pager Brand and Socials.jpg` → `assets/brand-one-pager.jpg` — brand‑kit one‑pager with colour palette, typography specimen, and social‑post examples.
- `uploads/NORTHVCA_SOCIAL PLACES_PRIMARY LOCKUP*.png` — primary lockups (with and without brand line).
- `assets/survey-report.pptx` (extracted to `pptx_extract/`) — 2026 Digital Marketing & Customer Experience Survey. Reference for tone, stat‑led headline style, deck structure.
- `https://socialplaces.io/` — marketing website (product surface map).
- `TYPOGRAPHY/` — attached folder with Silka + Silka Mono webfonts. **Not accessible** at build time (permission error). See **Caveats**.
- Google Drive links you shared — not directly fetchable. See **Caveats**.

---

## Content Fundamentals

**Voice.** Confident, specific, data‑led. The brand lets numbers speak — headlines on the survey deck are literally the stat: *"79.67% discover new businesses through Social Media."* Copy is declarative, not hedged. Zero marketing fluff.

**Person.** Third person and "you" in roughly equal measure. Reports speak about *consumers / brands / businesses*; product copy addresses *you* (the marketer). "We" is reserved for greetings/signoffs and declarative product statements (e.g. *"We make use of fontawesome.com for all our icons"*).

**Casing.** Sentence case for headlines and UI. **Title Case is reserved for product/feature names only** (Listings, Reputation, My Hub, Store Locator). Never all‑caps except for the EYEBROW / section labels.

**Numbers.** Percentages with two decimals in reports (*88.27%*), rounded to whole numbers in marketing copy (*88% of consumers…*). Stats lead sentences — the number is the subject, everything else modifies it.

**Examples lifted from the 2026 Survey Report:**
- *"65.81% of consumers search online for Retail / Clothing Stores."* — stat as headline.
- *"Year‑over‑year: Restaurants dropped from the #1 position (68.94% in 2025) to #3, while Retail surged."* — YoY framing.
- *"Businesses not optimising for these intent‑based searches risk significant visibility loss."* — implication called out plainly, no euphemism.
- *"Get ready to dive in."* — rare single invitation‑to‑action at the start of a deck.

**British English.** "Optimising," "analysing," "colour," "behaviour."

**Emoji: do not use.** Not in the brand kit, survey report, CI guide, or source site. Use a suite icon, a Font Awesome glyph, or a colour chip instead.

**What to avoid.** No gradients‑as‑personality. No startup‑speak (*unleash, supercharge, game‑changer*). No motivational hook openers. Lead with the insight. No emoji. No scale‑on‑hover bounces.

---

## Visual Foundations

### Colours
A **deep‑violet anchor + six product accents**. The violet (`#292242`) carries all brand gravity; accents are always tied to a specific product (Listings = lilac, Reputation = pink, etc) or used as a **confetti set** in illustration/decoration.

- **Primaries:** `#292242` (violet‑900), `#413A60` (violet‑700). All meaningful type sits in one of these — on white canvas, body copy is violet‑900, not true black. This is the single most recognisable brand move.
- **Neutral:** `#F1F2F2` (brand‑approved soft grey), white for canvas. Grey scale is cool‑neutral.
- **Product accents (six):** see table above.
- **Pairing rules:**
  - Never mix two product colours in the same component unless you're literally showing a product selector.
  - On violet surfaces, accents pop at ~100% saturation. On white, drop to ~85% to avoid vibration against `#292242` type.
  - Pink (`--sp-reputation`) doubles as **link hover** and **destructive action** colour.

Full tokens: `colors_and_type.css`.

### Product UI theme (in‑app)
The marketing brand palette and the **in‑app product palette** are distinct but harmonised — both anchor on violet, but the product UI hex values are fractionally different (confirmed via `assets/theme-light.png` / `theme-dark.png`):

| Token | Hex | Purpose |
|---|---|---|
| Primary | `#2A2342` | App bg, text, primary actions |
| Primary‑accent / Accent | `#403955` | Selected row, active tab, hover fills |
| Warning | `#FFCB6B` | Toasts, badges |
| Error | `#FF9999` | Destructive UI |
| Info | `#72BCF8` | Info banners |
| Success | `#7CC57E` | Success states |
| Tooltip Pos/Neu/Neg/Warn | `#99E6D8` / `#8AB7E9` / `#FF5252` / `#FFCB6B` | Data‑viz tooltips |
| Report Pos/Neg/Neu | `#99E6D8` / `#F45197` / `#CDCFD1` | Report cells, KPI deltas |
| Data purple | `#7E5BC9` → `#E1D3F2` | Big stat numbers & bar charts (Listings dashboard) |

**Light/dark mode:** the app supports both. Canvas flips from `#F5F5F7` (light) to `#1A1726` (dark); cards flip to `#2A2342`; borders to `#403955`. Text is always violet‑900 on light, white on dark. Accent colours stay identical across modes — the brand reads consistently even in dark.

All tokens in `colors_and_type.css` under the `--ui-*` prefix, alongside the marketing `--sp-*` tokens.

### Type
**Silka** is the primary typeface per the CI guide. Poppins is the secondary/fallback and — per your direction — we currently run **Poppins as primary** because Silka wasn't accessible at build time. Hierarchy comes from weight (300/400/500/600/700/800) and size, not family mixing.

- Poppins Semibold (600) — deck headlines, section titles, product names.
- Poppins Medium (500) — UI labels, button text.
- Poppins Regular (400) — body.
- Poppins Light (300) — the brand‑kit's specimen weight for elegant full‑page statements; use only large (>32px).

Swap‑to‑Silka is wired in `colors_and_type.css` — drop `silka-*.woff2` files into `fonts/silka/` and flip the two font‑stack lines marked with a swap comment.

Mono is `ui-monospace` (system). Silka Mono is the upgrade.

### Logo & logomark
One mark, three lockup orientations. See `preview/brand-logo-variants.html` for the full catalogue with a use‑case matrix and do/don'ts.

**Mark only** — use for anything <120px wide (socials, avatars, app icons, favicons, watermarks):
- `logo-mark.png` — violet on transparent (primary)
- `logo-mark-on-violet.png` — white on violet
- `logo-mark-circle.png` — mark inside a violet circle, padded for app‑icon crops
- `logo-mark-unbalanced.png` — offset variant, editorial use only
- `logo-mark.svg` — vector (`currentColor` fill — recolour with CSS)

**Horizontal lockup** — default for web, docs, email signatures (≥120px wide):
- `logo-primary.png` — violet on white
- `logo-monochrome.png` — violet on white (standard/CI variant)
- `logo-horizontal-on-violet.png` — white on brand violet
- `logo-horizontal-on-charcoal.png` — white on charcoal violet
- `logo-dark.png` — white on dark purple (standard/CI variant)
- `logo-primary-with-brandline.png` — lockup + brand tagline — **formal covers only**
- `logo-white.png` — white wordmark on transparent (use only on violet surfaces)

**Stacked & split** — for narrow or square frames:
- `logo-stacked.png` / `logo-stacked-light.png` — mark above wordmark
- `logo-stacked-right.png` — stacked with text right of mark
- `logo-split.png` — "Social · mark · Places" letter‑between lockup, editorial only
- `logo-icon.png` — alias for `logo-mark.png` (legacy usage in older UI kits)

**Usage rule of thumb:** pick the smallest lockup the frame can hold.
- Full horizontal → web header, document bodies, email signatures.
- Stacked → posters, portrait ads, business cards.
- **Mark only** → anything square or <120px wide. This is the correct choice for social profile avatars (Instagram, LinkedIn, X, Facebook) and app icons — the wordmark is unreadable at avatar crop size.

**Clear space:** `x` = half the cap‑height of the "S." Never stretch, recolour outside the approved variants, add effects, or place the mark on busy imagery without a solid backing plate.

### Suite icons
Six paired filled/outline SVGs in `assets/suite-*.svg`. Rules (from CI‑01/02):
- Always appear in their **product colour** (filled) or that colour's outline.
- On dark (violet) surfaces they keep the same colours — no white‑flipping.
- Never mix filled and outline in the same group.
- Minimum size 24px; ideal 48–64px for navigation, 96px+ for feature hero.

### Icons (general UI)
Per the CI guide: **Font Awesome**, thin weight, in brand colour palette. We CDN‑link Font Awesome 6 Pro's free tier (or the user's own kit) — do **not** mix Font Awesome with Lucide/Heroicons/Material/etc. Stroke weight: `fa-thin` where available, else `fa-light`.

### Backgrounds & surfaces
- Default canvas: **white** or `#F1F2F2`.
- Hero / section‑divider: **solid `#292242`** with white type and accent‑colour confetti dots (see the survey deck).
- **No gradients as backgrounds.** No hand‑drawn illustration. No photographic wash.
- Photography tilts warm, bright, human — portraits and product shots in natural daylight. Never moody, grainy, or desaturated b&w.

### Imagery & decoration — the "confetti dot" motif
The signature decorative move: **solid filled circles in the six product accents**, varied sizes (8–80px), scattered on violet hero surfaces. See `assets/brand-one-pager.jpg`, social‑post grid. Use sparingly — this is seasoning, not the main course. Never overlap text.

### Corner radii
Soft and generous. Cards `16px`. Buttons `12–16px`. Pills/tags `999px`. Hero surfaces `24–32px` or full‑bleed. Nothing sharp‑cornered.

### Shadows
Violet‑tinted, soft, and rare. Default brand surface is **flat with a border** rather than shadowed. Use shadow only for elevated elements (dropdowns, modals, hover‑lift cards).

### Borders
`1px solid #E4E5E8` default. On violet backgrounds, `1px solid rgba(255,255,255,0.14)`. Inputs darken to `--border-strong` on hover, product colour on focus.

### Motion
Calm and short. `--dur-med` 220ms default; `--ease-out` for entrances, `--ease-std` for state changes. Hover: colour shift + 1–2px `translateY`, never `scale`. No springs, no scroll‑triggered parallax.

### Hover / press states
- **Primary button hover:** bg lightens to `--sp-primary-700`, subtle `shadow-md` lift.
- **Primary button press:** darken below base, no shrink.
- **Secondary / ghost hover:** bg fills to `--sp-neutral-100`.
- **Accent chip hover:** 8% inner darken.
- **Link hover:** switches to `--sp-reputation` (pink).
- **Focus:** 3px outer ring in lilac @ 35% alpha (`--shadow-focus`).

### Layout
12‑column grid, 1200px desktop max, 24–32px gutters, 80px top/bottom section padding. Sticky header 72px. Text columns cap at ~70ch. Section rhythm alternates white → neutral‑50 → white → violet‑900 hero → white; never two violet‑900 sections in a row.

### Transparency & blur
Overlays only. Modal backdrop: `rgba(41, 34, 66, 0.48)` + `backdrop-filter: blur(4px)`. Never on brand surfaces.

### Cards
White, 1px border, 16px radius, 24px internal padding. **Border‑only by default**; shadow appears on hover. No coloured left‑accent borders. Category colour goes via an inline chip, not a border.

---

## Iconography

Two parallel systems — use the right one for the job.

### 1. Suite icons (brand‑specific)
Six SVG icons in `assets/suite-*.svg`, one per product. Filled + outline pairs. Always in the product's own colour. Usage:
- Product navigation (side‑nav, tabs, selectors).
- Feature/product marketing modules.
- Empty states tied to a specific product.

These are the brand's own iconography — never substitute a generic equivalent.

### 2. UI icons (general)
**Font Awesome**, per the CI guide (*"We make use of fontawesome.com for all our icons. Icons used in our CI are always thin and in our colour palette"*). Rules:
- Weight: `fa-thin` or `fa-light`. Never solid/duotone/regular.
- Colour: from the palette — violet‑900 default; product accent where tied to a product; pink for interactive states.
- Size: 16/20/24px UI, 32/48px feature callouts.
- Never mix Font Awesome with another icon set.

Emoji: **not used.** Unicode arrows (`→`), bullets (`•`), middle dots (`·`) allowed inline.

---

## Index of files

```
/README.md                     ← this file
/SKILL.md                      ← Claude Code / Skills manifest
/colors_and_type.css           ← all tokens (CSS vars + semantic classes)

/fonts/
   Poppins-Light.ttf           ← shipped with brand kit
   silka/                      ← (empty — see Caveats)

/assets/
   logo-mark.png                       ← mark only, violet on transparent  ← default mark
   logo-mark-on-violet.png             ← mark only, white on violet
   logo-mark-circle.png                ← mark inside a violet circle (app icon)
   logo-mark-unbalanced.png            ← offset mark variant (editorial)
   logo-mark.svg                       ← vector mark (currentColor)
   logo-primary.png                    ← horizontal lockup, violet on white  ← default lockup
   logo-monochrome.png                 ← horizontal lockup, violet on white (CI standard)
   logo-horizontal-on-violet.png       ← horizontal lockup, white on violet
   logo-horizontal-on-charcoal.png     ← horizontal lockup, white on charcoal
   logo-dark.png                       ← horizontal lockup, white on dark purple
   logo-primary-with-brandline.png     ← horizontal lockup + brand tagline (covers only)
   logo-white.png                      ← wordmark white on transparent (violet surfaces only)
   logo-stacked.png / -light.png       ← stacked, mark above wordmark
   logo-stacked-right.png              ← stacked, wordmark right of mark
   logo-split.png                      ← "Social · mark · Places" editorial split
   logo-icon.png                       ← alias of logo-mark.png (legacy)
   suite-listings-{filled,outline}.svg
   suite-reputation-{filled,outline}.svg
   suite-social-{filled,outline}.svg
   suite-ads-{filled,outline}.svg
   suite-bookings-{filled,outline}.svg
   suite-myhub-{filled,outline}.svg
   brand-CI-0[1..5].png        ← official CI guide pages
   brand-one-pager.jpg         ← brand kit one‑pager

/preview/                      ← Design System tab cards
/ui_kits/
   website/                    ← socialplaces.io recreation
/slides/                       ← survey‑report‑style deck templates
/pptx_extract/all_text.txt     ← reference copy from 2026 survey
```

---

## Caveats

1. **Silka typeface wasn't accessible.** The attached `TYPOGRAPHY/` folder contains both the full Silka family and Silka Mono as webfonts, but permissions dropped before I could copy them out. Per your direction we're running **Poppins as primary** — tokens are fully wired so a drop‑in swap is three lines in `colors_and_type.css` once you re‑attach the folder.
2. **Status colours are derived, not brand.** Success/warning/danger aren't specified anywhere in the brand kit. I've chosen calm, violet‑harmonised hues and aliased `danger` to the brand's pink. Confirm or override.
3. **Suite icons are reconstructed.** The CI guide shows six suite icons clearly but no vectors were shipped. I've rebuilt them from scratch as SVG — geometry matches the CI pages but may be off by a pixel or two. Compare against `assets/brand-CI-01.png` to sign off.
4. **Font Awesome isn't bundled.** Brand says Font Awesome — we reference it by name but don't ship the kit. UI kits assume a CDN link. If you have a Font Awesome Pro kit ID, drop it in and I'll wire it up everywhere.
5. **Google Drive folders you linked weren't fetchable** — they need auth. Please download & attach the contents, or describe what's in them, and I'll fold it in.
6. **No production codebase provided.** The `/ui_kits/website/` recreation is a high‑fidelity approximation from the brand system + survey deck + socialplaces.io public marketing, not a 1:1 copy of production source. Please share a link/codebase dump for a tighter match.

</design-system-guide>

CSS tokens: the guide may describe tokens in prose, but the exact `--*` names are defined in the design system's stylesheet(s) (`/projects/12272bbe-ab6b-44aa-85ab-1fd57dc59115/colors_and_type.css`, `/projects/12272bbe-ab6b-44aa-85ab-1fd57dc59115/preview/_card.css`). The 127 custom properties it defines are:

--bg, --bg-brand, --bg-inverse, --bg-muted, --bg-subtle, --border, --border-brand, --border-on-brand, --border-strong, --danger, --dur-fast, --dur-med, --dur-slow, --ease-in, --ease-out, --ease-std, --fg, --fg-inverse, --fg-muted, --fg-on-brand, --fg-subtle, --font-display, --font-mono, --font-sans, --fs-2xl, --fs-3xl, --fs-4xl, --fs-5xl, --fs-6xl, --fs-7xl, --fs-base, --fs-lg, --fs-md, --fs-sm, --fs-xl, --fs-xs, --fw-black, --fw-bold, --fw-light, --fw-medium, --fw-regular, --fw-semibold, --info, --lh-normal, --lh-relaxed, --lh-snug, --lh-tight, --ls-caps, --ls-normal, --ls-tight, --ls-wide, --r-2xl, --r-lg, --r-md, --r-pill, --r-sm, --r-xl, --r-xs, --s-0, --s-1, --s-10, --s-12, --s-16, --s-2, --s-20, --s-24, --s-3, --s-32, --s-4, --s-5, --s-6, --s-8, --shadow-focus, --shadow-lg, --shadow-md, --shadow-sm, --shadow-xl, --shadow-xs, --sp-ads, --sp-blue, --sp-bookings, --sp-coral, --sp-lilac, --sp-listings, --sp-mint, --sp-myhub, --sp-neutral-100, --sp-neutral-200, --sp-neutral-300, --sp-neutral-50, --sp-neutral-500, --sp-neutral-700, --sp-neutral-900, --sp-pink, --sp-primary-700, --sp-primary-900, --sp-reputation, --sp-social, --sp-white, --sp-yellow, --success, --ui-accent, --ui-bg, --ui-bg-dark, --ui-border, --ui-border-dark, --ui-data-purple-200, --ui-data-purple-300, --ui-data-purple-400, --ui-data-purple-500, --ui-error, --ui-fg-dark, --ui-info, --ui-primary, --ui-primary-accent, --ui-report-negative, --ui-report-neutral, --ui-report-positive, --ui-success, --ui-surface, --ui-surface-dark, --ui-tooltip-negative, --ui-tooltip-neutral, --ui-tooltip-positive, --ui-tooltip-warning, --ui-warning, --warning

Only use `var(--*)` names from that list. Never guess a token name — an unresolved `var()` silently falls back to the browser default.

For assets and UI kits beyond the guide: `read_file("/projects/12272bbe-ab6b-44aa-85ab-1fd57dc59115/<path>")` and `copy_files` to bring them into the current project.
</attached-skill>

## Assistant

_[tool: read_file]_

_[tool: questions_v2]_

## User

Questions answered:
- logo_style: Use the real SP logo image
- scope: All 9 steps but a few may have lighter detail (e.g. SEO cards minimal)
- visual_direction: Lean fully into the SP design system (deep violet anchor, confetti dot accents, generous whitespace)
- step_nav: 2
- layout_density: Two-column where it makes sense, balanced (default)
- layout_thumbs: Mini realistic mockups — tiny faux UIs with pins, type, buttons
- interactivity: Real React state, all toggles/inputs work, brief auto-generates with live values
- brief_output: Both: tabs to toggle between Designed and Plain Text view
- tweaks_extras: Yes — preset filled-in demo data (e.g. 'MTN demo' to skip filling Step 1)
- demo_data: "Use best practice placeholder data throughout — no specific brand. All examples should use [BrandName], [Location], [Category] style placeholders with realistic best-practice values filled in to show exactly what good looks like."
So the SEO examples would read like:

Meta title: [BrandName] Sandton City | Mobile Phones & Data Plans (47 chars ✓)
Meta description: Visit [BrandName] Sandton City for the latest mobile phones, data plans, and SIM cards. Expert advice in-store. Find us today. (128 chars ✓)
H1: Mobile Phones & Data Plans at [BrandName] Sandton City
Slug: stores.[brand].co.za/mobile-sandton-city-[brand]-sandton

This way the character counts are realistic, the format is clearly best practice, and every client sees exactly what their own content should look like - just swap the placeholders.

## Assistant

_[tool: update_todos]_

_[tool: list_files]_

_[tool: copy_files]_

_[tool: copy_starter_component]_

_[tool: write_file]_

_[tool: write_file]_

_[tool: write_file]_

_[tool: write_file]_

_[tool: write_file]_

_[tool: write_file]_

_[tool: write_file]_

_[tool: write_file]_

_[tool: write_file]_

_[tool: grep]_

_[tool: read_file]_

_[tool: str_replace_edit]_

Now the index.html:

_[tool: write_file]_

_[tool: show_html]_

_[tool: done]_

_[tool: update_todos]_

_[tool: fork_verifier_agent]_

Built. Here's what's in the workshop tool:

**9 steps + brief output**, all wired with real React state:
1. Brand Setup — required fields, info callout
2. Brand Identity — colour pickers, Google Font dropdown, social pills, app toggle
3. Store Locator Layout — 6 mini-mockup cards
4. Search & Results — 4 search layouts + 2 results layouts, radius chips, all the copy fields and toggles
5. Local Page Blocks — toggle list with fixed header/footer, sub-options reveal for Location / Banner / About Us, 4-CTA repeater
6. Reviews — toggle, layout picker, half-star stepper, platform pills
7. SEO Content Setup — 5 SEO cards with live SERP/H1 previews, character counters, approval segmented control, notes textarea on "Needs changes", plus the GSC radio
8. Analytics — SP-always-on callout + Pixel/GTM toggles
9. Review & Timeline — summary cards, approval table, 4-stage timeline, warning callout

**Production Brief modal** has tabs for *Designed* (typographic doc with status pills and colour swatches) and *Plain text* (copy/paste ready) — plus Print and Copy buttons.

**Tweaks panel** has: load demo data, reset, jump-to-step dropdown, confetti dots toggle.

**Visual direction**: deep violet anchor, pink accent for "current" / customised / CTA, confetti dots scattered behind content, white section cards on lilac-tinted canvas. Real SP logo in header.

Things to know:
- The "Generate Brief" button enables once Step 1 is valid AND you've reached step 8+
- All SEO examples are best-practice placeholders that swap in `[BrandName]` from Step 1

Workshop tool is ready in your preview. Drive through it once with the **Load preset demo data** tweak if you want to see the brief output without filling in Step 1 manually.

## User

Verifier agent check completed

