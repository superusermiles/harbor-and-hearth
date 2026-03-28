# Harbor & Hearth — Design Spec

## Color Palette
Use the approved palette exactly.

```css
--primary: #1F3A4A;     /* deep harbor blue — dominant brand color for headers, dark bands, footer, overlays */
--secondary: #D8C3A5;   /* weathered oat — warm support tone for cards, dividers, highlighted panels */
--accent: #C96F4A;      /* muted terracotta — primary CTAs, links, interactive highlights */
--background: #F7F3EC;  /* salt white — main site background */
--text: #1B1B1B;        /* near-black ink — primary body text on light sections */
--muted: #6E7A80;       /* coastal gray — secondary text, metadata, map lines, subtle rules */
```

### Contrast Rules
- Body copy: `--text` on `--background`
- Dark sections: `--background` on `--primary`
- Warm panels: `--text` on `--secondary`
- CTA buttons: `--background` on `--accent`
- Never use `--muted` on `--primary`

## Typography
- **Heading font:** Cormorant Garamond 600 / 700
- **Body font:** Public Sans 400 / 500 / 600

### Type Scale
- **h1:** 56px / 1.05 desktop, 40px mobile — Cormorant Garamond 700
- **h2:** 40px / 1.1 desktop, 30px mobile — Cormorant Garamond 600
- **h3:** 28px / 1.2 — Cormorant Garamond 600
- **h4:** 22px / 1.25 — Public Sans 600
- **body:** 18px / 1.7 — Public Sans 400
- **small:** 15px / 1.6 — Public Sans 400
- **caption:** 13px / 1.4 uppercase, tracking 0.08em — Public Sans 500

### Typography Notes
Cormorant Garamond brings the literary, lightly romantic quality the inn needs. Public Sans keeps practical information clean, readable, and contemporary. The pairing should feel composed and calm rather than trendy.

## Spacing & Tokens
### Border Radius
- `--radius-sm: 4px`
- `--radius-md: 10px`
- `--radius-lg: 18px`
- `--radius-xl: 28px`
- `--radius-pill: 999px`

### Shadow System
- `--shadow-soft: 0 8px 24px rgba(31, 58, 74, 0.08)`
- `--shadow-medium: 0 18px 40px rgba(31, 58, 74, 0.14)`
- `--shadow-hard: 0 26px 70px rgba(19, 27, 31, 0.18)`

### Section Rhythm
- Standard section padding: `py-16 md:py-24`
- Tight intro bands: `py-12 md:py-16`
- Dark quote / CTA bands: `py-20 md:py-28`
- Content width: `max-w-6xl`
- Reading width: `max-w-3xl`
- Grid gap rhythm: `gap-6 md:gap-10`

## Layout Architecture
### Overall Feel
Airy, tactile, and slow. This site should feel like harbor light moving through an old house. Use generous whitespace, disciplined text widths, and image crops that linger on texture: shingles, linen, breakfast steam, window light, weathered wood.

### Hero Style
Full-bleed exterior or harbor image with a soft deep-blue overlay. An editorial text block sits left-of-center with a small caption line above the headline. The hero should feel cinematic but quiet.

### Navigation
Sticky top navigation. Transparent over the hero, then solidifies into a salt-white bar with a thin oat border on scroll. On desktop, the wordmark is centered, with navigation links split left and right. On mobile and tablet, it becomes a compact right-side drawer. A persistent inquiry CTA remains visible.

### Section Rhythm
Alternate light salt-white sections with deep harbor-blue bands and warm oat callout panels. Mix even two-column sections with occasional asymmetry: offset image blocks, staggered room cards, and narrow quote bands.

### Footer
Three-column footer in deep harbor blue. Column one: stay details and address. Column two: quick links. Column three: newsletter/contact and inquiry CTA. Use subtle oat divider lines.

### Overall Density
Generous and breathable. Never crowded. Keep copy concise, images large enough to set tone, and supporting details easy to scan.

## Page-by-Page Layout

## Home
### Section Order
1. Hero
2. House story + key stats
3. Featured rooms preview
4. Breakfast and amenities split section
5. Seasonal experiences strip
6. Testimonial quote band
7. Final booking CTA
8. Footer

### Section Details
#### 1. Hero
- Full viewport height with harbor-house exterior image, soft overlay, and left-aligned editorial content
- Content: eyebrow, H1, short intro, primary CTA, secondary CTA
- Layout: content width capped at `560px`, vertically balanced above lower fold
- Mobile: content stacks tighter, CTAs become full-width buttons
- **Image:** `https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1600&h=1100&fit=crop`

#### 2. House Story + Key Stats
- Two-column section
- Left: brief narrative about the restored captain’s house
- Right: three vertical stat blocks for rooms, walk-to-harbor distance, breakfast style
- Mobile: story first, stats stacked beneath
- **Image:** `https://images.unsplash.com/photo-1494526585095-c41746248156?w=1200&h=900&fit=crop`

#### 3. Featured Rooms Preview
- Three-card room grid with image, room name, short description, and detail line
- Cards should feel soft, clean, and lightly editorial
- Mobile: collapse to one column with generous spacing
- **Images:**
  - Captain’s Room — `https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1000&h=1200&fit=crop`
  - Harbor Suite — `https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1000&h=1200&fit=crop`
  - Top Floor Queen — `https://images.unsplash.com/photo-1505693416388-36c4d0d5ad32?w=1000&h=1200&fit=crop`

#### 4. Breakfast and Amenities Split
- 6/6 split layout
- Left: breakfast image and short note on seasonal, local mornings
- Right: amenity list in two columns with icons or simple markers
- Mobile: image on top, amenities below
- **Image:** `https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=1200&h=1000&fit=crop`

#### 5. Seasonal Experiences Strip
- Horizontal band with three feature blocks: harbor mornings, coastal drives, creative retreat stays
- Include one supporting harbor image offset to the side
- Mobile: stacked cards
- **Image:** `https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=1200&h=800&fit=crop`

#### 6. Testimonial Quote Band
- Dark full-width band with one large guest quote and two smaller pull quotes below
- No image

#### 7. Final Booking CTA
- Warm oat panel with concise invitation, inquiry button, and practical note about room count
- No image

## About
### Section Order
1. Intro
2. Owners’ story
3. House history timeline
4. Philosophy section
5. Hosts lifestyle block
6. Local partnerships and sourcing
7. Footer

### Section Details
#### 1. Intro
- Shallow hero with historic-feeling exterior image and centered heading
- **Image:** `https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1600&h=900&fit=crop`

#### 2. Owners’ Story
- Editorial two-column split
- Left: two to three paragraphs on the former editor and boat restorer
- Right: portrait/lifestyle image
- Mobile: image first
- **Image:** `https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1100&h=1300&fit=crop`

#### 3. House History Timeline
- Vertical timeline on oat panel
- Milestones: 1880 build, harbor years, restoration, reopening
- Supporting historic-style detail image set beside timeline
- Mobile: timeline full width
- **Image:** `https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000&h=1200&fit=crop`

#### 4. Philosophy Section
- Dark quote-led section on what makes the stay different
- Copy sits in narrow reading width with subtle lantern watermark
- No image

#### 5. Hosts Lifestyle Block
- Two-image collage with host-focused copy
- One image for breakfast prep, one for hands/detail/craft
- Mobile: stacked image cards
- **Images:**
  - `https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1000&h=1100&fit=crop`
  - `https://images.unsplash.com/photo-1517705008128-361805f42e86?w=1000&h=1100&fit=crop`

#### 6. Local Partnerships and Sourcing
- Copy left, two-up detail grid right
- Mention bakers, farmers, oyster growers, and local guides
- Mobile: copy top, images below
- **Images:**
  - `https://images.unsplash.com/photo-1466721591366-2d5fba72006d?w=1000&h=800&fit=crop`
  - `https://images.unsplash.com/photo-1455274111113-575d080ce8cd?w=1000&h=800&fit=crop`

## Rooms
### Section Order
1. Intro banner
2. Room grid
3. House amenities highlights
4. Stay details FAQ
5. Inquiry CTA
6. Footer

### Section Details
#### 1. Intro Banner
- Compact image-backed intro with practical positioning copy
- **Image:** `https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1600&h=900&fit=crop`

#### 2. Room Grid
- 3-column card grid for 6–9 room types
- Each card includes image, room name, occupancy, bed type, one-line mood note, and inquiry link
- Mobile: single-column stack
- **Images:**
  - `https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1000&h=1200&fit=crop`
  - `https://images.unsplash.com/photo-1505693416388-36c4d0d5ad32?w=1000&h=1200&fit=crop`
  - `https://images.unsplash.com/photo-1505693416388-4f89a50f17b2?w=1000&h=1200&fit=crop`
  - `https://images.unsplash.com/photo-1505693530931-2a5b6e37e4a4?w=1000&h=1200&fit=crop`
  - `https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1000&h=1200&fit=crop`
  - `https://images.unsplash.com/photo-1505693416388-2f2b7bdbb2ff?w=1000&h=1200&fit=crop`

#### 3. House Amenities Highlights
- Two-column section with amenity checklist and one large interior image
- Include Wi‑Fi, writing desks in select rooms, ensuite baths, stocked pantry corner, and harbor walkability
- **Image:** `https://images.unsplash.com/photo-1505693416388-4f89a50f17b2?w=1200&h=900&fit=crop`

#### 4. Stay Details FAQ
- Stacked FAQ list with subtle dividers
- Topics: check-in, pets, cancellations, retreat bookings, parking
- No image

#### 5. Inquiry CTA
- Dark band with short copy and inquiry button
- No image

## Experiences
### Section Order
1. Intro
2. Three feature blocks
3. Suggested itinerary band
4. Partner recommendations
5. CTA
6. Footer

### Section Details
#### 1. Intro
- Text-led header with supporting harbor image offset right
- **Image:** `https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1400&h=900&fit=crop`

#### 2. Three Feature Blocks
- Alternating split sections for harbor walks, local food, and creative retreats
- Each block pairs concise copy with a strong image
- Mobile: image then copy
- **Images:**
  - Harbor walks — `https://images.unsplash.com/photo-1473116763249-2faaef81ccda?w=1200&h=900&fit=crop`
  - Local food — `https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&h=900&fit=crop`
  - Creative retreats — `https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200&h=900&fit=crop`

#### 3. Suggested Itinerary Band
- Warm panel with morning, afternoon, and evening itinerary cards
- No image

#### 4. Partner Recommendations
- Grid of four recommendation cards with one supporting image
- Include bakeries, sailing, museums, and neighboring towns
- **Image:** `https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1200&h=800&fit=crop`

#### 5. CTA
- Simple centered call to plan a visit
- No image

## Contact
### Section Order
1. Contact intro
2. Stay details cards
3. Map placeholder
4. Inquiry form
5. Travel notes / parking FAQ
6. Footer

### Section Details
#### 1. Contact Intro
- Clean heading with short reassurance copy
- Optional small exterior image tucked beside title on desktop
- **Image:** `https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=1000&h=700&fit=crop`

#### 2. Stay Details Cards
- Four cards: address, phone, email, check-in/check-out
- Mobile: two-up then one-up

#### 3. Map Placeholder
- Large muted card styled as a branded map block with Rockport location note and parking guidance
- No live embed required

#### 4. Inquiry Form
- Two-column desktop form, single-column mobile
- Fields: name, email, phone, preferred dates, room/retreat interest, guest count, message

#### 5. Travel Notes / Parking FAQ
- Short stacked notes below form
- Include airport, driving, parking, and accessibility notes
- No image

## Logo Design
### Concept
Minimal emblem + wordmark. The emblem is a harbor lantern whose negative space forms a simple house silhouette. The mark should feel maritime, calm, and precise rather than nostalgic.

### Inline SVG
```svg
<svg width="232" height="52" viewBox="0 0 232 52" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Harbor & Hearth logo">
  <g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
    <path d="M23 13H37L34 8H26L23 13Z"/>
    <path d="M25 13V35C25 39.418 28.582 43 33 43C37.418 43 41 39.418 41 35V13"/>
    <path d="M27 18H39"/>
    <path d="M29 22V33H37V22"/>
    <path d="M31 22L33 20L35 22"/>
    <path d="M24 35H42"/>
  </g>
  <text x="56" y="24" fill="currentColor" font-family="Cormorant Garamond, serif" font-size="28" font-weight="700" letter-spacing="0.8">Harbor &amp; Hearth</text>
  <text x="58" y="40" fill="currentColor" font-family="Public Sans, sans-serif" font-size="10" font-weight="500" letter-spacing="3.1">ROCKPORT, MAINE</text>
</svg>
```

### Color Variants
- **Primary on light:** `currentColor = #1F3A4A`
- **Reversed on dark:** `currentColor = #F7F3EC`
- **Monochrome:** black or white only

### Usage
- Minimum full logo width: `128px`
- Minimum emblem-only width: `24px`
- Clear space: at least the lantern body width on all sides
- Never add gradients, glows, or shadows to the logo

## Favicon Design
### Concept
Simplified lantern icon only. Keep the house silhouette centered and bold enough to read at 16×16.

### SVG Code
```svg
<svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M22 18H42L38 12H26L22 18Z" fill="#1F3A4A"/>
  <path d="M25 18H39V42C39 47.523 34.523 52 29 52C23.477 52 19 47.523 19 42V18H25Z" fill="#1F3A4A"/>
  <path d="M28 27L32 23L36 27V40H28V27Z" fill="#F7F3EC"/>
</svg>
```

### Colors
- `#1F3A4A` on transparent background

## OG Image (1200×630)
- Background: solid `--primary`
- Layout: left-aligned text block occupying left 55%
- Business name large in Cormorant Garamond, salt white
- Tagline beneath in Public Sans, salt white at slightly reduced opacity
- Thin terracotta rule above the name
- Simple harbor horizon line and small lantern illustration in lower-right corner
- Visual hierarchy: business name first, tagline second, location third
- Must remain readable at small card size

## Image Plan
All images should feel cohesive: cool coastal air, warm indoor light, natural materials, quiet composition, and an editorial sense of stillness.

### Home
1. Hero — `https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1600&h=1100&fit=crop`
   - Alt: Coastal house overlooking water at golden hour
   - Mood: serene, place-first, cinematic
2. House story — `https://images.unsplash.com/photo-1494526585095-c41746248156?w=1200&h=900&fit=crop`
   - Alt: Historic shingled home with porch and soft evening light
   - Mood: restored, welcoming, lived-in
3. Captain’s Room — `https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1000&h=1200&fit=crop`
   - Alt: Bright bedroom with crisp linens and coastal light
   - Mood: restful, airy
4. Harbor Suite — `https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1000&h=1200&fit=crop`
   - Alt: Refined guest room with layered bedding and soft natural textures
   - Mood: intimate, calm
5. Top Floor Queen — `https://images.unsplash.com/photo-1505693416388-36c4d0d5ad32?w=1000&h=1200&fit=crop`
   - Alt: Cozy attic-style room with white bedding and warm wood accents
   - Mood: tucked-away, quiet
6. Breakfast — `https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=1200&h=1000&fit=crop`
   - Alt: Seasonal breakfast spread with fruit, coffee, and pastries
   - Mood: slow morning, local, generous
7. Harbor experience — `https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=1200&h=800&fit=crop`
   - Alt: Calm harbor water and rocky Maine shoreline
   - Mood: breezy, contemplative

### About
1. Intro exterior — `https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1600&h=900&fit=crop`
   - Alt: New England coastal landscape with soft atmospheric light
2. Owners’ story — `https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1100&h=1300&fit=crop`
   - Alt: Couple standing together in natural light beside a window
3. House history detail — `https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000&h=1200&fit=crop`
   - Alt: Weathered clapboard and window detail on an old house
4. Breakfast prep — `https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1000&h=1100&fit=crop`
   - Alt: Hands pouring coffee beside breakfast service items
5. Craft detail — `https://images.unsplash.com/photo-1517705008128-361805f42e86?w=1000&h=1100&fit=crop`
   - Alt: Hands working carefully with wood and small tools
6. Local sourcing 1 — `https://images.unsplash.com/photo-1466721591366-2d5fba72006d?w=1000&h=800&fit=crop`
   - Alt: Fresh bread and pastries arranged on a wooden table
7. Local sourcing 2 — `https://images.unsplash.com/photo-1455274111113-575d080ce8cd?w=1000&h=800&fit=crop`
   - Alt: Basket of market produce in natural morning light

### Rooms
1. Intro banner — `https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1600&h=900&fit=crop`
   - Alt: Calm bedroom interior with pale bedding and window light
2. Room 1 — `https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1000&h=1200&fit=crop`
   - Alt: Guest room with upholstered bed and soft linen palette
3. Room 2 — `https://images.unsplash.com/photo-1505693416388-36c4d0d5ad32?w=1000&h=1200&fit=crop`
   - Alt: Sunlit bedroom with white bedding and sloped ceiling
4. Room 3 — `https://images.unsplash.com/photo-1505693416388-4f89a50f17b2?w=1000&h=1200&fit=crop`
   - Alt: Bedroom corner with chair, bed, and warm neutral tones
5. Room 4 — `https://images.unsplash.com/photo-1505693530931-2a5b6e37e4a4?w=1000&h=1200&fit=crop`
   - Alt: Boutique guest room with layered blankets and bedside lamp
6. Room 5 — `https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1000&h=1200&fit=crop`
   - Alt: Minimal bath and vanity area with clean finishes
7. Room 6 — `https://images.unsplash.com/photo-1505693416388-2f2b7bdbb2ff?w=1000&h=1200&fit=crop`
   - Alt: Comfortable room with desk, bed, and calm coastal palette
8. Amenities image — `https://images.unsplash.com/photo-1505693416388-4f89a50f17b2?w=1200&h=900&fit=crop`
   - Alt: Reading chair and guest room corner with soft natural light

### Experiences
1. Intro — `https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1400&h=900&fit=crop`
   - Alt: Maine-like coastline with open water and pale sky
2. Harbor walks — `https://images.unsplash.com/photo-1473116763249-2faaef81ccda?w=1200&h=900&fit=crop`
   - Alt: Couple walking along a shoreline path near the water
3. Local food — `https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&h=900&fit=crop`
   - Alt: Table set for a local meal in warm light
4. Creative retreats — `https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200&h=900&fit=crop`
   - Alt: Bright workspace with notebooks, coffee, and window light
5. Partner recommendations — `https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1200&h=800&fit=crop`
   - Alt: Sailboat on calm water near a coastal town

### Contact
1. Intro image — `https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=1000&h=700&fit=crop`
   - Alt: Small coastal inn exterior with hydrangeas and front steps

## Interaction & Motion
- Buttons lift by `translateY(-2px)` with slightly stronger shadow on hover
- Links use a restrained underline grow animation
- Image cards use a subtle 1.03 scale on hover with clipped overflow
- Sections can fade up on scroll with short duration and low distance
- Mobile drawer slides in softly from the right with a dim overlay
- No parallax, no dramatic page transitions, no flashy effects
- Loading states should use neutral skeleton blocks or gentle opacity pulses
