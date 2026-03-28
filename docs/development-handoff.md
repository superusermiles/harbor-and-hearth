# Harbor & Hearth — Development Handoff

## Tech Setup
### Stack
- Next.js 14+ App Router
- TypeScript
- Tailwind CSS
- Vercel deployment

### Google Fonts
Use Next.js font loading.

#### Preferred Next.js setup
```ts
import { Cormorant_Garamond, Public_Sans } from 'next/font/google'

export const headingFont = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-heading'
})

export const bodyFont = Public_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body'
})
```

#### CSS import fallback
```css
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Public+Sans:wght@400;500;600&display=swap');
```

### Tailwind Config Tokens
```ts
colors: {
  primary: '#1F3A4A',
  secondary: '#D8C3A5',
  accent: '#C96F4A',
  background: '#F7F3EC',
  text: '#1B1B1B',
  muted: '#6E7A80',
},
fontFamily: {
  heading: ['var(--font-heading)', 'Cormorant Garamond', 'serif'],
  body: ['var(--font-body)', 'Public Sans', 'sans-serif'],
},
borderRadius: {
  sm: '4px',
  md: '10px',
  lg: '18px',
  xl: '28px',
  pill: '999px',
},
boxShadow: {
  soft: '0 8px 24px rgba(31, 58, 74, 0.08)',
  medium: '0 18px 40px rgba(31, 58, 74, 0.14)',
  hard: '0 26px 70px rgba(19, 27, 31, 0.18)',
},
maxWidth: {
  content: '72rem',
  reading: '48rem',
},
```

### Additional npm Packages
- `clsx`
- `lucide-react`
- `framer-motion`
- `tailwind-merge`

## Component Breakdown

### 1. `SiteHeader`
**Purpose:** Sticky global header with centered wordmark and split nav.

**Props:**
- `currentPath?: string`
- `transparent?: boolean`

**Layout:**
- Left links: About, Rooms
- Center: logo wordmark
- Right links: Experiences, Contact, primary inquiry CTA
- Transparent over hero, solid after scroll

**Responsive:**
- Drawer below 1024px
- CTA remains visible in compact form

### 2. `MobileNavDrawer`
**Purpose:** Slide-in mobile navigation.

**Props:**
- `open: boolean`
- `onClose: () => void`
- `links: { label: string; href: string }[]`

**Layout:**
- Right-side sheet
- Logo at top
- Stacked nav links
- Inquiry button at bottom

**Responsive:**
- Hidden on desktop

### 3. `HeroSection`
**Purpose:** Reusable image-led hero for Home and compact page intros.

**Props:**
- `image: string`
- `alt: string`
- `eyebrow?: string`
- `title: string`
- `body: string`
- `primaryCta?: { label: string; href: string }`
- `secondaryCta?: { label: string; href: string }`
- `height?: 'full' | 'compact'`
- `align?: 'left' | 'center'`

**Layout:**
- Full-bleed image
- Soft blue overlay
- Editorial content block over image

**Responsive:**
- Stacks early
- CTAs become full-width on mobile

### 4. `StatStorySection`
**Purpose:** House story plus three key stats.

**Props:**
- `title: string`
- `body: string[]`
- `stats: { label: string; value: string; note: string }[]`
- `image: string`
- `alt: string`

**Layout:**
- Two-column layout with text and stat stack

**Responsive:**
- Story first, stats below

### 5. `RoomPreviewGrid`
**Purpose:** Featured room cards on home page.

**Props:**
- `rooms: { name: string; summary: string; meta: string; image: string; alt: string }[]`

**Layout:**
- Three-card grid
- Image top, copy bottom

**Responsive:**
- One column on mobile

### 6. `BreakfastAmenitiesSplit`
**Purpose:** Breakfast image and house amenities summary.

**Props:**
- `image: string`
- `alt: string`
- `title: string`
- `body: string[]`
- `amenities: string[]`

**Layout:**
- 6/6 split with image and amenity checklist

**Responsive:**
- Image above copy on mobile

### 7. `ExperienceStrip`
**Purpose:** Seasonal/local highlights.

**Props:**
- `items: { title: string; body: string }[]`
- `image: string`
- `alt: string`

**Layout:**
- Three text cards plus supporting image

**Responsive:**
- Stack cards vertically

### 8. `QuoteBand`
**Purpose:** Guest quote section.

**Props:**
- `quote: string`
- `subquotes?: { quote: string; source: string }[]`

**Layout:**
- Full-width dark band with one hero quote and optional small quotes

### 9. `CtaPanel`
**Purpose:** Reusable inquiry CTA panel.

**Props:**
- `title: string`
- `body: string`
- `primaryCta: { label: string; href: string }`
- `secondaryCta?: { label: string; href: string }`
- `theme?: 'oat' | 'dark'`

**Layout:**
- Centered copy and actions

**Responsive:**
- Buttons stack on mobile

### 10. `TimelineSection`
**Purpose:** House history timeline on About page.

**Props:**
- `items: { year: string; title: string; body: string }[]`
- `image: string`
- `alt: string`

**Layout:**
- Vertical timeline beside image

**Responsive:**
- Full-width timeline stack

### 11. `PhilosophyBand`
**Purpose:** Dark editorial section explaining what makes the stay different.

**Props:**
- `quote: string`
- `body: string`

### 12. `LifestyleCollage`
**Purpose:** Hosts/lifestyle visual section.

**Props:**
- `title: string`
- `body: string[]`
- `images: { src: string; alt: string }[]`

**Layout:**
- Copy with two-image collage

**Responsive:**
- Stack images beneath copy

### 13. `PartnerGrid`
**Purpose:** Local partnerships and recommendations.

**Props:**
- `title: string`
- `body: string[]`
- `items: { name: string; note: string }[]`
- `images?: { src: string; alt: string }[]`

### 14. `RoomCardGrid`
**Purpose:** Full rooms page grid.

**Props:**
- `rooms: { name: string; occupancy: string; bed: string; summary: string; image: string; alt: string }[]`

**Layout:**
- Three-column card grid

**Responsive:**
- One column mobile

### 15. `AmenitiesHighlightSection`
**Purpose:** House-wide amenity summary.

**Props:**
- `title: string`
- `items: string[]`
- `image: string`
- `alt: string`

### 16. `FaqList`
**Purpose:** Practical stay Q&A.

**Props:**
- `items: { question: string; answer: string }[]`

### 17. `AlternatingFeatureBlocks`
**Purpose:** Experiences page feature sections.

**Props:**
- `items: { title: string; body: string; image: string; alt: string }[]`

### 18. `ItineraryBand`
**Purpose:** Suggested day structure.

**Props:**
- `items: { label: string; title: string; body: string }[]`

### 19. `InfoCardGrid`
**Purpose:** Contact/stay details cards.

**Props:**
- `cards: { title: string; body: string; linkLabel?: string; linkHref?: string }[]`

### 20. `MapPlaceholder`
**Purpose:** Branded, non-embedded map panel.

**Props:**
- `title: string`
- `address: string`
- `note: string`

### 21. `InquiryForm`
**Purpose:** Contact and booking inquiry form.

**Props:**
- `title: string`
- `submitLabel: string`

**Layout:**
- Two columns desktop, one column mobile
- Fields should be fully labeled and accessible

### 22. `SiteFooter`
**Purpose:** Three-column global footer.

**Props:**
- none

## Page Routes

### `/`
**Title:** Harbor & Hearth | Boutique B&B in Rockport, Maine

**Meta description:** Stay close to the tide at Harbor & Hearth, a restored captain’s house in Rockport, Maine offering intimate rooms, seasonal breakfasts, and quiet harbor stays.

**Sections:**
1. Hero
2. House story + stats
3. Featured rooms
4. Breakfast and amenities
5. Seasonal experiences strip
6. Testimonial quote band
7. Booking CTA
8. Footer

### `/about`
**Title:** About Harbor & Hearth | A Restored Captain’s House in Rockport

**Meta description:** Learn the story behind Harbor & Hearth, a restored 1880s captain’s house reopened as a warm, thoughtful coastal inn by a former editor and wooden-boat restorer.

**Sections:**
1. Intro
2. Owners’ story
3. House history timeline
4. Philosophy band
5. Hosts lifestyle block
6. Local partnerships and sourcing
7. Footer

### `/rooms`
**Title:** Rooms | Harbor & Hearth Rockport, Maine

**Meta description:** Explore the rooms at Harbor & Hearth, a quiet Rockport bed-and-breakfast with thoughtful interiors, practical comforts, and harbor-close charm.

**Sections:**
1. Intro banner
2. Room grid
3. Amenities highlights
4. FAQ
5. Inquiry CTA
6. Footer

### `/experiences`
**Title:** Experiences | Harbor & Hearth Rockport Guide

**Meta description:** Discover slow coastal experiences around Rockport, from harbor walks and local food stops to creative retreat ideas and seasonal Maine recommendations.

**Sections:**
1. Intro
2. Three feature blocks
3. Suggested itinerary band
4. Partner recommendations
5. CTA
6. Footer

### `/contact`
**Title:** Contact Harbor & Hearth | Plan Your Rockport Stay

**Meta description:** Contact Harbor & Hearth for booking inquiries, check-in details, directions, and practical information for your stay in Rockport, Maine.

**Sections:**
1. Contact intro
2. Stay details cards
3. Map placeholder
4. Inquiry form
5. Travel notes / parking FAQ
6. Footer

## Content

### Global Navigation
- Left links: `About`, `Rooms`
- Right links: `Experiences`, `Contact`
- Primary CTA: `Book an Inquiry`

### Footer Content
**Column 1 — Stay**
- Heading: `Harbor & Hearth`
- Body: `A nine-room coastal inn in a restored captain’s house overlooking Rockport Harbor.`
- Address: `12 Harbor Lane, Rockport, ME 04856`

**Column 2 — Explore**
- `Home`
- `About`
- `Rooms`
- `Experiences`
- `Contact`

**Column 3 — Reach Out**
- Email: `hello@harborandhearth.com`
- Phone: `(207) 555-0188`
- Newsletter label: `Notes from the harbor`
- Newsletter button: `Join the List`
- CTA button: `Plan Your Stay`

**Footer small print:** `© Harbor & Hearth. Thoughtful stays in Rockport, Maine.`

### Home Page Copy
**Hero eyebrow:** `ROCKPORT, MAINE`
**Hero heading:** `A harbor house for slow mornings and thoughtful stays.`
**Hero body:** `Harbor & Hearth is a nine-room bed-and-breakfast in a restored 1880s captain’s house overlooking Rockport Harbor. Come for salt air, seasonal breakfasts, and the kind of quiet that settles in quickly.`
**Primary CTA:** `View Rooms`
**Secondary CTA:** `Contact / Book Inquiry`

**House story section heading:** `Historic bones. Present-day ease.`
**Paragraph 1:** `The house has watched the harbor for well over a century. Today, its old proportions, creaking stairs, and tall windows remain, joined by warm bedding, calm bathrooms, and spaces designed to feel considered rather than overdone.`
**Paragraph 2:** `Everything here is meant to slow the pace just enough: coffee before the town wakes, notes left beside your breakfast, and a short walk to the water whenever the light looks especially good.`

**Stats:**
- `9` — `guest rooms` — `Each with its own mood and layout.`
- `5 min` — `to the harbor` — `Walkable to the water, galleries, and cafés.`
- `Seasonal` — `breakfast served` — `Local pastries, fruit, coffee, and savory morning dishes.`

**Featured rooms heading:** `Rooms with quiet character.`
**Featured rooms intro:** `No two rooms are exactly alike, but all are built around the same feeling: soft light, simple comfort, and a little room to exhale.`

**Room card 1:**
- Name: `Captain’s Room`
- Summary: `A corner room with harbor-facing light, a queen bed, and a reading chair by the window.`
- Meta: `Queen bed · Sleeps 2`

**Room card 2:**
- Name: `Harbor Suite`
- Summary: `Our most spacious stay, with a king bed, sitting area, and a calm palette of oat, blue, and ash wood.`
- Meta: `King bed · Sleeps 2`

**Room card 3:**
- Name: `Top Floor Queen`
- Summary: `Tucked beneath the eaves with a queen bed, vintage desk, and a quiet sense of retreat.`
- Meta: `Queen bed · Sleeps 2`

**Breakfast section heading:** `Breakfast, done with care.`
**Breakfast body:**
- `Each morning begins with house-made touches and local ingredients: warm scones, fruit in season, strong coffee, and a changing savory plate shaped by the market and the weather.`
- `Beyond the breakfast room, the house offers the comforts that matter most — fast Wi‑Fi, good showers, honest recommendations, and spaces that never feel busy.`

**Amenities list:**
- `Seasonal breakfast included`
- `Ensuite baths in every room`
- `Fast Wi‑Fi throughout the house`
- `Writing desks in select rooms`
- `Tea and pantry corner`
- `Walkable harbor location`

**Experiences heading:** `A stay shaped by the season.`
**Experience 1 title:** `Harbor mornings`
**Experience 1 body:** `Walk down to the water with coffee in hand, then come back to breakfast as the town eases into the day.`
**Experience 2 title:** `Coastal wandering`
**Experience 2 body:** `Spend the afternoon driving the quiet roads, browsing nearby galleries, or taking the long way along the shoreline.`
**Experience 3 title:** `Creative retreats`
**Experience 3 body:** `Book a few rooms — or the whole house — for writing days, design resets, and small gatherings that need calm more than spectacle.`

**Quote band main quote:** `“The rare kind of stay that feels both beautifully kept and entirely unforced.”`
**Small quote 1:** `“Breakfast alone is worth planning a midweek escape around.” — Guest note`
**Small quote 2:** `“Thoughtful in all the right ways.” — Weekend traveler`

**Final CTA heading:** `Planning a quiet few days by the water?`
**Final CTA body:** `With only nine rooms, Harbor & Hearth is best for guests who like intimate places and unhurried mornings. Send an inquiry and we’ll help shape the stay.`
**Final CTA primary:** `Plan Your Stay`
**Final CTA secondary:** `View Rooms`

### About Page Copy
**Intro eyebrow:** `OUR STORY`
**Intro heading:** `A house brought back to life, gently.`
**Intro body:** `Harbor & Hearth began with a shared instinct: to make a historic coastal house feel warm, useful, and deeply personal again.`

**Owners’ story heading:** `From books and boats to breakfast and light.`
**Paragraph 1:** `The inn is the work of two owners whose lives already moved at the edge of language and craft. One spent years editing manuscripts and shaping stories sentence by sentence. The other restored wooden boats, working patiently with grain, joinery, and weathered hulls.`
**Paragraph 2:** `When they found the house overlooking Rockport Harbor, they saw not a project to polish into perfection but a place worth listening to. Rooms were restored with restraint. Original details were kept wherever possible. Comfort was added quietly, with the goal of making guests feel held rather than impressed.`
**Paragraph 3:** `The result is an inn for people who notice the right things: good linens, good coffee, old wood, harbor fog, and the pleasure of being somewhere with a clear point of view.`

**Timeline heading:** `A harbor house across time.`
**Timeline items:**
- `1880` — `Built as a captain’s house overlooking the harbor.`
- `1920s` — `Welcomed generations of summer guests as Rockport became a seasonal coastal stop.`
- `2023` — `Careful restoration began, with original trim, floors, and windows preserved wherever possible.`
- `2025` — `Harbor & Hearth reopened as a nine-room inn centered on slow travel and local hospitality.`

**Philosophy quote:** `We wanted the house to feel calm, useful, and quietly beautiful — never overdesigned, never anonymous.`
**Philosophy body:** `That means thoughtful modern comfort, breakfasts worth lingering over, and recommendations that come from people who genuinely know the coast. The luxury here is not excess. It is closeness to place.`

**Lifestyle heading:** `Hospitality in the details.`
**Lifestyle paragraph 1:** `You’ll feel it in the handwritten notes, the stack of books left in the sitting room, the flowers clipped from the garden, and the way breakfast arrives without fuss.`
**Lifestyle paragraph 2:** `You’ll also feel it in the practical things: clear directions, useful local advice, rooms that are easy to settle into, and a house that knows how to be quiet.`

**Local sourcing heading:** `Nearby makers, growers, and guides.`
**Local sourcing body:**
- `Breakfast starts with local bread, fruit, preserves, and coffee whenever the season allows.`
- `The pantry draws from neighboring farms and Maine producers, while guest recommendations favor the kinds of small places you’d want a friend to tell you about.`
- `For guests looking to explore, we point to harbor walks, sailing outings, museums, bookshops, and a few very good places to eat.`

**Local partner cards:**
- `Harbor Bakehouse` — `Morning pastries and crusty loaves from just up the road.`
- `Aldermere Farm` — `Seasonal produce and pantry staples shaped by the Maine growing season.`
- `Owls Head Sailing` — `Quiet coastal outings for guests who want to see the harbor from the water.`
- `Camden Design Shop` — `A favorite for books, objects, and gifts with a local point of view.`

**About CTA labels:** `Explore Rooms`, `Get in Touch`

### Rooms Page Copy
**Intro eyebrow:** `ROOMS`
**Intro heading:** `Nine rooms, each with its own rhythm.`
**Intro body:** `Every room at Harbor & Hearth is a little different in layout and light, but all are designed for the same kind of stay: calm, practical, and deeply comfortable.`

**Room cards:**
1. `Captain’s Room` — `Queen bed` — `Sleeps 2` — `Harbor-facing morning light, painted floors, and a reading chair by the front window.`
2. `Harbor Suite` — `King bed` — `Sleeps 2` — `A spacious room with a sitting area, soft neutrals, and the house’s most open view.`
3. `Top Floor Queen` — `Queen bed` — `Sleeps 2` — `Tucked under the eaves with a writing desk and a quiet, tucked-away feel.`
4. `Garden Room` — `Queen bed` — `Sleeps 2` — `Soft green-gray tones, garden outlook, and an easy, restful layout.`
5. `Map Room` — `Queen bed` — `Sleeps 2` — `Vintage nautical prints, warm lamplight, and a comfortable space for longer stays.`
6. `Harbor Twin` — `Two twin beds` — `Sleeps 2` — `Ideal for friends or retreat guests, with simple lines and crisp bedding.`
7. `Editor’s Room` — `Full bed` — `Sleeps 1–2` — `Compact, quiet, and bookish, with built-in shelves and a small desk.`
8. `Mast Room` — `Queen bed` — `Sleeps 2` — `Clean-lined and bright, with a restrained coastal palette and extra floor space.`
9. `South Light Room` — `Queen bed` — `Sleeps 2` — `A warm afternoon room with layered textiles and a particularly good chair.`

**Amenities heading:** `Everything you need. Nothing too much.`
**Amenities items:**
- `Ensuite bath with walk-in shower`
- `Wi‑Fi and good workspace in select rooms`
- `House breakfast included each morning`
- `Heating and cooling for all-season stays`
- `Pantry corner with tea, sparkling water, and evening cookies`
- `Easy walk to harbor, cafés, and galleries`

**FAQ items:**
- `What time is check-in?` — `Check-in runs from 3:00 PM to 7:00 PM. Later arrivals can be arranged with advance notice.`
- `Do you allow pets?` — `At this time, Harbor & Hearth is not a pet-friendly property.`
- `Is breakfast included?` — `Yes. A seasonal breakfast is included with every stay and served each morning in the dining room.`
- `Do you take full-house bookings?` — `Yes. Small creative retreats and whole-house bookings are available on request.`
- `Is parking available?` — `Yes. Complimentary on-site parking is available for all guests.`

**Rooms CTA heading:** `Looking for dates or a full-house retreat?`
**Rooms CTA body:** `Send an inquiry and we’ll guide you toward the room — or house setup — that fits your stay best.`
**Rooms CTA primary:** `Inquire About Availability`
**Rooms CTA secondary:** `View House Amenities`

### Experiences Page Copy
**Intro eyebrow:** `EXPERIENCES`
**Intro heading:** `Rockport, at an unhurried pace.`
**Intro body:** `Harbor & Hearth is close to the harbor, but the real draw is how easily the days unfold from here: coffee, shoreline air, good food, a long walk, and room to think.`

**Feature block 1 title:** `Harbor walks`
**Feature block 1 body:** `Start with the water. Walk the harbor early, watch the boats lift in the light, and follow the shoreline paths before breakfast or just after.`

**Feature block 2 title:** `Local food`
**Feature block 2 body:** `We’ll point you toward oyster shacks, quiet dinner rooms, bakeries worth the stop, and seasonal places that get the mood of the coast right.`

**Feature block 3 title:** `Creative retreats`
**Feature block 3 body:** `For writers, designers, and small teams, the house works beautifully as a low-key retreat setting — enough structure to gather, enough quiet to actually think.`

**Itinerary heading:** `A day nearby, well spent.`
**Itinerary cards:**
- `Morning` — `Coffee, harbor walk, breakfast back at the house.`
- `Afternoon` — `Browse Rockport and Camden, stop for lunch, then take the scenic road or sail if the weather is right.`
- `Evening` — `Return for a slow hour on the porch before dinner and an early night.`

**Partner recommendations heading:** `Places we often send guests.`
**Partner recommendation cards:**
- `Rockport Marine Park` — `For a short walk, harbor views, and a good sense of the town.`
- `Camden Hills` — `Best for bigger views and an easy half-day outing.`
- `Long Grain` — `A dependable dinner recommendation nearby.`
- `Owls Head Transportation Museum` — `A smart stop for guests who like craft, history, and objects.`

**Experiences CTA heading:** `Want help shaping your stay?`
**Experiences CTA body:** `Tell us what kind of trip you’re after and we’ll suggest a room, timing, and a few favorite places nearby.`
**Experiences CTA primary:** `Plan Your Visit`

### Contact Page Copy
**Intro eyebrow:** `CONTACT`
**Intro heading:** `Plan your stay at Harbor & Hearth.`
**Intro body:** `If you have dates in mind, questions about rooms, or want to ask about a retreat stay, send us a note. We’ll get back to you with clear answers and next steps.`

**Detail cards:**
- `Address` — `12 Harbor Lane, Rockport, ME 04856`
- `Phone` — `(207) 555-0188`
- `Email` — `hello@harborandhearth.com`
- `Check-in` — `3:00 PM–7:00 PM · Check-out by 11:00 AM`

**Map placeholder heading:** `Find us just above Rockport Harbor.`
**Map placeholder body:** `A short walk from the harbor, galleries, and village center, with on-site parking for all guests.`

**Form title:** `Send an inquiry`
**Form fields:**
- `Name`
- `Email`
- `Phone`
- `Preferred dates`
- `Room or retreat interest`
- `Guest count`
- `Message`
- Submit button: `Send Inquiry`

**Travel notes heading:** `Helpful travel notes`
**Travel notes:**
- `Parking is available on-site for all guests.`
- `The inn is about a 20-minute drive from Knox County Regional Airport.`
- `Portland is reachable in roughly two hours by car for weekend arrivals.`
- `Please let us know in advance about mobility needs so we can guide you to the most suitable room.`

**Secondary CTA:** `Call Now`

## Image References
1. Home hero — `https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1600&h=1100&fit=crop` — `1600x1100` — Alt: `Coastal house overlooking water at golden hour` — Home hero background
2. Home story image — `https://images.unsplash.com/photo-1494526585095-c41746248156?w=1200&h=900&fit=crop` — `1200x900` — Alt: `Historic shingled home with porch and soft evening light` — Home story section
3. Home room preview 1 — `https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1000&h=1200&fit=crop` — `1000x1200` — Alt: `Bright bedroom with crisp linens and coastal light` — Featured rooms
4. Home room preview 2 — `https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1000&h=1200&fit=crop` — `1000x1200` — Alt: `Refined guest room with layered bedding and soft natural textures` — Featured rooms
5. Home room preview 3 — `https://images.unsplash.com/photo-1505693416388-36c4d0d5ad32?w=1000&h=1200&fit=crop` — `1000x1200` — Alt: `Cozy attic-style room with white bedding and warm wood accents` — Featured rooms
6. Home breakfast — `https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=1200&h=1000&fit=crop` — `1200x1000` — Alt: `Seasonal breakfast spread with fruit, coffee, and pastries` — Breakfast section
7. Home experiences — `https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=1200&h=800&fit=crop` — `1200x800` — Alt: `Calm harbor water and rocky Maine shoreline` — Experiences strip
8. About intro — `https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1600&h=900&fit=crop` — `1600x900` — Alt: `New England coastal landscape with soft atmospheric light` — About intro
9. About owners — `https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1100&h=1300&fit=crop` — `1100x1300` — Alt: `Couple standing together in natural light beside a window` — Owners’ story
10. About history — `https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000&h=1200&fit=crop` — `1000x1200` — Alt: `Weathered clapboard and window detail on an old house` — Timeline section
11. About lifestyle 1 — `https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1000&h=1100&fit=crop` — `1000x1100` — Alt: `Hands pouring coffee beside breakfast service items` — Hosts lifestyle
12. About lifestyle 2 — `https://images.unsplash.com/photo-1517705008128-361805f42e86?w=1000&h=1100&fit=crop` — `1000x1100` — Alt: `Hands working carefully with wood and small tools` — Hosts lifestyle
13. About sourcing 1 — `https://images.unsplash.com/photo-1466721591366-2d5fba72006d?w=1000&h=800&fit=crop` — `1000x800` — Alt: `Fresh bread and pastries arranged on a wooden table` — Local sourcing
14. About sourcing 2 — `https://images.unsplash.com/photo-1455274111113-575d080ce8cd?w=1000&h=800&fit=crop` — `1000x800` — Alt: `Basket of market produce in natural morning light` — Local sourcing
15. Rooms intro — `https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1600&h=900&fit=crop` — `1600x900` — Alt: `Calm bedroom interior with pale bedding and window light` — Rooms intro banner
16. Rooms card 1 — `https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1000&h=1200&fit=crop` — `1000x1200` — Alt: `Guest room with upholstered bed and soft linen palette` — Room grid
17. Rooms card 2 — `https://images.unsplash.com/photo-1505693416388-36c4d0d5ad32?w=1000&h=1200&fit=crop` — `1000x1200` — Alt: `Sunlit bedroom with white bedding and sloped ceiling` — Room grid
18. Rooms card 3 — `https://images.unsplash.com/photo-1505693416388-4f89a50f17b2?w=1000&h=1200&fit=crop` — `1000x1200` — Alt: `Bedroom corner with chair, bed, and warm neutral tones` — Room grid
19. Rooms card 4 — `https://images.unsplash.com/photo-1505693530931-2a5b6e37e4a4?w=1000&h=1200&fit=crop` — `1000x1200` — Alt: `Boutique guest room with layered blankets and bedside lamp` — Room grid
20. Rooms card 5 — `https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1000&h=1200&fit=crop` — `1000x1200` — Alt: `Minimal bath and vanity area with clean finishes` — Room grid
21. Rooms card 6 — `https://images.unsplash.com/photo-1505693416388-2f2b7bdbb2ff?w=1000&h=1200&fit=crop` — `1000x1200` — Alt: `Comfortable room with desk, bed, and calm coastal palette` — Room grid
22. Rooms amenities — `https://images.unsplash.com/photo-1505693416388-4f89a50f17b2?w=1200&h=900&fit=crop` — `1200x900` — Alt: `Reading chair and guest room corner with soft natural light` — Amenities section
23. Experiences intro — `https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1400&h=900&fit=crop` — `1400x900` — Alt: `Maine-like coastline with open water and pale sky` — Experiences intro
24. Harbor walks — `https://images.unsplash.com/photo-1473116763249-2faaef81ccda?w=1200&h=900&fit=crop` — `1200x900` — Alt: `Couple walking along a shoreline path near the water` — Feature block
25. Local food — `https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&h=900&fit=crop` — `1200x900` — Alt: `Table set for a local meal in warm light` — Feature block
26. Creative retreats — `https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200&h=900&fit=crop` — `1200x900` — Alt: `Bright workspace with notebooks, coffee, and window light` — Feature block
27. Partner recommendations — `https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1200&h=800&fit=crop` — `1200x800` — Alt: `Sailboat on calm water near a coastal town` — Partner recommendations
28. Contact intro image — `https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=1000&h=700&fit=crop` — `1000x700` — Alt: `Small coastal inn exterior with hydrangeas and front steps` — Contact intro

## Logo & Favicon SVG
### Logo SVG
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

### Favicon SVG
```svg
<svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M22 18H42L38 12H26L22 18Z" fill="#1F3A4A"/>
  <path d="M25 18H39V42C39 47.523 34.523 52 29 52C23.477 52 19 47.523 19 42V18H25Z" fill="#1F3A4A"/>
  <path d="M28 27L32 23L36 27V40H28V27Z" fill="#F7F3EC"/>
</svg>
```

## Responsive Notes
- **Desktop (1280px and up):** centered logo nav with split links, 3-column room grids, offset image/copy compositions, footer in 3 columns.
- **Tablet (768px–1023px):** nav collapses to drawer, two-column sections usually remain two-column until content becomes cramped, room grids drop from 3 to 2 where needed.
- **Mobile (below 768px):** all major sections stack, CTA buttons go full width, room grids become single column, timeline becomes a simple vertical stack, forms become single column.
- Hero content should narrow and move slightly lower on smaller screens to preserve image impact.
- Keep generous vertical spacing even when stacking; do not compress the layout too hard.
- Ensure inquiry CTA remains obvious in header or first viewport across breakpoints.
- All images should use `object-cover` with carefully set heights to avoid awkward crops.
- Footer columns stack in order: brand details, links, contact/newsletter.
