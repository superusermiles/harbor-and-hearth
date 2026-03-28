import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Rooms in Rockport, Maine | Harbor & Hearth',
  description:
    'Browse rooms at Harbor & Hearth, a boutique bed and breakfast in Rockport, Maine with harbor-close accommodations, seasonal breakfast, and thoughtful comforts.',
  keywords: [
    'rooms in Rockport Maine',
    'Rockport Maine accommodations',
    'boutique bed and breakfast rooms Rockport Maine',
    'places to stay in Rockport Maine',
    'Harbor and Hearth rooms',
  ],
  alternates: { canonical: '/rooms/' },
  openGraph: {
    title: 'Rooms in Rockport, Maine | Harbor & Hearth',
    description:
      'Explore Harbor & Hearth guest rooms in Rockport, Maine for a quiet coastal stay near the harbor.',
    url: 'https://harbor-and-hearth.vercel.app/rooms/',
  },
  twitter: {
    title: 'Rooms in Rockport, Maine | Harbor & Hearth',
    description:
      'Harbor-close guest rooms with thoughtful interiors and seasonal breakfast in Rockport, Maine.',
  },
};

const roomImages = [
  'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1000&h=1200&fit=crop',
  'https://images.unsplash.com/photo-1505693416388-36c4d0d5ad32?w=1000&h=1200&fit=crop',
  'https://images.unsplash.com/photo-1505693416388-4f89a50f17b2?w=1000&h=1200&fit=crop',
  'https://images.unsplash.com/photo-1505693530931-2a5b6e37e4a4?w=1000&h=1200&fit=crop',
  'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1000&h=1200&fit=crop',
  'https://images.unsplash.com/photo-1505693416388-2f2b7bdbb2ff?w=1000&h=1200&fit=crop',
  'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1000&h=1200&fit=crop',
  'https://images.unsplash.com/photo-1505693416388-36c4d0d5ad32?w=1000&h=1200&fit=crop',
  'https://images.unsplash.com/photo-1505693530931-2a5b6e37e4a4?w=1000&h=1200&fit=crop',
];

const roomAlts = [
  'Captain’s Room at Harbor & Hearth bed and breakfast in Rockport, Maine',
  'Top Floor Queen guest room for a boutique stay in Rockport, Maine',
  'Coastal guest room with reading chair at Harbor & Hearth in Rockport',
  'Boutique bed and breakfast room with layered blankets in Rockport, Maine',
  'Ensuite bath at Harbor & Hearth accommodations in Rockport, Maine',
  'Guest room with desk for a Midcoast Maine stay at Harbor & Hearth',
  'Editor’s Room at Harbor & Hearth boutique inn in Rockport, Maine',
  'Mast Room with soft natural light at Harbor & Hearth in Rockport',
  'South Light Room for a quiet coastal getaway in Rockport, Maine',
];

const rooms = [
  ['Captain’s Room', 'Queen bed', 'Sleeps 2', 'Harbor-facing morning light, painted floors, and a reading chair by the front window.'],
  ['Harbor Suite', 'King bed', 'Sleeps 2', 'A spacious room with a sitting area, soft neutrals, and the house’s most open view.'],
  ['Top Floor Queen', 'Queen bed', 'Sleeps 2', 'Tucked under the eaves with a writing desk and a quiet, tucked-away feel.'],
  ['Garden Room', 'Queen bed', 'Sleeps 2', 'Soft green-gray tones, garden outlook, and an easy, restful layout.'],
  ['Map Room', 'Queen bed', 'Sleeps 2', 'Vintage nautical prints, warm lamplight, and a comfortable space for longer stays.'],
  ['Harbor Twin', 'Two twin beds', 'Sleeps 2', 'Ideal for friends or retreat guests, with simple lines and crisp bedding.'],
  ['Editor’s Room', 'Full bed', 'Sleeps 1–2', 'Compact, quiet, and bookish, with built-in shelves and a small desk.'],
  ['Mast Room', 'Queen bed', 'Sleeps 2', 'Clean-lined and bright, with a restrained coastal palette and extra floor space.'],
  ['South Light Room', 'Queen bed', 'Sleeps 2', 'A warm afternoon room with layered textiles and a particularly good chair.'],
].map(([name, bed, occupancy, summary], index) => ({
  name,
  bed,
  occupancy,
  summary,
  image: roomImages[index],
  alt: roomAlts[index],
}));

const amenities = [
  'Ensuite bath with walk-in shower',
  'Wi‑Fi and good workspace in select rooms',
  'House breakfast included each morning',
  'Heating and cooling for all-season stays',
  'Pantry corner with tea, sparkling water, and evening cookies',
  'Easy walk to harbor, cafés, and galleries',
];

const faqItems = [
  {
    question: 'What time is check-in?',
    answer: 'Check-in runs from 3:00 PM to 7:00 PM. Later arrivals can be arranged with advance notice.',
  },
  {
    question: 'Do you allow pets?',
    answer: 'At this time, Harbor & Hearth is not a pet-friendly property.',
  },
  {
    question: 'Is breakfast included?',
    answer: 'Yes. A seasonal breakfast is included with every stay and served each morning in the dining room.',
  },
  {
    question: 'Do you take full-house bookings?',
    answer: 'Yes. Small creative retreats and whole-house bookings are available on request.',
  },
  {
    question: 'Is parking available?',
    answer: 'Yes. Complimentary on-site parking is available for all guests.',
  },
];

export default function RoomsPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-primary px-5 pt-32 pb-16 text-background md:px-8 md:pb-20 lg:px-10">
        <img
          src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1600&h=900&fit=crop"
          alt="Boutique guest room at Harbor & Hearth in Rockport, Maine"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/72" />
        <div className="relative mx-auto max-w-4xl text-center">
          <p className="text-[13px] font-semibold uppercase tracking-[0.22em] text-secondary">ROOMS</p>
          <h1 className="mt-6 font-heading text-[40px] leading-none md:text-[56px]">Boutique rooms in Rockport, Maine.</h1>
          <p className="mx-auto mt-6 max-w-3xl text-background/84">
            Every room at Harbor &amp; Hearth is a little different in layout and light, but all are designed for the same kind of stay: calm, practical, and deeply comfortable.
          </p>
        </div>
      </section>

      <section className="bg-background px-5 py-16 md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3 md:gap-8">
            {rooms.map((room) => (
              <article key={room.name} className="overflow-hidden rounded-xl bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-medium">
                <div className="overflow-hidden">
                  <img src={room.image} alt={room.alt} data-card-image="true" className="h-80 w-full object-cover" />
                </div>
                <div className="p-6">
                  <h2 className="font-heading text-[28px] text-primary">{room.name}</h2>
                  <p className="mt-3 text-sm font-semibold uppercase tracking-[0.14em] text-muted">
                    {room.bed} · {room.occupancy}
                  </p>
                  <p className="mt-4 text-text/78">{room.summary}</p>
                  <Link href="/contact/#inquiry-form" className="mt-6 inline-flex min-h-11 items-center rounded-pill border border-primary px-5 py-3 text-sm font-semibold text-primary transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary hover:text-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary">
                    Book an Inquiry
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="house-amenities" className="bg-muted/10 px-5 py-16 md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">House amenities</p>
            <h2 className="mt-4 font-heading text-[30px] leading-tight text-primary md:text-[40px]">Everything you need. Nothing too much.</h2>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {amenities.map((item) => (
                <div key={item} className="rounded-lg border border-secondary/40 bg-background px-4 py-3 text-sm font-medium text-text shadow-soft">
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-xl shadow-medium">
            <img
              src="https://images.unsplash.com/photo-1505693416388-4f89a50f17b2?w=1200&h=900&fit=crop"
              alt="Reading corner inside a Harbor & Hearth guest room in Rockport, Maine"
              className="h-full min-h-[420px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-background px-5 py-16 md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Stay details</p>
          <h2 className="mt-4 font-heading text-[30px] leading-tight text-primary md:text-[40px]">Practical stay details</h2>
          <div className="mt-10 space-y-6">
            {faqItems.map((item) => (
              <article key={item.question} className="border-b border-secondary/30 pb-6">
                <h3 className="font-heading text-[28px] text-primary">{item.question}</h3>
                <p className="mt-3 text-text/78">{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary px-5 py-20 text-background md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Inquiry</p>
          <h2 className="mt-4 font-heading text-[30px] leading-tight md:text-[40px]">Looking for dates or a full-house retreat?</h2>
          <p className="mt-4 text-background/82">
            Send an inquiry and we’ll guide you toward the room — or house setup — that fits your stay best.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/contact/#inquiry-form" className="inline-flex min-h-11 items-center justify-center rounded-pill bg-accent px-6 py-3 font-semibold text-background transition-all duration-300 hover:-translate-y-0.5 hover:shadow-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary">Inquire About Availability</Link>
            <a href="#house-amenities" className="inline-flex min-h-11 items-center justify-center rounded-pill border border-background/30 px-6 py-3 font-semibold text-background transition-all duration-300 hover:-translate-y-0.5 hover:bg-background/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary">View House Amenities</a>
          </div>
        </div>
      </section>
    </>
  );
}
