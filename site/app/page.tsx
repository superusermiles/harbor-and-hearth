import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Boutique Bed and Breakfast in Rockport, Maine | Harbor & Hearth',
  description:
    'Book a boutique bed and breakfast in Rockport, Maine at Harbor & Hearth for harbor-close rooms, seasonal breakfast, and a quiet Midcoast stay.',
  keywords: [
    'boutique bed and breakfast Rockport Maine',
    'Rockport Maine bed and breakfast',
    'boutique inn Rockport Maine',
    'romantic getaway Rockport Maine',
    'places to stay near Rockport Harbor',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Boutique Bed and Breakfast in Rockport, Maine | Harbor & Hearth',
    description:
      'Stay near Rockport Harbor in a restored captain’s house with intimate rooms, seasonal breakfast, and thoughtful coastal hospitality.',
    url: 'https://harbor-and-hearth.vercel.app/',
  },
  twitter: {
    title: 'Boutique Bed and Breakfast in Rockport, Maine | Harbor & Hearth',
    description:
      'Harbor-close rooms, seasonal breakfasts, and quiet coastal stays at Harbor & Hearth in Rockport, Maine.',
  },
};

const featuredRooms = [
  {
    name: 'Captain’s Room',
    summary:
      'A corner room with harbor-facing light, a queen bed, and a reading chair by the window.',
    meta: 'Queen bed · Sleeps 2',
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1000&h=1200&fit=crop',
    alt: 'Captain’s Room at Harbor & Hearth, a boutique bed and breakfast in Rockport, Maine',
  },
  {
    name: 'Harbor Suite',
    summary:
      'Our most spacious stay, with a king bed, sitting area, and a calm palette of oat, blue, and ash wood.',
    meta: 'King bed · Sleeps 2',
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1000&h=1200&fit=crop',
    alt: 'Harbor Suite guest room at Harbor & Hearth in Rockport, Maine',
  },
  {
    name: 'Top Floor Queen',
    summary:
      'Tucked beneath the eaves with a queen bed, vintage desk, and a quiet sense of retreat.',
    meta: 'Queen bed · Sleeps 2',
    image:
      'https://images.unsplash.com/photo-1505693416388-36c4d0d5ad32?w=1000&h=1200&fit=crop',
    alt: 'Top Floor Queen room for a quiet coastal stay in Rockport, Maine',
  },
];

const stats = [
  { value: '9', label: 'guest rooms', note: 'Each with its own mood and layout.' },
  { value: '5 min', label: 'to the harbor', note: 'Walkable to the water, galleries, and cafés.' },
  {
    value: 'Seasonal',
    label: 'breakfast served',
    note: 'Local pastries, fruit, coffee, and savory morning dishes.',
  },
];

const amenities = [
  'Seasonal breakfast included',
  'Ensuite baths in every room',
  'Fast Wi‑Fi throughout the house',
  'Writing desks in select rooms',
  'Tea and pantry corner',
  'Walkable harbor location',
];

const experiences = [
  {
    title: 'Harbor mornings',
    body: 'Walk down to the water with coffee in hand, then come back to breakfast as the town eases into the day.',
  },
  {
    title: 'Coastal wandering',
    body: 'Spend the afternoon driving the quiet roads, browsing nearby galleries, or taking the long way along the shoreline.',
  },
  {
    title: 'Creative retreats',
    body: 'Book a few rooms — or the whole house — for writing days, design resets, and small gatherings that need calm more than spectacle.',
  },
];

const subQuotes = [
  '“Breakfast alone is worth planning a midweek escape around.” — Guest note',
  '“Thoughtful in all the right ways.” — Weekend traveler',
];

export default function HomePage() {
  return (
    <>
      <section className="relative flex min-h-screen items-end overflow-hidden bg-primary pt-28 text-background">
        <img
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1600&h=1100&fit=crop"
          alt="Harbor & Hearth boutique bed and breakfast overlooking Rockport Harbor in Maine"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/68" />
        <div className="relative mx-auto flex w-full max-w-6xl px-5 pb-16 md:px-8 md:pb-20 lg:px-10 lg:pb-24">
          <div className="max-w-[560px]">
            <p className="border-t border-secondary pt-4 text-[13px] font-semibold uppercase tracking-[0.22em] text-secondary">
              ROCKPORT, MAINE
            </p>
            <h1 className="mt-6 max-w-xl font-heading text-[40px] leading-none font-bold md:text-[56px]">
              Boutique bed and breakfast stays in Rockport, Maine.
            </h1>
            <p className="mt-6 max-w-xl text-[17px] leading-8 text-background/86 md:text-lg">
              Harbor &amp; Hearth is a nine-room bed-and-breakfast in a restored 1880s captain’s house overlooking Rockport Harbor. Come for salt air, seasonal breakfasts, and the kind of quiet that settles in quickly.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/rooms/"
                className="inline-flex min-h-11 items-center justify-center rounded-pill bg-accent px-6 py-3 font-semibold text-background transition-all duration-300 hover:-translate-y-0.5 hover:shadow-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
              >
                View Rooms
              </Link>
              <Link
                href="/contact/"
                className="inline-flex min-h-11 items-center justify-center rounded-pill border border-background/45 px-6 py-3 font-semibold text-background transition-all duration-300 hover:-translate-y-0.5 hover:bg-background/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
              >
                Contact / Book Inquiry
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background px-5 py-16 md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div>
            <img
              src="https://images.unsplash.com/photo-1494526585095-c41746248156?w=1200&h=900&fit=crop"
              alt="Historic captain’s house exterior at Harbor & Hearth in Rockport, Maine"
              className="h-[300px] w-full rounded-xl object-cover shadow-medium md:h-[420px]"
            />
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.22em] text-secondary">House story</p>
            <h2 className="mt-4 max-w-xl font-heading text-[30px] leading-tight text-primary md:text-[40px]">
              Historic bones. Present-day ease.
            </h2>
            <div className="mt-6 max-w-2xl space-y-4 text-text/78">
              <p>
                The house has watched the harbor for well over a century. Today, its old proportions, creaking stairs, and tall windows remain, joined by warm bedding, calm bathrooms, and spaces designed to feel considered rather than overdone.
              </p>
              <p>
                Everything here is meant to slow the pace just enough: coffee before the town wakes, notes left beside your breakfast, and a short walk to the water whenever the light looks especially good.
              </p>
            </div>
          </div>
          <div className="grid gap-5 self-end">
            {stats.map((stat) => (
              <article key={stat.label} className="rounded-xl bg-secondary p-6 shadow-soft">
                <p className="font-heading text-[40px] leading-none text-primary md:text-[48px]">{stat.value}</p>
                <h3 className="mt-3 text-lg font-semibold text-text">{stat.label}</h3>
                <p className="mt-2 text-text/76">{stat.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background px-5 py-16 md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Featured rooms</p>
            <h2 className="mt-4 font-heading text-[30px] leading-tight text-primary md:text-[40px]">Rooms with quiet character.</h2>
            <p className="mt-4 text-text/78">
              No two rooms are exactly alike, but all are built around the same feeling: soft light, simple comfort, and a little room to exhale.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3 md:gap-8">
            {featuredRooms.map((room) => (
              <article key={room.name} className="overflow-hidden rounded-xl bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-medium">
                <div className="overflow-hidden">
                  <img src={room.image} alt={room.alt} data-card-image="true" className="h-80 w-full object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-[28px] text-primary">{room.name}</h3>
                  <p className="mt-3 text-text/78">{room.summary}</p>
                  <p className="mt-5 text-sm font-semibold uppercase tracking-[0.14em] text-muted">{room.meta}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted/10 px-5 py-16 md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=1200&h=1000&fit=crop"
              alt="Seasonal breakfast at Harbor & Hearth bed and breakfast in Rockport, Maine"
              className="h-full min-h-[380px] w-full rounded-xl object-cover shadow-medium"
            />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Breakfast & amenities</p>
            <h2 className="mt-4 font-heading text-[30px] leading-tight text-primary md:text-[40px]">Breakfast, done with care.</h2>
            <div className="mt-6 space-y-4 text-text/78">
              <p>
                Each morning begins with house-made touches and local ingredients: warm scones, fruit in season, strong coffee, and a changing savory plate shaped by the market and the weather.
              </p>
              <p>
                Beyond the breakfast room, the house offers the comforts that matter most — fast Wi‑Fi, good showers, honest recommendations, and spaces that never feel busy.
              </p>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {amenities.map((item) => (
                <div key={item} className="rounded-lg border border-secondary/40 bg-background px-4 py-3 text-sm font-medium text-text shadow-soft">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background px-5 py-16 md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Seasonal experiences</p>
            <h2 className="mt-4 font-heading text-[30px] leading-tight text-primary md:text-[40px]">A stay shaped by the season.</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3 lg:grid-cols-1">
              {experiences.map((item) => (
                <article key={item.title} className="rounded-xl border border-secondary/35 bg-background p-6 shadow-soft">
                  <h3 className="font-heading text-[28px] text-primary">{item.title}</h3>
                  <p className="mt-3 text-text/78">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-xl shadow-medium lg:translate-y-8">
            <img
              src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=1200&h=800&fit=crop"
              alt="Rockport Harbor shoreline and calm Maine coastal water near Harbor & Hearth"
              className="h-full min-h-[420px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-primary px-5 py-20 text-background md:px-8 md:py-28 lg:px-10">
        <div className="mx-auto max-w-5xl text-center">
          <blockquote className="font-heading text-[32px] leading-tight md:text-[48px]">
            “The rare kind of stay that feels both beautifully kept and entirely unforced.”
          </blockquote>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {subQuotes.map((quote) => (
              <p key={quote} className="rounded-xl border border-background/14 px-6 py-5 text-background/82">
                {quote}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background px-5 py-16 md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto max-w-5xl rounded-[28px] bg-secondary px-8 py-10 text-center shadow-medium md:px-12 md:py-14">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary/70">Book a stay</p>
          <h2 className="mt-4 font-heading text-[30px] leading-tight text-primary md:text-[40px]">
            Looking for a quiet coastal stay in Rockport?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-text/78">
            With only nine rooms, Harbor &amp; Hearth stays personal by design. Reach out with your dates and we’ll help you find the right room.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/contact/#inquiry-form" className="inline-flex min-h-11 items-center justify-center rounded-pill bg-accent px-6 py-3 font-semibold text-background transition-all duration-300 hover:-translate-y-0.5 hover:shadow-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">Send an Inquiry</Link>
            <Link href="/experiences/" className="inline-flex min-h-11 items-center justify-center rounded-pill border border-primary px-6 py-3 font-semibold text-primary transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary hover:text-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">Explore Experiences</Link>
          </div>
        </div>
      </section>
    </>
  );
}
