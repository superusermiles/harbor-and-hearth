import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Harbor & Hearth | Portland Maine Live-Fire Restaurant',
  description:
    'Learn about Harbor & Hearth, the Portland, Maine live-fire restaurant and oyster bar shaped by Casco Bay oysters, coastal sourcing, and refined Old Port dining.',
  keywords: [
    'about Harbor and Hearth',
    'Portland Maine live-fire restaurant',
    'Old Port seafood restaurant',
    'oyster bar Portland Maine',
    'Portland Maine restaurant story',
  ],
  openGraph: {
    title: 'About Harbor & Hearth | Portland Maine Live-Fire Restaurant',
    description:
      'Learn the story behind Harbor & Hearth, a Portland, Maine live-fire restaurant and oyster bar in the Old Port.',
    url: 'https://harbor-and-hearth.vercel.app/about/',
  },
  twitter: {
    title: 'About Harbor & Hearth | Portland Maine Live-Fire Restaurant',
    description:
      'Learn the story behind Harbor & Hearth, a Portland, Maine live-fire restaurant and oyster bar in the Old Port.',
  },
  alternates: { canonical: '/about/' },
};

const founders = [
  {
    name: 'Elias Mercer',
    role: 'Co-founder & Chef',
    bio: 'Elias brings a welder’s discipline to the hearth — clean heat, strong technique, and a refusal to overwork good ingredients. His cooking favors smoke, texture, and clarity.',
    image: 'https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=900&h=1100&fit=crop',
    alt: 'Chef portrait at Harbor & Hearth live-fire restaurant in Portland, Maine',
  },
  {
    name: 'Nora Vale',
    role: 'Co-founder & Oyster Director',
    bio: 'Nora has spent more than a decade around Maine shellfish. She curates the raw bar, shapes producer relationships, and keeps the restaurant anchored to the water that defines it.',
    image: 'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?w=900&h=1100&fit=crop',
    alt: 'Oyster sourcing detail for Harbor & Hearth restaurant in Portland, Maine',
  },
];

const gallery = [
  {
    src: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=900&h=700&fit=crop',
    alt: 'Dining room interior at Harbor & Hearth live-fire restaurant in Portland, Maine',
  },
  {
    src: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=900&h=700&fit=crop',
    alt: 'Wine service at Harbor & Hearth restaurant in Portland, Maine',
  },
  {
    src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&h=700&fit=crop',
    alt: 'Plated seafood dish at Harbor & Hearth oyster bar and restaurant in Portland, Maine',
  },
  {
    src: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=900&h=700&fit=crop',
    alt: 'Table setting details at Harbor & Hearth in Portland Maine Old Port',
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-primary px-5 pt-32 pb-18 text-background md:px-8 md:pt-36 lg:px-10">
        <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&h=900&fit=crop" alt="Harbor & Hearth restaurant table setting in Portland, Maine" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-primary/72" />
        <div className="relative mx-auto max-w-4xl text-center">
          <p className="text-[13px] font-semibold uppercase tracking-[0.22em] text-secondary">ABOUT HARBOR &amp; HEARTH</p>
          <h1 className="mt-6 font-heading text-[44px] leading-none md:text-[64px]">About Harbor &amp; Hearth, a Portland Maine live-fire restaurant</h1>
          <p className="mx-auto mt-6 max-w-3xl text-background/84">Harbor &amp; Hearth draws its point of view from two Maine lives: one spent around sparks and steel, the other in cold working water. The restaurant brings those worlds together in a dining room built on focus, hospitality, and a strong sense of place.</p>
        </div>
      </section>

      <section className="bg-background px-5 py-16 md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Founding story</p>
            <h2 className="mt-4 font-heading text-[32px] leading-tight text-primary md:text-[40px]">The founding story</h2>
            <div className="mt-6 space-y-4 text-text/78">
              <p>Before service and plateware, there was the shipyard. Our chef-founder learned heat first through welding — how flame changes material, how patience alters outcome, how precision matters more than spectacle.</p>
              <p>On the water, our co-founder spent years raising oysters in Casco Bay, learning the daily language of salinity, weather, and season. That same sensitivity now shapes the raw bar and the way the menu moves through the year.</p>
              <p>Harbor &amp; Hearth sits where those disciplines meet: fire and tide, craft and welcome, coastal grit and quiet refinement.</p>
            </div>
          </div>
          <div className="overflow-hidden rounded-xl shadow-medium">
            <img src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=1100&h=1300&fit=crop" alt="Kitchen preparation at Harbor & Hearth live-fire restaurant in Portland, Maine" className="h-full min-h-[460px] w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-muted/45 px-5 py-16 md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Founders</p>
            <h2 className="mt-4 font-heading text-[32px] leading-tight text-primary md:text-[40px]">Two points of view, one restrained table</h2>
          </div>
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {founders.map((founder) => (
              <article key={founder.name} className="overflow-hidden rounded-xl bg-background shadow-soft">
                <img src={founder.image} alt={founder.alt} className="h-[420px] w-full object-cover" />
                <div className="p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">{founder.role}</p>
                  <h3 className="mt-3 font-heading text-[28px] text-primary">{founder.name}</h3>
                  <p className="mt-4 text-text/78">{founder.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background px-5 py-16 md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Sourcing</p>
            <h2 className="mt-4 font-heading text-[32px] leading-tight text-primary md:text-[40px]">Sourced close. Treated simply.</h2>
            <div className="mt-6 space-y-4 text-text/78">
              <p>The menu is built around Maine seafood, regional farms, and a small circle of producers we trust for consistency and care.</p>
              <p>Expect oysters from Casco Bay, cold-water fish when the catch is right, grains and dairy from New England makers, and produce chosen for flavor over abundance.</p>
              <p>We do less to ingredients on purpose. Fire, acid, salt, smoke, and time do enough.</p>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="overflow-hidden rounded-xl shadow-soft">
              <img src="https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=1000&h=800&fit=crop" alt="Fresh shellfish for Harbor & Hearth oyster bar in Portland, Maine" className="h-72 w-full object-cover" />
            </div>
            <div className="overflow-hidden rounded-xl shadow-soft md:translate-y-10">
              <img src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1000&h=800&fit=crop" alt="Seasonal produce used at Harbor & Hearth restaurant in Portland, Maine" className="h-72 w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-primary px-5 py-20 text-background md:px-8 md:py-28 lg:px-10">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-background/18 text-secondary">
            <svg width="42" height="42" viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="24" cy="24" r="16" opacity="0.7" />
                <path d="M18 29C18 22.5 23 19 24 13C27 16 30 20 30 24C30 29 26.5 33 22 33C18.8 33 16 30.6 16 27.4C16 25.3 17 23.7 18.6 22.2" />
                <path d="M13 26.5C16 25 18.6 24.5 21.4 25C24.2 25.5 26.7 27.1 30 27C32.2 26.9 34 26.2 35 25.4" />
              </g>
            </svg>
          </div>
          <blockquote className="mt-8 font-heading text-[32px] leading-tight md:text-[48px]">“We want the room to feel like the coast at dusk — calm, precise, and carrying just enough edge.”</blockquote>
          <p className="mt-5 text-sm font-semibold uppercase tracking-[0.22em] text-secondary">Harbor &amp; Hearth founding note</p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/menu/" className="inline-flex min-h-11 items-center justify-center rounded-pill bg-accent px-6 py-3 font-semibold text-text transition-all duration-300 hover:-translate-y-0.5 hover:shadow-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary">Explore the Menu</Link>
            <Link href="/contact/" className="inline-flex min-h-11 items-center justify-center rounded-pill border border-background/30 px-6 py-3 font-semibold text-background transition-all duration-300 hover:-translate-y-0.5 hover:bg-background/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary">Get in Touch</Link>
          </div>
        </div>
      </section>

      <section className="bg-background px-5 py-16 md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Gallery</p>
            <h2 className="mt-4 font-heading text-[32px] leading-tight text-primary md:text-[40px]">Details that hold the room together</h2>
          </div>
          <div className="mt-10 -mx-5 overflow-x-auto px-5 pb-2">
            <div className="grid auto-cols-[76%] grid-flow-col gap-4 snap-x snap-mandatory md:grid-cols-4 md:auto-cols-auto md:gap-6">
              {gallery.map((image, index) => (
                <div key={image.src} className="snap-start overflow-hidden rounded-xl shadow-soft">
                  <img src={image.src} alt={image.alt} className={`w-full object-cover ${index % 2 === 0 ? 'h-80' : 'h-72 md:translate-y-8'}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
