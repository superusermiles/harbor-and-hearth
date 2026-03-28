import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Harbor & Hearth | Rockport Maine Bed and Breakfast',
  description:
    'Learn about Harbor & Hearth, a Rockport, Maine bed and breakfast set in a restored captain’s house with local breakfasts and thoughtful coastal hospitality.',
  keywords: [
    'about Harbor and Hearth',
    'Rockport Maine bed and breakfast',
    'boutique inn Rockport Maine',
    'restored captain house Rockport Maine',
  ],
  alternates: { canonical: '/about/' },
  openGraph: {
    title: 'About Harbor & Hearth | Rockport Maine Bed and Breakfast',
    description:
      'Discover the story of Harbor & Hearth, a restored captain’s house turned boutique bed and breakfast in Rockport, Maine.',
    url: 'https://harbor-and-hearth.vercel.app/about/',
  },
  twitter: {
    title: 'About Harbor & Hearth | Rockport Maine Bed and Breakfast',
    description:
      'The story behind Harbor & Hearth, a restored captain’s house and boutique inn in Rockport, Maine.',
  },
};

const timeline = [
  {
    year: '1880',
    body: 'Built as a captain’s house overlooking the harbor.',
  },
  {
    year: '1920s',
    body: 'Welcomed generations of summer guests as Rockport became a seasonal coastal stop.',
  },
  {
    year: '2023',
    body: 'Careful restoration began, with original trim, floors, and windows preserved wherever possible.',
  },
  {
    year: '2025',
    body: 'Harbor & Hearth reopened as a nine-room inn centered on slow travel and local hospitality.',
  },
];

const partnerCards = [
  {
    name: 'Harbor Bakehouse',
    note: 'Morning pastries and crusty loaves from just up the road.',
  },
  {
    name: 'Aldermere Farm',
    note: 'Seasonal produce and pantry staples shaped by the Maine growing season.',
  },
  {
    name: 'Owls Head Sailing',
    note: 'Quiet coastal outings for guests who want to see the harbor from the water.',
  },
  {
    name: 'Camden Design Shop',
    note: 'A favorite for books, objects, and gifts with a local point of view.',
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-primary px-5 pt-32 pb-16 text-background md:px-8 md:pb-20 lg:px-10">
        <img
          src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1600&h=900&fit=crop"
          alt="Rockport, Maine coastal landscape near Harbor & Hearth bed and breakfast"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/72" />
        <div className="relative mx-auto max-w-4xl text-center">
          <p className="text-[13px] font-semibold uppercase tracking-[0.22em] text-secondary">OUR STORY</p>
          <h1 className="mt-6 font-heading text-[40px] leading-none md:text-[56px]">About Harbor &amp; Hearth in Rockport, Maine.</h1>
          <p className="mx-auto mt-6 max-w-3xl text-background/84">
            Harbor &amp; Hearth began with a shared instinct: to make a historic coastal house feel warm, useful, and deeply personal again.
          </p>
        </div>
      </section>

      <section className="bg-background px-5 py-16 md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="order-2 lg:order-1">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Owners’ story</p>
            <h2 className="mt-4 font-heading text-[30px] leading-tight text-primary md:text-[40px]">From books and boats to breakfast and light.</h2>
            <div className="mt-6 space-y-4 text-text/78">
              <p>
                The inn is the work of two owners whose lives already moved at the edge of language and craft. One spent years editing manuscripts and shaping stories sentence by sentence. The other restored wooden boats, working patiently with grain, joinery, and weathered hulls.
              </p>
              <p>
                When they found the house overlooking Rockport Harbor, they saw not a project to polish into perfection but a place worth listening to. Rooms were restored with restraint. Original details were kept wherever possible. Comfort was added quietly, with the goal of making guests feel held rather than impressed.
              </p>
              <p>
                The result is an inn for people who notice the right things: good linens, good coffee, old wood, harbor fog, and the pleasure of being somewhere with a clear point of view.
              </p>
            </div>
          </div>
          <div className="order-1 overflow-hidden rounded-xl shadow-medium lg:order-2">
            <img
              src="https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1100&h=1300&fit=crop"
              alt="Innkeepers portrait representing the hosts behind Harbor & Hearth in Rockport, Maine"
              className="h-full min-h-[440px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-muted/10 px-5 py-16 md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div className="rounded-[28px] bg-secondary p-8 shadow-medium md:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary/70">House history</p>
            <h2 className="mt-4 font-heading text-[30px] leading-tight text-primary md:text-[40px]">A harbor house across time.</h2>
            <div className="mt-8 space-y-6">
              {timeline.map((item) => (
                <article key={item.year} className="border-l border-primary/25 pl-5">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-primary/70">{item.year}</h3>
                  <p className="mt-2 text-text/80">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-xl shadow-soft">
            <img
              src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000&h=1200&fit=crop"
              alt="Historic clapboard detail on the restored Harbor & Hearth captain’s house in Rockport"
              className="h-full min-h-[420px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-primary px-5 py-20 text-background md:px-8 md:py-28 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <blockquote className="font-heading text-[32px] leading-tight md:text-[48px]">
            We wanted the house to feel calm, useful, and quietly beautiful — never overdesigned, never anonymous.
          </blockquote>
          <p className="mx-auto mt-6 max-w-3xl text-background/80">
            That means thoughtful modern comfort, breakfasts worth lingering over, and recommendations that come from people who genuinely know the coast. The luxury here is not excess. It is closeness to place.
          </p>
        </div>
      </section>

      <section className="bg-background px-5 py-16 md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Hosts lifestyle</p>
            <h2 className="mt-4 font-heading text-[30px] leading-tight text-primary md:text-[40px]">Hospitality in the details.</h2>
            <div className="mt-6 space-y-4 text-text/78">
              <p>
                You’ll feel it in the handwritten notes, the stack of books left in the sitting room, the flowers clipped from the garden, and the way breakfast arrives without fuss.
              </p>
              <p>
                You’ll also feel it in the practical things: clear directions, useful local advice, rooms that are easy to settle into, and a house that knows how to be quiet.
              </p>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="overflow-hidden rounded-xl shadow-soft">
              <img
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1000&h=1100&fit=crop"
                alt="Breakfast preparation at Harbor & Hearth bed and breakfast in Rockport, Maine"
                className="h-[360px] w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-xl shadow-soft md:translate-y-10">
              <img
                src="https://images.unsplash.com/photo-1517705008128-361805f42e86?w=1000&h=1100&fit=crop"
                alt="Craft details reflecting the restored captain’s house at Harbor & Hearth"
                className="h-[360px] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-muted/10 px-5 py-16 md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Local sourcing</p>
            <h2 className="mt-4 font-heading text-[30px] leading-tight text-primary md:text-[40px]">Nearby makers, growers, and guides.</h2>
            <div className="mt-6 space-y-4 text-text/78">
              <p>Breakfast starts with local bread, fruit, preserves, and coffee whenever the season allows.</p>
              <p>
                The pantry draws from neighboring farms and Maine producers, while guest recommendations favor the kinds of small places you’d want a friend to tell you about.
              </p>
              <p>
                For guests looking to explore, we point to harbor walks, sailing outings, museums, bookshops, and a few very good places to eat.
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/rooms/"
                className="inline-flex min-h-11 items-center justify-center rounded-pill bg-accent px-6 py-3 font-semibold text-background transition-all duration-300 hover:-translate-y-0.5 hover:shadow-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                Explore Rooms
              </Link>
              <Link
                href="/contact/"
                className="inline-flex min-h-11 items-center justify-center rounded-pill border border-primary px-6 py-3 font-semibold text-primary transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary hover:text-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                Get in Touch
              </Link>
            </div>
          </div>
          <div>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="overflow-hidden rounded-xl shadow-soft md:col-span-2">
                <img
                  src="https://images.unsplash.com/photo-1466721591366-2d5fba72006d?w=1000&h=800&fit=crop"
                  alt="Locally baked pastries served at Harbor & Hearth in Rockport, Maine"
                  className="h-60 w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-xl shadow-soft md:col-span-2">
                <img
                  src="https://images.unsplash.com/photo-1455274111113-575d080ce8cd?w=1000&h=800&fit=crop"
                  alt="Fresh local produce sourced for Harbor & Hearth breakfasts in Rockport"
                  className="h-60 w-full object-cover"
                />
              </div>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {partnerCards.map((item) => (
                <article key={item.name} className="rounded-xl bg-background p-5 shadow-soft">
                  <h3 className="font-heading text-[26px] text-primary">{item.name}</h3>
                  <p className="mt-2 text-text/76">{item.note}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
