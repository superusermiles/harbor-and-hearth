# Harbor & Hearth — Development Handoff

## Tech Setup
### Stack
- Next.js 14+ App Router
- TypeScript
- Tailwind CSS
- Vercel deployment

### Google Fonts
Use Next.js font loading or standard imports.

#### Preferred Next.js setup
```ts
import { Cormorant_Garamond, Manrope } from 'next/font/google'

export const headingFont = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-heading'
})

export const bodyFont = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body'
})
```

#### CSS import fallback
```css
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Manrope:wght@400;500;600&display=swap');
```

### Tailwind Tokens
```ts
colors: {
  primary: '#17313A',
  secondary: '#B88A52',
  accent: '#D96F3D',
  background: '#F6F1E8',
  text: '#142126',
  muted: '#D8CEC0',
},
fontFamily: {
  heading: ['var(--font-heading)', 'Cormorant Garamond', 'serif'],
  body: ['var(--font-body)', 'Manrope', 'sans-serif'],
},
borderRadius: {
  sm: '6px',
  md: '12px',
  lg: '20px',
  xl: '32px',
  pill: '999px',
},
boxShadow: {
  soft: '0 8px 30px rgba(20, 33, 38, 0.08)',
  medium: '0 18px 50px rgba(20, 33, 38, 0.14)',
  hard: '0 24px 70px rgba(10, 18, 22, 0.24)',
},
maxWidth: {
  content: '72rem',
  reading: '48rem',
},
```

### Additional npm Packages
- `clsx` — utility class composition
- `lucide-react` — lightweight icons
- `framer-motion` — subtle reveal and drawer motion
- `tailwind-merge` — clean class merging if component variants are used

## Component Breakdown

### 1. `SiteHeader`
**Purpose:** Global navigation with transparent-over-hero state and solid scrolled state.

**Props:**
- `transparent?: boolean`
- `currentPath?: string`

**Layout:**
- Left logo
- Center/right nav links on desktop
- Reservation button on desktop
- Hamburger toggle on mobile
- Sticky top positioning

**Responsive:**
- Desktop nav visible above 900px
- Mobile drawer below 900px

### 2. `MobileNavDrawer`
**Purpose:** Slide-in nav panel for small screens.

**Props:**
- `open: boolean`
- `onClose: () => void`
- `links: { label: string; href: string }[]`

**Layout:**
- Right-side panel
- Logo at top
- Stacked links
- Reservation CTA at bottom

**Responsive:**
- Hidden above 900px

### 3. `HeroSection`
**Purpose:** Atmospheric page-intro block for Home and Private Dining, lighter variant for interior pages.

**Props:**
- `image: string`
- `alt: string`
- `eyebrow?: string`
- `title: string`
- `body: string`
- `primaryCta?: { label: string; href: string }`
- `secondaryCta?: { label: string; href: string }`
- `height?: 'full' | 'half' | 'compact'`
- `overlay?: boolean`
- `align?: 'left' | 'center'`

**Layout:**
- Full-bleed background image
- Dark overlay for image heroes
- Left-aligned content on Home and Private Dining
- Centered content on About intro if preferred

**Responsive:**
- Stacked CTAs on mobile
- Reduced h1 size to spec on mobile

### 4. `IntroBand`
**Purpose:** Slim philosophy statement section under Home hero.

**Props:**
- `eyebrow?: string`
- `quote: string`
- `note: string`

**Layout:**
- Centered text with brass divider

**Responsive:**
- Same structure, tighter padding

### 5. `ExperienceCardGrid`
**Purpose:** Display signature pillars: live-fire cooking, oysters, cocktails.

**Props:**
- `items: { title: string; body: string; image: string; alt: string }[]`

**Layout:**
- Three cards desktop
- Image top, copy bottom

**Responsive:**
- Horizontal swipe cards on mobile with snap behavior

### 6. `FeaturedMenuHighlights`
**Purpose:** Editorial block for standout dishes and seasonal highlights.

**Props:**
- `featured: { title: string; description: string; price: string; image: string; alt: string }[]`
- `notes: { title: string; items: string[] }[]`

**Layout:**
- Asymmetric split with one large visual feature and adjacent text-led blocks

**Responsive:**
- Vertical stack below 960px

### 7. `StorySplitSection`
**Purpose:** About preview on Home and founding story on About.

**Props:**
- `image: string`
- `alt: string`
- `eyebrow?: string`
- `title: string`
- `body: string[]`
- `cta?: { label: string; href: string }`

**Layout:**
- Two-column split
- Image can sit left or right via optional modifier class

**Responsive:**
- Image first, text second on mobile

### 8. `FounderProfiles`
**Purpose:** Two-profile section for chef founder and oyster founder.

**Props:**
- `profiles: { name: string; role: string; bio: string; image: string; alt: string }[]`

**Layout:**
- Two balanced profile cards

**Responsive:**
- Stack cards with full-width images

### 9. `SourcingSection`
**Purpose:** Explain local partners and ingredient philosophy.

**Props:**
- `title: string`
- `body: string[]`
- `images: { src: string; alt: string }[]`

**Layout:**
- Copy column plus two-image grid

**Responsive:**
- Copy top, images below on mobile

### 10. `QuoteBand`
**Purpose:** Full-width dark quote block.

**Props:**
- `quote: string`
- `attribution?: string`

**Layout:**
- Centered oversized quote text with emblem watermark

**Responsive:**
- Reduce scale but keep drama

### 11. `GalleryStrip`
**Purpose:** Multi-image horizontal gallery for About and Private Dining.

**Props:**
- `images: { src: string; alt: string }[]`

**Layout:**
- Four-up or three-up strip with varied image heights via object-fit crop

**Responsive:**
- Horizontal scroll / snap on mobile

### 12. `MenuCategorySection`
**Purpose:** Reusable section for menu categories.

**Props:**
- `title: string`
- `note?: string`
- `items: { name: string; description: string; price: string }[]`
- `image?: { src: string; alt: string }`

**Layout:**
- Two-column desktop: item list + optional image/supporting note

**Responsive:**
- Single column on mobile

### 13. `ReservationBanner`
**Purpose:** CTA band used on Menu and potentially Home.

**Props:**
- `title: string`
- `body: string`
- `primaryCta: { label: string; href: string }`
- `secondaryCta?: { label: string; href: string }`
- `theme?: 'accent' | 'dark'`

**Layout:**
- Full-width centered text with action buttons

**Responsive:**
- Stack buttons on small screens

### 14. `PrivateDiningCards`
**Purpose:** Event type / capacity cards.

**Props:**
- `items: { title: string; body: string; meta: string }[]`

**Layout:**
- Three-column card layout

**Responsive:**
- Stack below 960px

### 15. `InfoCardGrid`
**Purpose:** Contact info cards.

**Props:**
- `cards: { title: string; body: string; linkLabel?: string; linkHref?: string }[]`

**Layout:**
- Four cards in two-by-two or four-up depending width

**Responsive:**
- Two-up tablet, one-up mobile narrow

### 16. `MapPlaceholder`
**Purpose:** Non-functional branded map block.

**Props:**
- `title: string`
- `address: string`
- `note: string`
- `image?: string`
- `alt?: string`

**Layout:**
- Large muted card with faux map grid styling and optional exterior inset image

### 17. `InquiryForm`
**Purpose:** Reservation / event inquiry form.

**Props:**
- `title: string`
- `submitLabel: string`

**Layout:**
- Two-column fields on desktop
- Semantic labels and visible focus states

**Responsive:**
- Single-column below 768px

### 18. `FaqList`
**Purpose:** Stacked FAQ snippet for Contact.

**Props:**
- `items: { question: string; answer: string }[]`

**Layout:**
- Accordion or visible stacked list with dividers

### 19. `TestimonialGrid`
**Purpose:** Press quotes and guest testimonials.

**Props:**
- `items: { quote: string; source: string }[]`

**Layout:**
- Three quote cards

**Responsive:**
- Stack on mobile

### 20. `SiteFooter`
**Purpose:** Global footer.

**Props:**
- none or simple content object

**Layout:**
- Three columns: address / hours / nav + reservation
- Dark theme only

## Page Routes

### `/`
**Title:** Harbor & Hearth | Live-Fire Restaurant & Oyster Bar in Portland, Maine

**Meta description:** Harbor & Hearth is a boutique live-fire restaurant and oyster bar in Portland’s Old Port, serving Maine ingredients with restraint, smoke, and coastal polish.

**Sections:**
1. Hero
2. Intro band
3. Signature experience grid
4. Featured menu highlights
5. About preview
6. Private dining teaser
7. Testimonials / press quotes
8. Visit section
9. Footer

### `/about`
**Title:** About Harbor & Hearth | Fire, Tide, and Maine Craft

**Meta description:** Meet the founders of Harbor & Hearth and learn how shipyard grit, oyster farming, and Maine sourcing shape the restaurant’s quiet, coastal point of view.

**Sections:**
1. Intro header
2. Founding story
3. Founder profiles
4. Sourcing section
5. Quote band
6. Gallery strip
7. Footer

### `/menu`
**Title:** Menu | Harbor & Hearth Portland, Maine

**Meta description:** Explore Harbor & Hearth’s seasonal raw bar, hearth-cooked plates, desserts, and drinks — a concise menu shaped by fire, tide, and the Maine season.

**Sections:**
1. Intro
2. Raw Bar
3. Small Plates
4. Hearth
5. Desserts
6. Cocktails / Wine / Beer
7. Reservation CTA
8. Footer

### `/private-dining`
**Title:** Private Dining | Harbor & Hearth

**Meta description:** Host intimate dinners and small gatherings at Harbor & Hearth in Portland’s Old Port. Warm service, tailored menus, and a room made for memorable evenings.

**Sections:**
1. Hero
2. Event types / capacity
3. Experience inclusions
4. Photo strip
5. Inquiry CTA
6. Footer

### `/contact`
**Title:** Contact Harbor & Hearth | Hours, Reservations, and Visit Info

**Meta description:** Find Harbor & Hearth in Portland’s Old Port. View hours, contact details, reservation info, and answers to common questions before your visit.

**Sections:**
1. Header
2. Contact cards
3. Map placeholder
4. Inquiry form
5. FAQ snippet
6. Footer

## Content
Use the following copy exactly unless small implementation edits are needed for grammar or layout.

---

## Home Page Copy

### Hero
**Eyebrow:** PORTLAND, MAINE · LIVE-FIRE RESTAURANT & OYSTER BAR

**Heading:** Cooked by flame. Rooted in the coast.

**Body:** Harbor & Hearth is a 38-seat neighborhood restaurant in Portland’s Old Port, where wood smoke, cold Atlantic shellfish, and quiet craft meet at the table. Come for oysters, fire-kissed plates, and a room that feels intimate from the first pour to the last ember.

**Primary CTA:** Reserve a Table

**Secondary CTA:** View Menu

### Intro Band
**Quote:** Fire, tide, and Maine ingredients treated with restraint.

**Note:** Tucked into the Old Port, a few blocks from the working waterfront.

### Signature Experience Grid
**Card 1 title:** Live-Fire Cooking

**Card 1 body:** Seafood, vegetables, and cuts from nearby farms meet open flame, smoke, and a steady hand. The result is depth without heaviness.

**Card 2 title:** Oysters & Raw Bar

**Card 2 body:** A rotating selection from Casco Bay and beyond, served cold, bright, and simply dressed so the water still speaks.

**Card 3 title:** Seasonal Cocktails

**Card 3 body:** Bracing martinis, citrus-cut highballs, and spirit-forward pours built to sit naturally beside shellfish and char.

### Featured Highlights
**Section heading:** From the hearth and the raw bar

**Intro:** The menu shifts with weather, catch, and what the fire is doing best that night.

**Feature 1 title:** Casco Bay oysters
**Feature 1 description:** Mignonette, lemon, horseradish
**Feature 1 price:** 24 / half dozen

**Feature 2 title:** Charred halibut
**Feature 2 description:** Brown butter, grilled fennel, sea herbs
**Feature 2 price:** 38

**Feature 3 title:** Ember carrots
**Feature 3 description:** Labneh, dukkah, brassica ash
**Feature 3 price:** 16

**Feature 4 title:** Smoked haddock fritters
**Feature 4 description:** Pickled shallot aioli
**Feature 4 price:** 15

**Feature 5 title:** Coal-roasted cabbage
**Feature 5 description:** Rye crumbs, cultured cream, preserved lemon
**Feature 5 price:** 18

**Feature 6 title:** Buckwheat tart
**Feature 6 description:** Burnt honey custard, sea salt caramel
**Feature 6 price:** 14

### About Preview
**Eyebrow:** OUR STORY

**Heading:** Built by two Maine trades

**Body paragraphs:**
1. Harbor & Hearth was founded by a former shipyard welder turned chef and a longtime oyster farmer from Casco Bay. One knows fire, steel, and the discipline of heat. The other knows tide, weather, and the patience of cold water.
2. Together they built a restaurant that feels unmistakably local — polished, yes, but still grounded in the working coast that shaped it.

**CTA:** Read the Story

### Private Dining Teaser
**Eyebrow:** PRIVATE DINING

**Heading:** Small gatherings, held warmly

**Body:** From milestone birthdays to rehearsal-adjacent dinners and client evenings, Harbor & Hearth hosts intimate groups with tailored menus, attentive pacing, and a room that already knows how to glow.

**Meta line:** Best for 10–24 guests seated · partial and full-room options

**CTA:** Plan an Event

### Testimonials / Press Quotes
1. **Quote:** “One of the most quietly confident dining rooms in Portland — smoke, shellfish, and service all in elegant balance.”
   **Source:** The Forecaster, seasonal dining guide
2. **Quote:** “A date-night place for people who care about ingredients but don’t need the performance.”
   **Source:** Local guest note
3. **Quote:** “The oysters are cold, the fire is real, and the room gets the light exactly right.”
   **Source:** Weekend traveler journal

### Visit Section
**Heading:** Visit Harbor & Hearth

**Address label:** Address
**Address value:** 18 Wharf Lantern Lane, Portland, ME 04101

**Hours label:** Hours
**Hours value:** Tuesday–Thursday 5–9 PM · Friday–Saturday 5–10 PM · Sunday 4:30–8:30 PM · Closed Monday

**Reservations label:** Reservations
**Reservations value:** Walk-ins welcome when space allows. Reservations recommended for weekends and all parties of four or more.

**Phone label:** Phone
**Phone value:** (207) 555-0148

**CTA:** Get in Touch

---

## About Page Copy

### Intro Header
**Eyebrow:** ABOUT HARBOR & HEARTH

**Heading:** A room shaped by heat, tide, and restraint

**Body:** Harbor & Hearth draws its point of view from two Maine lives: one spent around sparks and steel, the other in cold working water. The restaurant brings those worlds together in a dining room built on focus, hospitality, and a strong sense of place.

### Founding Story
**Heading:** The founding story

**Paragraph 1:** Before service and plateware, there was the shipyard. Our chef-founder learned heat first through welding — how flame changes material, how patience alters outcome, how precision matters more than spectacle.

**Paragraph 2:** On the water, our co-founder spent years raising oysters in Casco Bay, learning the daily language of salinity, weather, and season. That same sensitivity now shapes the raw bar and the way the menu moves through the year.

**Paragraph 3:** Harbor & Hearth sits where those disciplines meet: fire and tide, craft and welcome, coastal grit and quiet refinement.

### Founder Profiles
**Profile 1 name:** Elias Mercer
**Profile 1 role:** Co-founder & Chef
**Profile 1 bio:** Elias brings a welder’s discipline to the hearth — clean heat, strong technique, and a refusal to overwork good ingredients. His cooking favors smoke, texture, and clarity.

**Profile 2 name:** Nora Vale
**Profile 2 role:** Co-founder & Oyster Director
**Profile 2 bio:** Nora has spent more than a decade around Maine shellfish. She curates the raw bar, shapes producer relationships, and keeps the restaurant anchored to the water that defines it.

### Sourcing Section
**Heading:** Sourced close. Treated simply.

**Paragraph 1:** The menu is built around Maine seafood, regional farms, and a small circle of producers we trust for consistency and care.

**Paragraph 2:** Expect oysters from Casco Bay, cold-water fish when the catch is right, grains and dairy from New England makers, and produce chosen for flavor over abundance.

**Paragraph 3:** We do less to ingredients on purpose. Fire, acid, salt, smoke, and time do enough.

### Quote Band
**Quote:** “We want the room to feel like the coast at dusk — calm, precise, and carrying just enough edge.”

**Attribution:** Harbor & Hearth founding note

### CTAs
**Primary:** Explore the Menu
**Secondary:** Get in Touch

---

## Menu Page Copy

### Intro
**Eyebrow:** SEASONAL MENU

**Heading:** A concise menu led by fire and the water

**Body:** Our offerings shift with catch, weather, and what’s coming off the hearth strongest that night. Sample items below reflect the shape of service, not a fixed daily list.

### Raw Bar
**Heading:** Raw Bar
**Note:** Cold, bright, and close to the tide.

1. Casco Bay oysters — Mignonette, lemon, horseradish — 24 / half dozen
2. Island Creek oysters — Green peppercorn mignonette — 27 / half dozen
3. Chilled shrimp — Smoked cocktail sauce, lemon — 21
4. Tuna crudo — Sea beans, citrus oil, radish — 19

### Small Plates
**Heading:** Small Plates
**Note:** Built to share, though we understand if you don’t.

1. Smoked haddock fritters — Pickled shallot aioli — 15
2. Ember carrots — Labneh, dukkah, brassica ash — 16
3. Coal-roasted cabbage — Rye crumbs, cultured cream, preserved lemon — 18
4. Grilled littlenecks — White wine, garlic, fennel pollen — 20

### Hearth
**Heading:** Hearth
**Note:** The center of the room. The deepest part of the menu.

1. Charred halibut — Brown butter, grilled fennel, sea herbs — 38
2. Half roasted chicken — Black garlic jus, scorched brassicas — 32
3. Fire-seared pork collar — Apple mostarda, chicories — 34
4. Wood-grilled maitake — Lentils, onion broth, smoked butter — 29

### Desserts
**Heading:** Desserts
**Note:** Quiet endings with enough contrast to matter.

1. Buckwheat tart — Burnt honey custard, sea salt caramel — 14
2. Chocolate mousse — Toasted oat crumble, espresso cream — 13
3. Poached pear — Bay leaf syrup, mascarpone, walnut — 12

### Cocktails / Wine / Beer
**Heading:** Cocktails, Wine & Beer
**Note:** Clean, coastal, and built for the table.

**Cocktails:**
- Wharf Martini — Gin, dry vermouth, kelp brine — 17
- Brass Rail — Rye, amaro, burnt orange — 18
- Cold Current — Aquavit, grapefruit, dill, tonic — 16

**Wine:**
- Focused list of mineral whites, savory rosés, and restrained reds available by the glass and bottle.

**Beer:**
- Rotating Maine lagers, saisons, and stout pours.

### CTA Banner
**Heading:** Make a night of it

**Body:** Reserve ahead for weekends, celebrations, and any evening that deserves oysters first.

**Primary CTA:** Reserve a Table
**Secondary CTA:** Ask About Private Dining

---

## Private Dining Page Copy

### Hero
**Eyebrow:** PRIVATE DINING

**Heading:** Intimate dinners with warmth, polish, and a little glow

**Body:** Harbor & Hearth is designed for gatherings that feel personal from the first welcome to the last plate cleared. We host small groups with flexible formats, tailored menus, and a room that already knows how to hold a memorable night.

### Event Types and Capacity
1. **Celebrations** — Birthdays, anniversaries, and reunion dinners with seated service for 10–24 guests.
2. **Client & Team Evenings** — Quiet, design-conscious hospitality for small business dinners, hosted tastings, and relationship-building meals.
3. **Custom Gatherings** — Flexible partial buyouts and full-room evenings for occasions that need more intimacy than spectacle.

**Capacity note:** Seated events for up to 24 guests · Full-room standing reception by request

### Sample Experience / Inclusions
**Heading:** What we can arrange

**Body:** Each event is tailored to the group, but private dining typically includes a seasonal shared menu, raw bar add-ons, beverage pairings, and pacing designed around conversation.

**Included list:**
- Family-style or coursed dinner formats
- Oyster and chilled seafood add-ons
- Curated cocktail, wine, and NA beverage pairings
- Place cards and menu customization on request
- Dedicated service team for the evening

**Sample flow heading:** Sample evening

**Sample flow:**
- Welcome cocktail and oysters
- Shared starters for the table
- Choice of hearth-led mains and sides
- Seasonal dessert finish

### Inquiry CTA
**Heading:** Start the conversation

**Body:** Tell us your date, group size, and the kind of evening you have in mind. We’ll follow up with availability and a proposed format.

**CTA:** Inquire Now

---

## Contact Page Copy

### Header
**Eyebrow:** CONTACT

**Heading:** Come by, call, or plan ahead

**Body:** We keep things simple: clear hours, a warm welcome, and direct answers if you need them.

### Contact Cards
**Address**
18 Wharf Lantern Lane
Portland, ME 04101

**Phone**
(207) 555-0148

**Email**
hello@harborandhearth.com

**Hours**
Tuesday–Thursday 5–9 PM
Friday–Saturday 5–10 PM
Sunday 4:30–8:30 PM
Closed Monday

### Map Placeholder
**Title:** In Portland’s Old Port

**Address:** A short walk from the waterfront, tucked just off the busier cobblestone stretch.

**Note:** Street parking and nearby garages available. Rideshare drop-off recommended on busy weekend evenings.

### Form
**Title:** Reservation & Inquiry Form

**Fields:**
- Name
- Email
- Phone
- Desired date
- Party size
- Inquiry type
- Message

**Inquiry type options:**
- Reservation question
- Private dining
- General inquiry
- Press / partnership

**Submit button:** Send Inquiry

### FAQ
1. **Do you accept walk-ins?** Yes, when space allows. Bar and counter availability shifts nightly, so reservations are recommended for weekends.
2. **Where should we park?** There is metered street parking nearby plus several public garages in the Old Port.
3. **Can you accommodate dietary needs?** We can usually accommodate common dietary preferences with notice. Let us know when booking.
4. **Is private dining available for smaller groups?** Yes. We host intimate gatherings and can suggest the best format based on your group size and date.

### Footer Copy
**Address heading:** Harbor & Hearth
**Address text:** 18 Wharf Lantern Lane
Portland, ME 04101

**Hours heading:** Hours
**Hours text:** Tue–Thu 5–9 PM
Fri–Sat 5–10 PM
Sun 4:30–8:30 PM

**Navigation heading:** Explore
**Links:** Home / About / Menu / Private Dining / Contact

**Reservation CTA:** Reserve a Table

**Footer note:** Cooked by flame. Rooted in the coast.

## Image References

### Core image list
1. Home hero — `https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&h=1100&fit=crop`
   - Use on `/`
   - Alt: Intimate restaurant dining room with warm light and seated guests
2. Live-fire card — `https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?w=900&h=700&fit=crop`
   - Use on `/`
   - Alt: Chef working over open flame in a restaurant kitchen
3. Oysters card — `https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=900&h=700&fit=crop`
   - Use on `/`
   - Alt: Fresh oysters served on ice with lemon
4. Cocktail card — `https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=900&h=700&fit=crop`
   - Use on `/`
   - Alt: Amber cocktail in a stemmed glass on a dim bar
5. Featured dish — `https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&h=900&fit=crop`
   - Use on `/`
   - Alt: Refined seafood plate with char and sauce detail
6. Vegetable plate — `https://images.unsplash.com/photo-1547592180-85f173990554?w=1200&h=900&fit=crop`
   - Use on `/`
   - Alt: Fire-roasted vegetable dish plated on stoneware
7. About preview / private dining support — `https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&h=1400&fit=crop`
   - Use on `/` and `/private-dining`
   - Alt: Chef plating food in a warm kitchen
8. Group dining — `https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=1200&h=900&fit=crop`
   - Use on `/`
   - Alt: Friends gathered around a candlelit dinner table
9. Exterior / neighborhood — `https://images.unsplash.com/photo-1523538290088-51e3e7d2a8d8?w=1200&h=900&fit=crop`
   - Use on `/`
   - Alt: Historic city street with storefronts at dusk
10. About intro — `https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&h=900&fit=crop`
   - Use on `/about` and `/private-dining`
   - Alt: Refined restaurant table setting in warm light
11. Founding story — `https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=1100&h=1300&fit=crop`
   - Use on `/about`
   - Alt: Kitchen workspace with chef preparing a dish
12. Chef founder portrait — `https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=900&h=1100&fit=crop`
   - Use on `/about`
   - Alt: Chef portrait in a professional kitchen
13. Oyster founder detail — `https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?w=900&h=1100&fit=crop`
   - Use on `/about`
   - Alt: Hands holding shellfish over a work surface
14. Seafood sourcing — `https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=1000&h=800&fit=crop`
   - Use on `/about`
   - Alt: Fresh shellfish and seafood arranged on ice
15. Produce sourcing — `https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1000&h=800&fit=crop`
   - Use on `/about`
   - Alt: Seasonal vegetables prepared for service
16. About gallery interior — `https://images.unsplash.com/photo-1552566626-52f8b828add9?w=900&h=700&fit=crop`
   - Use on `/about`
   - Alt: Restaurant interior with dark seating and ambient light
17. About gallery wine — `https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=900&h=700&fit=crop`
   - Use on `/about`
   - Alt: Wine glasses and bottle on a softly lit table
18. About gallery plate — `https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&h=700&fit=crop`
   - Use on `/about`
   - Alt: Detailed plated meal photographed from above
19. About gallery linen — `https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=900&h=700&fit=crop`
   - Use on `/about`
   - Alt: Tabletop with folded linen, cutlery, and glassware
20. Menu intro — `https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=1000&h=800&fit=crop`
   - Use on `/menu`
   - Alt: Carefully plated seafood dish on a dark table
21. Menu raw bar — `https://images.unsplash.com/photo-1579631542720-3a87824fff86?w=1000&h=800&fit=crop`
   - Use on `/menu`
   - Alt: Oysters and shellfish served on crushed ice
22. Menu hearth — `https://images.unsplash.com/photo-1559847844-5315695dadae?w=1000&h=800&fit=crop`
   - Use on `/menu`
   - Alt: Main course with grilled fish and charred vegetables
23. Menu cocktail — `https://images.unsplash.com/photo-1536935338788-846bb9981813?w=1000&h=800&fit=crop`
   - Use on `/menu`
   - Alt: Cocktail with citrus garnish on a moody bar top
24. Private dining hero — `https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1600&h=900&fit=crop`
   - Use on `/private-dining`
   - Alt: Elegant dinner gathering around a long table
25. Private dining detail — `https://images.unsplash.com/photo-1528605105345-5344ea20e269?w=1000&h=800&fit=crop`
   - Use on `/private-dining`
   - Alt: Close-up of place settings and dinner details
26. Contact exterior — `https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1000&h=700&fit=crop`
   - Use on `/contact`
   - Alt: City street with storefronts and evening light

## Logo & Favicon SVG

### Logo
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

### Favicon
```svg
<svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M31 10C36 15 40 20 40 28C40 37 33.5 44 25.5 44C19.2 44 14 39.2 14 33C14 28.8 16.1 25.4 19.8 22.6C20.4 28 24.8 31.2 29.8 31.2C34.2 31.2 38.6 29.5 44 26.8C42.4 31 39.2 34.2 34.6 35.6C30.8 36.7 26.8 36.6 22.4 35.4C25.2 38.4 28.4 40 32 40C38.7 40 44 34.5 44 27.8C44 20.6 39.5 14.7 31 10Z" fill="#17313A"/>
</svg>
```

## Responsive Notes
- Below `960px`: all two-column editorial layouts become single-column stacks
- Below `900px`: desktop nav hides; drawer nav activates
- Menu highlight cards on mobile should become horizontal snap-scroll cards before the full text menu list
- Maintain h1 at `44px` on mobile
- Body text stays at `18px` unless spacing forces `17px` minimum; do not go smaller visually than comfortable reading size
- Footer shifts from three columns to stacked blocks with clear spacing
- Contact cards collapse from four-across to two-across on tablet, one-per-row on narrow mobile
- Maintain strong tap targets: buttons minimum `44px` height
- Preserve image crops with `object-cover`; prioritize center-left crop for people and upper-center crop for table scenes
- Motion should reduce or disable cleanly under `prefers-reduced-motion`

## Accessibility Notes
- Use semantic heading order: one `h1` per page, descending structure after that
- All images require descriptive alt text from the image reference list
- Buttons and links need visible focus states in brass or ember orange with AA-compliant contrast
- Nav drawer must trap focus when open and close on Escape
- Form fields must have visible labels, not placeholder-only UI
- Maintain contrast ratios from the approved palette rules
