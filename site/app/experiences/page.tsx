import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Things to Do in Rockport, Maine | Harbor & Hearth',
  description:
    'Explore things to do in Rockport, Maine with Harbor & Hearth, from harbor walks and local food to creative retreats and Midcoast day plans.',
  keywords: [
    'things to do in Rockport Maine',
    'Rockport Maine travel guide',
    'Midcoast Maine experiences',
    'Rockport Harbor activities',
    'creative retreat Maine coast',
  ],
  alternates: { canonical: '/experiences/' },
  openGraph: {
    title: 'Things to Do in Rockport, Maine | Harbor & Hearth',
    description:
      'Find slow coastal experiences near Harbor & Hearth in Rockport, Maine, including harbor walks, local dining, and retreat inspiration.',
    url: 'https://harbor-and-hearth.vercel.app/experiences/',
  },
  twitter: {
    title: 'Things to Do in Rockport, Maine | Harbor & Hearth',
    description:
      'Harbor walks, local food, and quiet Midcoast Maine recommendations from Harbor & Hearth.',
  },
};

const features = [
  {
    title: 'Harbor walks',
    body: 'Start with the water. Walk the harbor early, watch the boats lift in the light, and follow the shoreline paths before breakfast or just after.',
    image: 'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?w=1200&h=900&fit=crop',
    alt: 'Harbor walk near Rockport Harbor in Maine',
  },
  {
    title: 'Local food',
    body: 'We’ll point you toward oyster shacks, quiet dinner rooms, bakeries worth the stop, and seasonal places that get the mood of the coast right.',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&h=900&fit=crop',
    alt: 'Local dining experience near Harbor & Hearth in Rockport, Maine',
  },
  {
    title: 'Creative retreats',
    body: 'For writers, designers, and small teams, the house works beautifully as a low-key retreat setting — enough structure to gather, enough quiet to actually think.',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200&h=900&fit=crop',
    alt: 'Creative retreat workspace for a coastal Maine getaway at Harbor & Hearth',
  },
];

const itinerary = [
  ['Morning', 'Coffee, harbor walk, breakfast back at the house.'],
  ['Afternoon', 'Browse Rockport and Camden, stop for lunch, then take the scenic road or sail if the weather is right.'],
  ['Evening', 'Return for a slow hour on the porch before dinner and an early night.'],
];

const recommendations = [
  ['Rockport Marine Park', 'For a short walk, harbor views, and a good sense of the town.'],
  ['Camden Hills', 'Best for bigger views and an easy half-day outing.'],
  ['Long Grain', 'A dependable dinner recommendation nearby.'],
  ['Owls Head Transportation Museum', 'A smart stop for guests who like craft, history, and objects.'],
];

export default function ExperiencesPage() {
  return (
    <>
      <section className="bg-background px-5 pt-32 pb-16 md:px-8 md:pb-24 lg:px-10">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.22em] text-secondary">EXPERIENCES</p>
            <h1 className="mt-6 font-heading text-[40px] leading-none text-primary md:text-[56px]">Things to do in Rockport, Maine.</h1>
            <p className="mt-6 max-w-2xl text-text/78">
              Harbor &amp; Hearth is close to the harbor, but the real draw is how easily the days unfold from here: coffee, shoreline air, good food, a long walk, and room to think.
            </p>
          </div>
          <div className="overflow-hidden rounded-xl shadow-medium lg:translate-y-8">
            <img
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1400&h=900&fit=crop"
              alt="Rockport, Maine coastline near Harbor & Hearth"
              className="h-full min-h-[360px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {features.map((feature, index) => (
        <section key={feature.title} className={`${index % 2 === 0 ? 'bg-muted/10' : 'bg-background'} px-5 py-16 md:px-8 md:py-24 lg:px-10`}>
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-center">
            <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
              <img src={feature.image} alt={feature.alt} className="h-full min-h-[360px] w-full rounded-xl object-cover shadow-medium" />
            </div>
            <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Feature</p>
              <h2 className="mt-4 font-heading text-[30px] leading-tight text-primary md:text-[40px]">{feature.title}</h2>
              <p className="mt-5 text-text/78">{feature.body}</p>
            </div>
          </div>
        </section>
      ))}

      <section className="bg-secondary px-5 py-16 md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary/70">Suggested itinerary</p>
          <h2 className="mt-4 font-heading text-[30px] leading-tight text-primary md:text-[40px]">A day nearby, well spent.</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {itinerary.map(([label, body]) => (
              <article key={label} className="rounded-xl bg-background p-6 shadow-soft">
                <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">{label}</h3>
                <p className="mt-4 text-text/78">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background px-5 py-16 md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Recommendations</p>
            <h2 className="mt-4 font-heading text-[30px] leading-tight text-primary md:text-[40px]">Places we often send guests.</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {recommendations.map(([name, note]) => (
                <article key={name} className="rounded-xl bg-muted/10 p-5 shadow-soft">
                  <h3 className="font-heading text-[26px] text-primary">{name}</h3>
                  <p className="mt-2 text-text/76">{note}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-xl shadow-medium">
            <img
              src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1200&h=800&fit=crop"
              alt="Sailboat experience near Rockport Harbor in Midcoast Maine"
              className="h-full min-h-[420px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-primary px-5 py-20 text-background md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Plan ahead</p>
          <h2 className="mt-4 font-heading text-[30px] leading-tight md:text-[40px]">Want help shaping your stay?</h2>
          <p className="mt-4 text-background/82">
            Tell us what kind of trip you’re after and we’ll suggest a room, timing, and a few favorite places nearby.
          </p>
          <Link href="/contact/#inquiry-form" className="mt-8 inline-flex min-h-11 items-center justify-center rounded-pill bg-accent px-6 py-3 font-semibold text-background transition-all duration-300 hover:-translate-y-0.5 hover:shadow-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary">Plan Your Visit</Link>
        </div>
      </section>
    </>
  );
}
