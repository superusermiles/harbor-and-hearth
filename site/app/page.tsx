import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Live-Fire Restaurant Portland Maine | Harbor & Hearth',
  description:
    'Visit Harbor & Hearth, a live-fire restaurant and oyster bar in Portland, Maine, for Casco Bay oysters, hearth-led seafood, cocktails, and intimate dining in the Old Port.',
  keywords: [
    'live-fire restaurant Portland Maine',
    'oyster bar Portland Maine',
    'seafood restaurant Old Port Portland',
    'date night restaurant Portland Maine',
    'private dining Portland Maine',
  ],
  openGraph: {
    title: 'Live-Fire Restaurant Portland Maine | Harbor & Hearth',
    description:
      'Discover Harbor & Hearth in Portland, Maine for oysters, seafood, cocktails, and intimate dining in the Old Port.',
    url: 'https://harbor-and-hearth.vercel.app',
  },
  twitter: {
    title: 'Live-Fire Restaurant Portland Maine | Harbor & Hearth',
    description:
      'Discover Harbor & Hearth in Portland, Maine for oysters, seafood, cocktails, and intimate dining in the Old Port.',
  },
  alternates: { canonical: '/' },
};

const experiences = [
  {
    title: 'Live-Fire Cooking',
    body: 'Seafood, vegetables, and cuts from nearby farms meet open flame, smoke, and a steady hand. The result is depth without heaviness.',
    image: 'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?w=900&h=700&fit=crop',
    alt: 'Live-fire seafood cooking at Harbor & Hearth restaurant in Portland, Maine',
  },
  {
    title: 'Oysters & Raw Bar',
    body: 'A rotating selection from Casco Bay and beyond, served cold, bright, and simply dressed so the water still speaks.',
    image: 'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=900&h=700&fit=crop',
    alt: 'Fresh oysters on ice at Harbor & Hearth oyster bar in Portland, Maine',
  },
  {
    title: 'Seasonal Cocktails',
    body: 'Bracing martinis, citrus-cut highballs, and spirit-forward pours built to sit naturally beside shellfish and char.',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=900&h=700&fit=crop',
    alt: 'Seasonal cocktail at Harbor & Hearth seafood restaurant in Portland, Maine',
  },
];

const quoteCards = [
  {
    quote:
      '“One of the most quietly confident dining rooms in Portland — smoke, shellfish, and service all in elegant balance.”',
    source: 'The Forecaster, seasonal dining guide',
  },
  {
    quote:
      '“A date-night place for people who care about ingredients but don’t need the performance.”',
    source: 'Local guest note',
  },
  {
    quote: '“The oysters are cold, the fire is real, and the room gets the light exactly right.”',
    source: 'Weekend traveler journal',
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative flex min-h-screen items-end overflow-hidden bg-primary pt-28 text-background">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&h=1100&fit=crop"
          alt="Harbor & Hearth live-fire restaurant dining room in Portland, Maine"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/72" />
        <div className="relative mx-auto flex w-full max-w-6xl px-5 pb-16 md:px-8 md:pb-20 lg:px-10 lg:pb-24">
          <div className="max-w-[560px]">
            <p className="border-t border-secondary pt-4 text-[13px] font-semibold uppercase tracking-[0.22em] text-secondary">
              PORTLAND, MAINE · LIVE-FIRE RESTAURANT &amp; OYSTER BAR
            </p>
            <h1 className="mt-6 max-w-xl font-heading text-[44px] leading-none font-bold md:text-[64px]">
              Live-fire restaurant and oyster bar in Portland, Maine
            </h1>
            <p className="mt-6 max-w-xl text-[17px] leading-8 text-background/84 md:text-lg">
              Harbor &amp; Hearth is a 38-seat neighborhood restaurant in Portland’s Old Port, where wood smoke, cold Atlantic shellfish, and quiet craft meet at the table. Come for oysters, fire-kissed plates, and a room that feels intimate from the first pour to the last ember.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link href="/contact/#inquiry-form" className="inline-flex min-h-11 items-center justify-center rounded-pill bg-accent px-6 py-3 font-semibold text-text transition-all duration-300 hover:-translate-y-0.5 hover:shadow-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary">
                Reserve a Table
              </Link>
              <Link href="/menu/" className="inline-flex min-h-11 items-center justify-center rounded-pill border border-background/45 px-6 py-3 font-semibold text-background transition-all duration-300 hover:-translate-y-0.5 hover:bg-background/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary">
                View Menu
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background px-5 py-10 md:px-8 md:py-14 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Harbor philosophy</p>
          <h2 className="mt-4 font-heading text-3xl leading-tight text-primary md:text-[40px]">Fire, tide, and Maine ingredients treated with restraint.</h2>
          <div className="mx-auto mt-5 h-px w-20 bg-secondary" />
          <p className="mt-5 text-text/74">Tucked into the Old Port, a few blocks from the working waterfront.</p>
        </div>
      </section>

      <section className="bg-background px-5 py-16 md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Signature experience</p>
            <h2 className="mt-4 font-heading text-[32px] leading-tight text-primary md:text-[40px]">A room guided by heat, shell, and a steady pour</h2>
          </div>
          <div className="mt-10 -mx-5 overflow-x-auto px-5 pb-2 md:mx-0 md:px-0">
            <div className="grid auto-cols-[82%] grid-flow-col gap-6 snap-x snap-mandatory md:grid-cols-3 md:grid-flow-row md:auto-cols-auto md:gap-8">
              {experiences.map((item) => (
                <article key={item.title} className="snap-start overflow-hidden rounded-xl bg-muted shadow-soft transition-transform duration-300 hover:-translate-y-1 hover:shadow-medium">
                  <div className="overflow-hidden">
                    <img src={item.image} alt={item.alt} className="h-64 w-full object-cover transition-transform duration-500 hover:scale-[1.03]" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-[28px] leading-tight text-primary">{item.title}</h3>
                    <p className="mt-3 text-text/78">{item.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-muted/45 px-5 py-16 md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Featured highlights</p>
            <h2 className="mt-4 font-heading text-[32px] leading-tight text-primary md:text-[40px]">From the hearth and the raw bar</h2>
            <p className="mt-4 text-text/76">The menu shifts with weather, catch, and what the fire is doing best that night.</p>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-8">
            <article className="overflow-hidden rounded-xl bg-background shadow-soft">
              <img src="https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&h=900&fit=crop" alt="Hearth-led seafood plate at Harbor & Hearth live-fire restaurant in Portland, Maine" className="h-80 w-full object-cover" />
              <div className="grid gap-4 p-6 md:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Raw bar feature</p>
                  <h3 className="mt-3 font-heading text-[28px] text-primary">Casco Bay oysters</h3>
                  <p className="mt-2 text-text/74">Mignonette, lemon, horseradish</p>
                  <p className="mt-4 text-lg font-semibold text-primary">24 / half dozen</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Hearth feature</p>
                  <h3 className="mt-3 font-heading text-[28px] text-primary">Charred halibut</h3>
                  <p className="mt-2 text-text/74">Brown butter, grilled fennel, sea herbs</p>
                  <p className="mt-4 text-lg font-semibold text-primary">38</p>
                </div>
              </div>
            </article>
            <div className="grid gap-6">
              <article className="overflow-hidden rounded-xl bg-background shadow-soft">
                <img src="https://images.unsplash.com/photo-1547592180-85f173990554?w=1200&h=900&fit=crop" alt="Fire-roasted vegetable dish at Harbor & Hearth restaurant in Portland, Maine" className="h-60 w-full object-cover" />
                <div className="p-6">
                  <h3 className="font-heading text-[28px] text-primary">Ember carrots</h3>
                  <p className="mt-2 text-text/74">Labneh, dukkah, brassica ash</p>
                  <p className="mt-4 text-lg font-semibold text-primary">16</p>
                </div>
              </article>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-1">
                <article className="rounded-xl bg-background p-6 shadow-soft">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">On the side</p>
                  <ul className="mt-4 space-y-4">
                    <li>
                      <h3 className="font-heading text-2xl text-primary">Smoked haddock fritters</h3>
                      <p className="text-text/74">Pickled shallot aioli · 15</p>
                    </li>
                    <li>
                      <h3 className="font-heading text-2xl text-primary">Coal-roasted cabbage</h3>
                      <p className="text-text/74">Rye crumbs, cultured cream, preserved lemon · 18</p>
                    </li>
                  </ul>
                </article>
                <article className="rounded-xl bg-background p-6 shadow-soft">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Sweet finish</p>
                  <h3 className="mt-4 font-heading text-2xl text-primary">Buckwheat tart</h3>
                  <p className="mt-2 text-text/74">Burnt honey custard, sea salt caramel · 14</p>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background px-5 py-16 md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-center">
          <div className="overflow-hidden rounded-xl shadow-medium">
            <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&h=1400&fit=crop" alt="Chef plating seafood at Harbor & Hearth restaurant in Portland, Maine" className="h-full min-h-[420px] w-full object-cover" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">OUR STORY</p>
            <h2 className="mt-4 font-heading text-[32px] leading-tight text-primary md:text-[40px]">Built by two Maine trades</h2>
            <p className="mt-5 text-text/78">Harbor &amp; Hearth was founded by a former shipyard welder turned chef and a longtime oyster farmer from Casco Bay. One knows fire, steel, and the discipline of heat. The other knows tide, weather, and the patience of cold water.</p>
            <p className="mt-4 text-text/78">Together they built a restaurant that feels unmistakably local — polished, yes, but still grounded in the working coast that shaped it.</p>
            <Link href="/about/" className="mt-8 inline-flex min-h-11 items-center rounded-pill border border-primary px-6 py-3 font-semibold text-primary transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary hover:text-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary">
              Read the Story
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-primary px-5 py-20 text-background md:px-8 md:py-28 lg:px-10">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">PRIVATE DINING</p>
            <h2 className="mt-4 font-heading text-[32px] leading-tight md:text-[40px]">Small gatherings, held warmly</h2>
            <p className="mt-5 max-w-xl text-background/82">From milestone birthdays to rehearsal-adjacent dinners and client evenings, Harbor &amp; Hearth hosts intimate groups with tailored menus, attentive pacing, and a room that already knows how to glow.</p>
            <p className="mt-5 text-sm font-medium uppercase tracking-[0.12em] text-secondary">Best for 10–24 guests seated · partial and full-room options</p>
            <Link href="/private-dining/" className="mt-8 inline-flex min-h-11 items-center rounded-pill bg-accent px-6 py-3 font-semibold text-text transition-all duration-300 hover:-translate-y-0.5 hover:shadow-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary">
              Plan an Event
            </Link>
          </div>
          <div className="overflow-hidden rounded-xl shadow-hard">
            <img src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=1200&h=900&fit=crop" alt="Private dining gathering at Harbor & Hearth in Portland, Maine" className="h-full min-h-[360px] w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-background px-5 py-16 md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Guest notes</p>
            <h2 className="mt-4 font-heading text-[32px] leading-tight text-primary md:text-[40px]">What stays with people after the last course</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3 md:gap-8">
            {quoteCards.map((item) => (
              <article key={item.source} className="rounded-xl border border-muted bg-background p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-secondary hover:shadow-medium">
                <div className="mb-5 h-1 w-14 bg-secondary" />
                <p className="text-lg text-text/82">{item.quote}</p>
                <p className="mt-6 text-sm font-semibold uppercase tracking-[0.14em] text-primary/72">{item.source}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted/45 px-5 py-16 md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
          <div className="rounded-xl bg-background p-8 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Plan your visit</p>
            <h2 className="mt-4 font-heading text-[32px] leading-tight text-primary md:text-[40px]">Visit Harbor &amp; Hearth</h2>
            <dl className="mt-8 space-y-6">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary">Address</dt>
                <dd className="mt-2 text-text/80">18 Wharf Lantern Lane, Portland, ME 04101</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary">Hours</dt>
                <dd className="mt-2 text-text/80">Tuesday–Thursday 5–9 PM · Friday–Saturday 5–10 PM · Sunday 4:30–8:30 PM · Closed Monday</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary">Reservations</dt>
                <dd className="mt-2 text-text/80">Walk-ins welcome when space allows. Reservations recommended for weekends and all parties of four or more.</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary">Phone</dt>
                <dd className="mt-2"><a href="tel:+12075550148" className="transition-colors duration-300 hover:text-primary">(207) 555-0148</a></dd>
              </div>
            </dl>
            <Link href="/contact/" className="mt-8 inline-flex min-h-11 items-center rounded-pill border border-primary px-6 py-3 font-semibold text-primary transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary hover:text-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary">
              Get in Touch
            </Link>
          </div>
          <div className="relative overflow-hidden rounded-xl bg-primary p-6 shadow-medium">
            <div className="absolute inset-6 rounded-lg border border-background/18 [background-image:linear-gradient(rgba(246,241,232,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(246,241,232,0.1)_1px,transparent_1px)] [background-size:40px_40px]" />
            <div className="relative flex h-full min-h-[360px] flex-col justify-between rounded-lg border border-background/15 bg-primary/80 p-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Old Port map note</p>
                <p className="mt-3 max-w-sm text-background/78">Find us just off the busier cobblestone stretch, close enough to the harbor for a cold walk in and a warm room waiting.</p>
              </div>
              <div className="ml-auto mt-8 w-full max-w-sm overflow-hidden rounded-lg border border-background/15 shadow-hard">
                <img src="https://images.unsplash.com/photo-1523538290088-51e3e7d2a8d8?w=1200&h=900&fit=crop" alt="Old Port Portland Maine streets near Harbor & Hearth seafood restaurant" className="h-56 w-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
