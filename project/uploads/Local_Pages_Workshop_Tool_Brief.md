# Local Pages Workshop Tool — Design Brief

## What This Is

A browser-based interactive workshop tool that an Account Manager runs live with a client. It replaces the static SEO workshop PowerPoint. The AM navigates through screens with the client, clicking to confirm or change options. Platform defaults are pre-selected so the AM only touches what the client wants to change. At the end, the tool generates a copy-ready Production Brief that gets sent to Chris/Product.

---

## Tech Requirements

- React single-page app (no routing needed — one component, internal step state)
- SP brand colours throughout (see Colour Palette below)
- Poppins font (Google Fonts)
- Fully self-contained — no external API calls
- Mobile-aware but optimised for laptop screen (1280px+)
- All state in React useState — no localStorage needed

### Colour Palette

```
Purple (primary):  #413A60
Lilac:             #B980D0
Pink (accent):     #F45197
Yellow:            #F4DB6C
Teal:              #99E6D8
Blue:              #8AB7E9
Gray:              #9B9FA2
White:             #FFFFFF
Light bg:          #F7F5FC
```

---

## Global Layout

### Header (fixed, always visible)
- Left: Social Places logo (text: "SOCIAL PLACES" in #413A60, bold, Poppins)
- Centre: Progress bar showing current step / total steps, with step name
- Right: "Generate Brief" button (disabled until Step 8 complete; pink when active)

### Main area
- Step title (large, #413A60)
- Step subtitle / instruction (muted gray, smaller)
- Content area (varies per step)
- Navigation: "← Back" (ghost button left) and "Continue →" (solid purple button right)

### Footer (fixed)
- Small text: "Selections marked ✓ are platform defaults. Click any option to change."

---

## Step Structure

Total: **9 steps** + **1 summary/output screen**

---

## Step 1: Brand Setup

**Purpose:** Capture the basic brand information needed before anything else.

**Instruction text:** "Let's start with your brand basics. This information powers all your Local Pages."

### Fields (all text inputs):

| Field | Label | Placeholder | Required |
|---|---|---|---|
| Brand name | Brand name | e.g. MTN | Yes |
| Homepage URL | Main website URL | e.g. https://www.brand.co.za | Yes |
| Subdomain | Requested subdomain | e.g. stores.brand.co.za | Yes |
| Store count | Estimated number of locations | e.g. 400 | Yes |

### Below fields — info callout (blue tint):
> "The subdomain is where your Local Pages will live. It must be a subdomain of your main domain (e.g. stores.brand.co.za). Your DNS provider will need to add a CName record — we'll handle the SSL."

**No defaults for this step** — all fields must be filled in.

---

## Step 2: Brand Identity

**Purpose:** Capture brand colours and font so Chris can configure the theme.

**Instruction text:** "Your Local Pages will inherit your brand identity. Share the basics and we'll match your look."

### Colour pickers (3):

Each is a colour swatch (40×40px square) + hex input field + label.

| Swatch | Label | Default value |
|---|---|---|
| Primary colour | Primary colour (buttons, headings) | #413A60 (SP purple — user must change) |
| Accent colour | Accent colour (highlights, CTAs) | #B980D0 |

Add note: "Tip: Use your brand's hex codes from your CI document, or we can colour-pick from your website."

### Font selector:
- Dropdown of Google Fonts: Open Sans, Roboto, Montserrat, Poppins, Lato, Raleway, Nunito, Source Sans Pro, Inter, Playfair Display
- Label: "Brand font"
- Default: Open Sans

### Social media platforms:
- Multi-select pill buttons (toggle on/off)
- Options: Facebook, Instagram, TikTok, X (Twitter), YouTube, LinkedIn, WhatsApp, Pinterest
- Default: Facebook, Instagram selected
- Label: "Social media platforms to display"

### App store links toggle:
- Simple yes/no toggle: "Does your brand have a mobile app?"
- Default: No
- If Yes: show two text fields — Apple App Store URL, Google Play URL

---

## Step 3: Store Locator Layout

**Purpose:** The client picks the visual layout for the store locator search page.

**Instruction text:** "This is what your customers see when they search for a store. Pick the layout that best matches how you want it to look."

### Layout picker — 6 options displayed as cards (3×2 grid):

Each card shows:
- A labelled thumbnail image (SVG illustration of the layout — see descriptions below)
- A short label underneath
- Selected state: purple border + checkmark

**Layout options and descriptions:**

| # | Label | Description to illustrate |
|---|---|---|
| 1 ✓ (default) | Map right, list left | Search bar top, results list left column, map fills right side |
| 2 | Map left, list right | Mirror of option 1 |
| 3 | Map top, list below | Full-width map at top, results list below |
| 4 | List only, no map | Clean list view, no map panel |
| 5 | Search centred, map full | Floating search box centred over full-screen map |
| 6 | Conversational / form | Step-by-step search form, no map |

Only one can be selected at a time.

### Watermark toggle:
- "Show 'Powered by Social Places' watermark?"
- Default: Off

---

## Step 4: Search & Results Configuration

**Purpose:** Configure how the store search works.

**Instruction text:** "Set up how customers will search for your stores and how results are displayed."

### Search layout (4 options, visual card picker, same style as Step 3):

| # | Label | Default |
|---|---|---|
| 1 ✓ | Standard with filters bar | Yes |
| 2 | Clean with inline filters | No |
| 3 | Minimal, location button centred | No |
| 4 | Compact, filters collapsed | No |

### Search text fields:
| Field | Default value |
|---|---|
| Main title | Find a store near you |
| Subtitle | Search for your nearest location |
| "Use my location" button text | Use my location |
| Search input placeholder | E.g. Cape Town, South Africa |
| Apply button text | Apply |
| Reset button text | Reset |

### Search radius (chip selector — multi-select, at least one required):
- Options: 3km, 20km, 50km, 100km
- Default selected: 3, 20, 50, 100
- Default radius shown: 20km (dropdown)

### Toggles (on/off):
| Toggle | Default |
|---|---|
| Show search attributes filter block (if attributes are configured) | Off |
| Use Google Places Autocomplete for search | Off — note shown: "Requires a Google Maps API key. James/Nik to set up." |
| Limit autocomplete to linked store countries | On |

### Results layout (2 options, visual cards):
| # | Label | Default |
|---|---|---|
| 1 ✓ | Single column list | Yes |
| 2 | Two column grid | No |

### Results settings:
| Field | Default |
|---|---|
| Total results shown per search | 5 |
| Result card button text | View Location |
| No locations found text | No locations found. Try adjusting your filters or searching a different area. |

### Toggles:
| Toggle | Default |
|---|---|
| Listing name is a clickable link to the Local Page | On |
| Show number of locations found | On |
| Show user's result location ("near My Location") | On |

---

## Step 5: Local Page Layout & Blocks

**Purpose:** Configure what appears on each individual location page.

**Instruction text:** "Each store gets its own page. Choose the blocks you want on every location page and the order they appear in."

### Block ordering (drag-and-drop list OR just toggle on/off per block):

Show each block as a row with:
- Block name
- Enable/disable toggle
- Default state badge

**Important:** Header and Footer are "Fixed" — always on, not togglable.

| Block | Default | Note |
|---|---|---|
| Header | Fixed — always on | |
| Breadcrumb | On | Shows brand / store name trail |
| Banner | On | Requires a banner image from client |
| About Us | On | Uses store description data |
| Location Block | On | Address, hours, map, CTAs |
| Reviews | On | Pulls from connected review platforms |
| Nearby Locations | On | Shows nearby stores |
| FAQs | On | Only displays when FAQs exist |
| Footer | Fixed — always on | |

### Location Block sub-options:
Show only if Location Block is On.

**Layout picker (3 options, visual cards):**
| # | Label | Default |
|---|---|---|
| 1 ✓ | Map left, details right | Yes |
| 2 | Map right, details left | No |
| 3 | Details only, no inline map | No |

**Operating hours toggles:**
| Toggle | Default |
|---|---|
| Show weekly open/close times | On |
| Show special operating times | Off |
| Show public holidays | On |
| Hours separator character | - |
| Operating hours display style | List |
| Special hours display style | Replace |

**CTA buttons (up to 4):**
Show a repeating section. Each CTA has:
- Button text (text input)
- Link type (Direct URL / Replacement Tag — dropdown)
- URL (text input, visible if Direct URL selected)

Start with 1 CTA shown. "+ Add another CTA" button adds more (up to 4 max).

Label above: "These buttons appear on every location page. Typical examples: 'Book Now', 'Order Online', 'View Menu'."

### Banner sub-options:
Show only if Banner is On.

| Field | Default / Instruction |
|---|---|
| Banner title | [BrandName] — auto-populated from Step 1 |
| Banner description | Brief tagline for this brand |
| CTA button text | Learn More |
| CTA link | Direct URL — text input |

Note: "Banner image must be supplied by the client. We recommend a landscape image, minimum 1200×400px."

### About Us sub-options:
**Layout picker (2 options):**
| # | Label | Default |
|---|---|---|
| 1 ✓ | Title large left, description right | Yes |
| 2 | Full-width centred | No |

| Field | Default |
|---|---|
| Section title | About [StoreName] |
| Subtitle | [StoreCity], [StoreCountry] |
| Description source | [StoreLongDescription] — pulled from store data |

---

## Step 6: Reviews Configuration

**Purpose:** Configure which review platforms appear on each location page.

**Instruction text:** "Local Pages can display real customer reviews. Configure which platforms to pull from and what the minimum quality threshold is."

### Reviews block toggle:
- "Show reviews on Local Pages?" — default: On

### Layout picker (2 options):
| # | Label | Default |
|---|---|---|
| 1 ✓ | Single column stacked | Yes |
| 2 | Two column grid | No |

### Review section title:
- Text input
- Default: "Review us on"

### Minimum star rating:
- Number input or stepper (1–5, increments of 0.5)
- Default: 4

### Platform selector (multi-select pill buttons):
Note shown above: "If no platforms are selected, all available platforms with qualifying reviews will show."

Platforms (show as clickable pills, none selected by default):
- Google
- Facebook
- TripAdvisor
- Zomato
- GoReview
- Wining and Dining
- Eat Out
- Hello Peter
- Booking.com
- Expedia
- Uber Eats
- Trustpilot
- Mr Delivery
- Customer Thermometer
- Yelp

---

## Step 7: SEO Content Setup

**Purpose:** This is the core SEO workshop section. Educate the client on SEO content requirements and get sign-off on formats.

**Instruction text:** "This is the most important step for your Local Pages to rank in Google. Every location page needs unique SEO content. Here's what we need — and the formats that work best."

This step is structured as a series of **content type cards**, each with:
- An explanation of what it is and why it matters
- The character limit
- A live example using the brand name from Step 1
- An approval toggle (Yes / Needs changes)
- A text area for notes if "Needs changes" is selected

### Card 1: Meta Title (Title Tag)

**What it is:** The clickable blue link shown in Google search results. The single most important on-page SEO element.

**Character limit:** 50–60 characters

**Format:** `[Brand] [Location] | [Primary Service Keywords]`

**Live example** (auto-generated using brand name from Step 1):
`[BrandName] Canal Walk, Century City | [Category/Service]`

**Character counter:** Shows live count as AM types

**Approval:** ✓ Approved / ✗ Needs changes

---

### Card 2: Meta Description

**What it is:** The grey text shown below the title in search results. Affects click-through rate but not ranking directly.

**Character limit:** 150–160 characters

**Format:** `[Brand] [Location] — [services + call to action]`

**Live example:**
`[BrandName] [Suburb] — [brief service description]. Visit us today.`

**Approval toggle**

---

### Card 3: H1 Tag (Main Heading)

**What it is:** The main visible heading on the page. Google uses it to understand what the page is about.

**Character limit:** 20–70 characters

**Format:** `[Primary Services] at [Brand] [Location]`

**Live example:**
`[Category/Service] at [BrandName] [Suburb]`

**Brief to:** Chris / Product (not Listings Team)

**Approval toggle**

---

### Card 4: Page Description (About Section)

**What it is:** The visible description text on each location page. Must be unique per store — if all stores have the same text, Google treats them as duplicate content.

**Character limit:** 200–500 characters

**Approach:** Template with location and service placeholders that auto-populate per store.

**Live example:**
`[BrandName] [Suburb] offers [services]. With [value prop], [BrandName] keeps [audience] connected.`

**Brief to:** Listings Team / Brand Manager

**Approval toggle**

---

### Card 5: URL Structure (Slugs)

**What it is:** The last part of the URL for each location page. Hard to change after launch without losing SEO value — get this right first.

**Format rule:** Dashes only. Forward slashes (/) are NOT supported.

**Recommended format:** `stores.[brand].co.za/[category]-[city]-[storename]`

**Live example** (using brand from Step 1):
`stores.[brand].co.za/[category]-piketberg-[brand]-piketberg`

**Warning callout (amber):** "Get the client to approve the slug format before briefing. Once live, changing slugs requires redirect management."

**Brief to:** Chris / Product

**Approval toggle**

---

### Card 6: Google Search Console (GSC) Setup

**What it is:** GSC is how Google discovers and indexes your Local Pages. Without it, pages may never rank.

**What's needed:** Client must verify their subdomain (e.g. stores.brand.co.za) in GSC and submit the sitemap.

**Sitemap:** Auto-generated at `/sitemap.xml` — no setup needed. Just needs to be submitted.

**Two options (radio):**
- "Client will verify and submit themselves — we'll send instructions"
- "Client will give SP access to GSC — we'll submit on their behalf"

**Warning callout (red):** "This is the most commonly missed step. Without GSC verification and sitemap submission, Google may never discover the Local Pages."

---

## Step 8: Analytics & Tracking

**Purpose:** Confirm analytics setup.

**Instruction text:** "Social Places Analytics runs automatically on all Local Pages. If your brand uses additional tracking tools, we can install them alongside ours."

### SP Analytics info callout (green):
"SP Google Analytics is always on for all Local Pages. You don't need to do anything for this."

### Facebook Pixel:
- Toggle: "Do you use a Facebook Pixel?"
- Default: Off
- If On: text input for Pixel ID

### Google Tag Manager:
- Toggle: "Do you use Google Tag Manager?"
- Default: Off
- If On: text input for GTM Container ID (format hint: GTM-XXXXXXX)

### Note callout (blue):
"Client analytics tools run alongside SP analytics — not instead of them."

---

## Step 9: Review & Timeline

**Purpose:** Final review of all selections before generating the brief.

**Instruction text:** "Almost there. Let's confirm the key information and set expectations for what happens next."

### Display a read-only summary of key selections made across all steps:
- Brand name, subdomain, store count
- Primary colour (show swatch), accent colour (show swatch), font
- Store Locator layout selected (show label)
- Blocks enabled on Local Pages (list)
- SEO approvals: show a table of each element with Approved / Needs Changes status
- GSC approach
- Analytics: SP only, or SP + additional tools

### Timeline section:
Show a simple visual timeline (4 stages, horizontal):

| Stage | Label | Timeframe |
|---|---|---|
| 1 | CName & SSL | ~3 days (72-hour window) |
| 2 | Platform Configuration | ~3–5 days |
| 3 | SEO Content & Approval | ~1–2 weeks |
| 4 | Go-Live & GSC | ~1 week |

**Total:** 2–4 weeks to full production launch.

### Important note callout (amber):
"Your website must NOT link to Local Pages until we give you the go-ahead. If Google crawls the pages before SEO content is ready, the first impression is very hard to undo."

---

## Output Screen: Production Brief

Triggered when "Generate Brief" button is clicked.

Displays a formatted, copy-ready brief. Has a large "Copy Brief" button at the top right.

### Brief format:

```
LOCAL PAGES PRODUCTION BRIEF
Generated: [date]

━━━━━━━━━━━━━━━━━━━━━━━━━━
BRAND OVERVIEW
━━━━━━━━━━━━━━━━━━━━━━━━━━
Brand name:         [value]
Homepage URL:       [value]
Requested subdomain:[value]
Estimated stores:   [value]
Sign-up date:       [auto: today's date]

━━━━━━━━━━━━━━━━━━━━━━━━━━
BRAND IDENTITY
━━━━━━━━━━━━━━━━━━━━━━━━━━
Primary colour:     [hex]
Accent colour:      [hex]
Font:               [value]
Social platforms:   [comma-separated list]
Mobile app:         [Yes/No]

━━━━━━━━━━━━━━━━━━━━━━━━━━
STORE LOCATOR CONFIG
━━━━━━━━━━━━━━━━━━━━━━━━━━
Page layout:        Option [n] — [label]
Search layout:      Option [n] — [label]
Results layout:     Option [n] — [label]
Watermark:          [On/Off]

━━━━━━━━━━━━━━━━━━━━━━━━━━
LOCAL PAGE BLOCKS
━━━━━━━━━━━━━━━━━━━━━━━━━━
Breadcrumb:         [On/Off]
Banner:             [On/Off] — [CTA text] → [URL]
About Us:           [On/Off] — Layout [n]
Location Block:     [On/Off] — Layout [n]
  CTAs:             [Button text] → [URL] (repeat per CTA)
Reviews:            [On/Off] — Platforms: [list]
Nearby Locations:   [On/Off]
FAQs:               [On/Off]

━━━━━━━━━━━━━━━━━━━━━━━━━━
SEO CONTENT APPROVALS
━━━━━━━━━━━━━━━━━━━━━━━━━━
Meta Title:         [APPROVED / NEEDS CHANGES — notes]
Meta Description:   [APPROVED / NEEDS CHANGES — notes]
H1 Tag:             [APPROVED / NEEDS CHANGES — notes]
Page Description:   [APPROVED / NEEDS CHANGES — notes]
URL Slug format:    [APPROVED / NEEDS CHANGES — notes]
GSC approach:       [Client self-serve / SP with access]

━━━━━━━━━━━━━━━━━━━━━━━━━━
ANALYTICS
━━━━━━━━━━━━━━━━━━━━━━━━━━
SP Analytics:       Always on (automatic)
Facebook Pixel:     [None / Pixel ID]
Google Tag Manager: [None / GTM-XXXXXXX]

━━━━━━━━━━━━━━━━━━━━━━━━━━
NEXT STEPS
━━━━━━━━━━━━━━━━━━━━━━━━━━
1. AM creates Production Handover Brief and shares with Chris/Product
2. Client confirms who manages their DNS (for CName setup)
3. Client does NOT link to Local Pages until AM gives go-ahead
4. Chris configures platform per this brief
5. Listings Team briefs SEO content once client approves formats
6. GSC verification: [client self-serve / SP with access]
```

---

## Interaction Model

### Selection states:
- **Unselected default:** Light gray border, white bg, muted text
- **Selected (default):** Purple border (#413A60), light purple bg (#F7F5FC), checkmark icon (pink #F45197)
- **Selected (non-default):** Same as above but with a small pink dot/badge indicating "customised"
- **Hover:** Slightly darker border

### Toggles:
- Off: gray pill
- On: purple pill
- Animate the toggle transition

### Text inputs:
- Border: 1px #C9C3DC
- Focus: 2px #413A60 border
- Font: Poppins 14px

### Progress bar:
- Background: #EDE9F6
- Fill: #B980D0 (lilac), animated
- Step dots: filled = purple, current = pink pulsing, future = gray

### Callout boxes:
- Info (blue): bg #EEF5FD, left border 4px #8AB7E9
- Warning (amber): bg #FFFBE6, left border 4px #F4DB6C
- Critical (pink/red): bg #FFF0F5, left border 4px #F45197
- Success (mint): bg #F0FDFB, left border 4px #99E6D8

---

## Content Removed From Original Deck

The following content from the Nu Metro deck should NOT appear in the new tool:
- Any Nu Metro-specific references (floors, cinemas, etc.)
- Ashleigh Wainstein's personal email address
- Generic "Local Keyword Targeting" theory slide — replace with practical SEO content setup in Step 7
- Static table for title/meta/H1 approval — replace with the interactive approval cards in Step 7

---

## Nice-to-Have (do if time/tokens allow)

- **Character counter** on all SEO text inputs showing live count vs limit (e.g. "47/60")
- **Auto-example generator** — when brand name is entered in Step 1, auto-populate the SEO example fields in Step 7 with [BrandName] substituted in
- **Print/PDF view** — a print stylesheet that makes the brief output printable
- **Step validation** — don't allow "Continue" if required fields in current step are empty; show inline error messages

---

## What To Tell Claude Design

Paste this full file and say:

> "Build this as a React artifact. Use Poppins from Google Fonts. Follow the SP brand colour palette throughout. Pre-select all defaults as described. Make it feel like a premium, polished workshop tool — not a form. The AM should feel confident running this live with a client."
