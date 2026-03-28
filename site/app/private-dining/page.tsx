import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Private Dining in Portland Maine | Harbor & Hearth',
  description:
    'Book private dining at Harbor & Hearth in Portland, Maine, for intimate dinners, celebrations, and client gatherings in the Old Port.',
  keywords: [
    'private dining Portland Maine',
    'private event restaurant Portland Maine',
    'Old Port private dining',
    'group dining Portland Maine',
    'Harbor and Hearth private dining',
  ],
  openGraph: {
    title: 'Private Dining in Portland Maine | Harbor & Hearth',
    description:
      'Book Harbor & Hearth in Portland, Maine for intimate private dining, celebrations, and client dinners in the Old Port.',
    url: 'https://harbor-and-hearth.vercel.app/private-dining/',
  },
  twitter: {
    title: 'Private Dining in Portland Maine | Harbor & Hearth',
    description:
      'Book Harbor & Hearth in Portland, Maine for intimate private dining, celebrations, and client dinners in the Old Port.',
  },
  alternates: { canonical: '/private-dining/' },
};

const eventTypes = [
  {
    title: 'Celebrations',
    body: 'Birthdays, anniversaries, and reunion dinners with seated service for 10–24 guests.',
  },
  {
    title: 'Client & Team Evenings',
    body: 'Quiet, design-conscious hospitality for small business dinners, hosted tastings, and relationship-building meals.',
  },
  {
    title: 'Custom Gatherings',
    body: 'Flexible partial buyouts and full-room evenings for occasions that need more intimacy than spectacle.',
  },
];

const stripImages = [
  {
    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1000&h=800&fit=crop',
    alt: 'Private dining table at Harbor & Hearth restaurant in Portland, Maine',
  },
  {
    src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1000&h=800&fit=crop',
    alt: 'Candlelit private event room at Harbor & Hearth in Portland, Maine',
  },
  {
    src: 'https://images.unsplash.com/photo-1528605105345-5344ea20e269?w=1000&h=800&fit=crop',
    alt: 'Private dining place settings at Harbor & Hearth restaurant in Portland, Maine',
  },
];

export default function PrivateDiningPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-primary px-5 pt-32 pb-18 text-background md:px-8 lg:px-10">
        <img src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1600&h=900&fit=crop" alt="Private dining dinner at Harbor & Hearth in Portland, Maine" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-primary/72" />
        <div className="relative mx-auto max-w-4xl">
          <p className="text-[13px] font-semibold uppercase tracking-[0.22em] text-secondary">PRIVATE DINING</p>
          <h1 className="mt-6 max-w-3xl font-heading text-[44px] leading-none md:text-[64px]">Private dining in Portland, Maine for intimate gatherings</h1>
          <p className="mt-6 max-w-2xl text-background/84">Harbor &amp; Hearth is designed for gatherings that feel personal from the first welcome to the last plate cleared. We host small groups with flexible formats, tailored menus, and a room that already knows how to hold a memorable night.</p>
        </div>
      </section>

      <section className="bg-background px-5 py-16 md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Gatherings</p>
            <h2 className="mt-4 font-heading text-[32px] leading-tight text-primary md:text-[40px]">Event types and capacity</h2>
            <p className="mt-4 text-text/76">Seated events for up to 24 guests · Full-room standing reception by request</p>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3 lg:gap-8">
            {eventTypes.map((item) => (
              <article key={item.title} className="rounded-xl bg-muted p-6 shadow-soft">
                <h3 className="font-heading text-[28px] text-primary">{item.title}</h3>
                <p className="mt-4 text-text/78">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted/45 px-5 py-16 md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Sample experience</p>
            <h2 className="mt-4 font-heading text-[32px] leading-tight text-primary md:text-[40px]">What private dining includes</h2>
            <p className="mt-5 text-text/78">Each event is tailored to the group, but private dining typically includes a seasonal shared menu, raw bar add-ons, beverage pairings, and pacing designed around conversation.</p>
            <ul className="mt-6 space-y-3 text-text/78">
              <li>Family-style or coursed dinner formats</li>
              <li>Oyster and chilled seafood add-ons</li>
              <li>Curated cocktail, wine, and NA beverage pairings</li>
              <li>Place cards and menu customization on request</li>
              <li>Dedicated service team for the evening</li>
            </ul>
            <div className="mt-8 rounded-xl bg-background p-6 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Sample evening</p>
              <ul className="mt-4 space-y-3 text-text/78">
                <li>Welcome cocktail and oysters</li>
                <li>Shared starters for the table</li>
                <li>Choice of hearth-led mains and sides</li>
                <li>Seasonal dessert finish</li>
              </ul>
            </div>
          </div>
          <div className="overflow-hidden rounded-xl shadow-medium">
            <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&h=900&fit=crop" alt="Chef preparing private dining service at Harbor & Hearth restaurant in Portland, Maine" className="h-full min-h-[420px] w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-background px-5 py-16 md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Photo strip</p>
            <h2 className="mt-4 font-heading text-[32px] leading-tight text-primary md:text-[40px]">A room already prepared for the evening</h2>
          </div>
          <div className="mt-10 -mx-5 overflow-x-auto px-5 pb-2">
            <div className="grid auto-cols-[84%] grid-flow-col gap-4 snap-x snap-mandatory md:grid-cols-3 md:auto-cols-auto md:gap-6">
              {stripImages.map((image) => (
                <div key={image.src} className="snap-start overflow-hidden rounded-xl shadow-soft">
                  <img src={image.src} alt={image.alt} className="h-72 w-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-primary px-5 py-20 text-background md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Inquiry</p>
          <h2 className="mt-4 font-heading text-[32px] leading-tight md:text-[40px]">Start the conversation</h2>
          <p className="mt-4 text-background/82">Tell us your date, group size, and the kind of evening you have in mind. We’ll follow up with availability and a proposed format.</p>
          <Link href="/contact/#inquiry-form" className="mt-8 inline-flex min-h-11 items-center justify-center rounded-pill bg-accent px-6 py-3 font-semibold text-text transition-all duration-300 hover:-translate-y-0.5 hover:shadow-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary">Inquire Now</Link>
        </div>
      </section>
    </>
  );
}
