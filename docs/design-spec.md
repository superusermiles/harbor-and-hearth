# Harbor & Hearth — Design Spec

## Color Palette
Use the approved palette exactly.

```css
--primary: #17313A;     /* deep harbor blue — dominant brand color for nav, footer, dark bands, overlays */
--secondary: #B88A52;   /* weathered brass — fine rules, icon accents, small highlights, metadata */
--accent: #D96F3D;      /* ember orange — primary CTA, active states, reservation emphasis */
--background: #F6F1E8;  /* warm sailcloth — main site background */
--text: #142126;        /* near-black ink — primary body text on light sections */
--muted: #D8CEC0;       /* oyster shell — cards, borders, subdued panels, quiet contrast */
```

### Contrast Rules
- Body text on light sections: `--text` on `--background`
- Body text on dark sections: `--background` on `--primary`
- Secondary brass is decorative, not for long body copy on sailcloth
- Buttons in `--accent` should use bold `--background` text only at large sizes; default to `--text` for strongest legibility
- Muted shell sections use `--text` or `--primary` only

## Typography
- **Heading font:** Cormorant Garamond 600 / 700
- **Body font:** Manrope 400 / 500 / 600

### Type Scale
- **h1:** 64px / 1.0 desktop, 44px mobile — Cormorant Garamond 700
- **h2:** 40px / 1.1 desktop, 32px mobile — Cormorant Garamond 600
- **h3:** 28px / 1.2 — Cormorant Garamond 600
- **h4:** 22px / 1.25 — Manrope 600
- **body:** 18px / 1.7 — Manrope 400
- **small:** 15px / 1.6 — Manrope 500
- **caption:** 13px / 1.4 uppercase, tracking 0.08em — Manrope 600

### Typography Notes
Cormorant Garamond brings refined, slightly windswept elegance. Manrope keeps the interface modern and clean. The pairing should feel editorial and grounded, not precious.

## Spacing & Tokens
### Border Radius
- `--radius-sm: 6px`
- `--radius-md: 12px`
- `--radius-lg: 20px`
- `--radius-xl: 32px`
- `--radius-pill: 999px`

### Shadow System
- `--shadow-soft: 0 8px 30px rgba(20, 33, 38, 0.08)`
- `--shadow-medium: 0 18px 50px rgba(20, 33, 38, 0.14)`
- `--shadow-hard: 0 24px 70px rgba(10, 18, 22, 0.24)`

### Section Rhythm
- Standard section padding: `py-16 md:py-24`
- Tight intro band: `py-10 md:py-14`
- Dark quote / CTA bands: `py-20 md:py-28`
- Inner content width: `max-w-6xl`
- Reading width for story text: `max-w-3xl`
- Card gap rhythm: `gap-6 md:gap-8`

## Layout Architecture
### Overall Feel
Airy but intimate. The site should feel like stepping in from cold harbor air into a low-lit room with live flame and polished service. Use generous spacing, but keep text blocks disciplined and compact.

### Hero Style
Full-bleed atmospheric photo with a deep harbor-blue overlay. Headline, short intro, and CTAs sit left-aligned in a narrow column. A brass rule and caption line can sit above the headline for an editorial cue.

### Navigation
Sticky top bar. Initially transparent over the hero. After scroll, it becomes a warm sailcloth bar with subtle blur, thin bottom border in muted shell, and dark text. Desktop uses restrained horizontal links. Mobile becomes a right-side drawer below 900px.

### Section Rhythm
Alternate warm sailcloth sections with oyster-shell cards and occasional full-width dark harbor-blue breaks. Mix clean grids with a few asymmetric moments: image offset from copy, staggered gallery strip, and a private dining photo ribbon.

### Footer
Three-column footer on a dark harbor-blue band. Left: address and neighborhood note. Center: hours and contact. Right: nav links and reservation CTA. Brass micro-rules separate headings.

### Overall Density
Not sparse. Not busy. The site should feel edited. Each section gets breathing room, but content remains close enough to feel intimate.

## Page-by-Page Layout

## Home
### Section Order
1. Hero
2. Intro philosophy band
3. Signature experience grid
4. Featured dishes / menu highlights
5. About preview
6. Private Dining teaser
7. Testimonials / press quotes
8. Visit section with hours, address, map placeholder
9. Footer

### Section Details
#### 1. Hero
- Full viewport height with background image, dark overlay, and left-aligned content block
- Content: eyebrow caption, H1, two-sentence intro, primary CTA, secondary CTA
- Layout: content max width `560px`, bottom-left anchored with generous top padding for nav overlap
- Mobile: image remains full bleed; content shifts to lower-middle with tighter width and stacked CTAs
- **Image:** `https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&h=1100&fit=crop`

#### 2. Intro Philosophy Band
- Slim centered band on sailcloth background
- Content: one-line philosophy, Portland location note, brass divider
- Layout: centered text block with narrow width
- Mobile: same stack, reduced padding
- No image

#### 3. Signature Experience Grid
- Three-column card grid for live-fire cooking, oysters, seasonal cocktails
- Each card uses muted background, thumbnail image on top, heading, short copy
- Mobile: horizontal swipe cards with snap behavior
- **Images:**
  - Live fire: `https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?w=900&h=700&fit=crop`
  - Oysters: `https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=900&h=700&fit=crop`
  - Cocktails: `https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=900&h=700&fit=crop`

#### 4. Featured Dishes / Menu Highlights
- Two-row editorial grid: two larger feature cards and two compact list cards
- Content: plated dish names, short descriptors, seasonal note
- Layout: asymmetric 7/5 split, with one oversized image card and adjacent text-led cards
- Mobile: collapses to vertical stack
- **Images:**
  - Charred halibut: `https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&h=900&fit=crop`
  - Ember carrots / vegetable plate: `https://images.unsplash.com/photo-1547592180-85f173990554?w=1200&h=900&fit=crop`

#### 5. About Preview
- Split layout: image left, copy right
- Content: founder story snippet, two short bios, CTA to About
- Layout: 1:1 balanced columns, image slightly taller with rounded corners
- Mobile: image first, text second
- **Image:** `https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&h=1400&fit=crop`

#### 6. Private Dining Teaser
- Dark full-width band with copy left and candlelit group dining image right
- Content: intimate gatherings pitch, capacity line, CTA
- Mobile: stacked with image beneath copy
- **Image:** `https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=1200&h=900&fit=crop`

#### 7. Testimonials / Press Quotes
- Three quotes in refined cards with brass top rules
- Layout: three columns desktop, stacked cards mobile
- No image

#### 8. Visit Section
- Two-column layout
- Left: address, hours, reservations note, call link
- Right: static map placeholder card with optional exterior image inset
- Mobile: stack with map second
- **Image:** `https://images.unsplash.com/photo-1523538290088-51e3e7d2a8d8?w=1200&h=900&fit=crop`

## About
### Section Order
1. Intro header
2. Founding story
3. Founders split section
4. Ingredient sourcing / local partners
5. Philosophy quote block
6. Gallery strip
7. Footer

### Section Details
#### 1. Intro Header
- Shallow hero with textured interior image and centered heading
- **Image:** `https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&h=900&fit=crop`

#### 2. Founding Story
- Two-column editorial layout with story copy and portrait image
- **Image:** `https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=1100&h=1300&fit=crop`

#### 3. Founders Split Section
- Two side-by-side profile blocks
- Left founder: welder-turned-chef
- Right founder: oyster farmer
- Mobile: stacked
- **Images:**
  - Chef portrait: `https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=900&h=1100&fit=crop`
  - Oyster farmer portrait / hands detail: `https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?w=900&h=1100&fit=crop`

#### 4. Ingredient Sourcing / Local Partners
- Copy block with supporting ingredient imagery in a 2-up grid
- **Images:**
  - Shellfish / seafood detail: `https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=1000&h=800&fit=crop`
  - Produce detail: `https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1000&h=800&fit=crop`

#### 5. Philosophy Quote Block
- Full-width dark section with large pull quote, brass emblem watermark, short supporting line underneath
- No image

#### 6. Gallery Strip
- Four-image horizontal strip with varied crop heights
- Mobile: swipeable gallery
- **Images:**
  - Interior detail: `https://images.unsplash.com/photo-1552566626-52f8b828add9?w=900&h=700&fit=crop`
  - Wine / glassware: `https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=900&h=700&fit=crop`
  - Plate detail: `https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&h=700&fit=crop`
  - Linen / table detail: `https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=900&h=700&fit=crop`

## Menu
### Section Order
1. Page intro with seasonal note
2. Raw Bar
3. Small Plates
4. Hearth
5. Desserts
6. Cocktails / Wine / Beer highlights
7. Reservation CTA banner
8. Footer

### Section Details
#### 1. Intro
- Clean text-first intro with one supporting image offset right
- **Image:** `https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=1000&h=800&fit=crop`

#### 2-6. Menu Sections
- Each category in a clean two-column layout with heading, short note, and menu item list
- Brass rules between categories
- Supporting images appear only in Raw Bar, Hearth, and Drinks sections to preserve clarity
- Mobile: single column with swipeable highlight cards at top
- **Images:**
  - Raw bar: `https://images.unsplash.com/photo-1579631542720-3a87824fff86?w=1000&h=800&fit=crop`
  - Hearth dish: `https://images.unsplash.com/photo-1559847844-5315695dadae?w=1000&h=800&fit=crop`
  - Cocktail: `https://images.unsplash.com/photo-1536935338788-846bb9981813?w=1000&h=800&fit=crop`

#### 7. CTA Banner
- Full-width accent-backed panel with dark text and reservation button
- No image

## Private Dining
### Section Order
1. Intro hero
2. Event types and capacity
3. Sample experience / inclusions
4. Photo strip
5. Inquiry CTA
6. Footer

### Section Details
#### 1. Intro Hero
- Half-height atmospheric hero with headline left and supporting copy under
- **Image:** `https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1600&h=900&fit=crop`

#### 2. Event Types and Capacity
- Three-column card layout for celebrations, client dinners, rehearsal-adjacent gatherings
- No image

#### 3. Sample Experience / Inclusions
- Split section with bullet list, sample flow, and image
- **Image:** `https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&h=900&fit=crop`

#### 4. Photo Strip
- Three-image ribbon with tight gutters
- Mobile: swipe strip
- **Images:**
  - Group dining: `https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1000&h=800&fit=crop`
  - Candlelit table: `https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1000&h=800&fit=crop`
  - Place setting detail: `https://images.unsplash.com/photo-1528605105345-5344ea20e269?w=1000&h=800&fit=crop`

#### 5. Inquiry CTA
- Dark band with contact details, event note, and button to Contact page
- No image

## Contact
### Section Order
1. Simple header
2. Contact cards
3. Map placeholder
4. Contact / reservation inquiry form
5. FAQ snippet
6. Footer

### Section Details
#### 1. Header
- Clean text-only top section with understated divider

#### 2. Contact Cards
- Four cards for address, phone, email, hours
- Mobile: two-up, then single stack on narrow screens

#### 3. Map Placeholder
- Large muted map card with neighborhood note and small exterior photo inset
- **Image:** `https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1000&h=700&fit=crop`

#### 4. Form
- Two-column form desktop, single column mobile
- Fields: name, email, phone, date, party size, inquiry type, message

#### 5. FAQ Snippet
- Simple accordion or stacked Q&A items
- No image

## Logo Design
### Concept
Minimal emblem + wordmark. The emblem is a circular continuous-line mark merging a rising flame with a tidal wave curve. It should feel forged, maritime, and refined. The wordmark uses serif lettering with subtle tracking and strong contrast.

### Inline SVG
```svg
<svg width="220" height="48" viewBox="0 0 220 48" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Harbor & Hearth logo">
  <g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="24" cy="24" r="16"/>
    <path d="M18 29C18 22.5 23 19 24 13C27 16 30 20 30 24C30 29 26.5 33 22 33C18.8 33 16 30.6 16 27.4C16 25.3 17 23.7 18.6 22.2"/>
    <path d="M13 26.5C16 25 18.6 24.5 21.4 25C24.2 25.5 26.7 27.1 30 27C32.2 26.9 34 26.2 35 25.4"/>
  </g>
  <text x="54" y="20" fill="currentColor" font-family="Cormorant Garamond, serif" font-size="22" font-weight="700" letter-spacing="1.2">HARBOR</text>
  <text x="54" y="38" fill="currentColor" font-family="Manrope, sans-serif" font-size="11" font-weight="600" letter-spacing="3.4">&amp; HEARTH</text>
</svg>
```

### Color Variants
- **Primary on light:** `currentColor = #17313A`
- **Reversed on dark:** `currentColor = #F6F1E8`
- **Monochrome:** black or white only for embossing / single-ink uses

### Usage
- Minimum full logo width: `120px`
- Minimum emblem-only width: `24px`
- Clear space: at least the radius of the emblem circle on all sides
- Never apply drop shadows or gradients to the mark

## Favicon Design
### Concept
Single flame-wave glyph lifted from the emblem. Keep the silhouette thick and centered.

### SVG Code
```svg
<svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M31 10C36 15 40 20 40 28C40 37 33.5 44 25.5 44C19.2 44 14 39.2 14 33C14 28.8 16.1 25.4 19.8 22.6C20.4 28 24.8 31.2 29.8 31.2C34.2 31.2 38.6 29.5 44 26.8C42.4 31 39.2 34.2 34.6 35.6C30.8 36.7 26.8 36.6 22.4 35.4C25.2 38.4 28.4 40 32 40C38.7 40 44 34.5 44 27.8C44 20.6 39.5 14.7 31 10Z" fill="#17313A"/>
</svg>
```

### Colors
- `#17313A` on transparent background only

## OG Image (1200×630)
- Background: solid `--primary`
- Layout: left-aligned text block occupying left 55%
- Business name large in `--background`
- Tagline beneath in `--muted`
- Small brass rule above the name
- Oversized thin-line emblem on the right in low-contrast `rgba(246,241,232,0.18)` and partially cropped
- Visual hierarchy: name first, tagline second, subtle location note third if needed
- Must remain readable when reduced to small social cards

## Image Plan
All images should lean moody, editorial, and tactile: low flash, soft contrast, warm interior light, cold coastal restraint, dark woods, slate, brass, linen.

### Home
1. Hero — `https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&h=1100&fit=crop`
   - Alt: Intimate restaurant dining room with warm light and seated guests
   - Mood: cinematic, low-lit, welcoming
2. Live-fire card — `https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?w=900&h=700&fit=crop`
   - Alt: Chef working over open flame in a restaurant kitchen
   - Mood: heat, craft, action
3. Oysters card — `https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=900&h=700&fit=crop`
   - Alt: Fresh oysters served on ice with lemon
   - Mood: cold Atlantic freshness
4. Cocktails card — `https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=900&h=700&fit=crop`
   - Alt: Amber cocktail in a stemmed glass on a dim bar
   - Mood: polished, intimate
5. Featured dish — `https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&h=900&fit=crop`
   - Alt: Refined seafood plate with char and sauce detail
   - Mood: restrained, elegant
6. Vegetable plate — `https://images.unsplash.com/photo-1547592180-85f173990554?w=1200&h=900&fit=crop`
   - Alt: Fire-roasted vegetable dish plated on stoneware
   - Mood: earthy, seasonal
7. About preview — `https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&h=1400&fit=crop`
   - Alt: Chef plating food in a warm kitchen
   - Mood: focused craftsmanship
8. Private dining teaser — `https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=1200&h=900&fit=crop`
   - Alt: Friends gathered around a candlelit dinner table
   - Mood: intimate celebration
9. Visit inset — `https://images.unsplash.com/photo-1523538290088-51e3e7d2a8d8?w=1200&h=900&fit=crop`
   - Alt: Historic city street with storefronts at dusk
   - Mood: neighborhood setting

### About
1. Intro header — `https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&h=900&fit=crop`
   - Alt: Refined restaurant table setting in warm light
2. Founding story — `https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=1100&h=1300&fit=crop`
   - Alt: Kitchen workspace with chef preparing a dish
3. Chef founder — `https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=900&h=1100&fit=crop`
   - Alt: Chef portrait in a professional kitchen
4. Oyster founder — `https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?w=900&h=1100&fit=crop`
   - Alt: Hands holding shellfish over a work surface
5. Seafood sourcing — `https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=1000&h=800&fit=crop`
   - Alt: Fresh shellfish and seafood arranged on ice
6. Produce sourcing — `https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1000&h=800&fit=crop`
   - Alt: Seasonal vegetables prepared for service
7. Gallery interior — `https://images.unsplash.com/photo-1552566626-52f8b828add9?w=900&h=700&fit=crop`
   - Alt: Restaurant interior with dark seating and ambient light
8. Gallery wine — `https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=900&h=700&fit=crop`
   - Alt: Wine glasses and bottle on a softly lit table
9. Gallery plate — `https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&h=700&fit=crop`
   - Alt: Detailed plated meal photographed from above
10. Gallery linen — `https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=900&h=700&fit=crop`
   - Alt: Tabletop with folded linen, cutlery, and glassware

### Menu
1. Intro image — `https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=1000&h=800&fit=crop`
   - Alt: Carefully plated seafood dish on a dark table
2. Raw bar — `https://images.unsplash.com/photo-1579631542720-3a87824fff86?w=1000&h=800&fit=crop`
   - Alt: Oysters and shellfish served on crushed ice
3. Hearth — `https://images.unsplash.com/photo-1559847844-5315695dadae?w=1000&h=800&fit=crop`
   - Alt: Main course with grilled fish and charred vegetables
4. Drinks — `https://images.unsplash.com/photo-1536935338788-846bb9981813?w=1000&h=800&fit=crop`
   - Alt: Cocktail with citrus garnish on a moody bar top

### Private Dining
1. Hero — `https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1600&h=900&fit=crop`
   - Alt: Elegant dinner gathering around a long table
2. Experience section — `https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&h=900&fit=crop`
   - Alt: Chef finishing plates for group service
3. Strip image one — `https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1000&h=800&fit=crop`
   - Alt: Set table ready for a private dinner
4. Strip image two — `https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1000&h=800&fit=crop`
   - Alt: Warm restaurant room with candlelit tables
5. Strip image three — `https://images.unsplash.com/photo-1528605105345-5344ea20e269?w=1000&h=800&fit=crop`
   - Alt: Close-up of place settings and dinner details

### Contact
1. Map inset / exterior — `https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1000&h=700&fit=crop`
   - Alt: City street with storefronts and evening light

## Interaction & Motion
- Buttons: 2px upward lift on hover, background darkens slightly, shadow moves from soft to medium
- Text links: animated underline reveal from left to right in brass
- Cards: image zoom of 1.03 on hover with gentle transition
- Scroll reveal: subtle fade and 20px upward slide on first entry only
- Mobile drawer: soft opacity fade and right-to-left panel slide
- Page transitions: quick opacity transition only; no dramatic wipes
- Loading states: muted shell skeleton blocks or simple pulse placeholders
- Micro-interactions: reservation button gets a small ember-toned arrow nudge on hover; testimonial cards gain brass top-rule emphasis on hover
