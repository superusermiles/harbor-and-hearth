import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Harbor & Hearth | Book a Stay in Rockport, Maine',
  description:
    'Contact Harbor & Hearth to book a stay in Rockport, Maine and get details on rooms, check-in, directions, parking, and retreat inquiries.',
  keywords: [
    'contact Harbor and Hearth',
    'book a stay Rockport Maine',
    'Rockport Maine lodging contact',
    'bed and breakfast Rockport Maine contact',
  ],
  alternates: { canonical: '/contact/' },
  openGraph: {
    title: 'Contact Harbor & Hearth | Book a Stay in Rockport, Maine',
    description:
      'Reach Harbor & Hearth for booking inquiries, directions, parking details, and practical stay information in Rockport, Maine.',
    url: 'https://harbor-and-hearth.vercel.app/contact/',
  },
  twitter: {
    title: 'Contact Harbor & Hearth | Book a Stay in Rockport, Maine',
    description:
      'Booking inquiries and stay details for Harbor & Hearth in Rockport, Maine.',
  },
};

const contactCards = [
  { title: 'Address', body: '12 Harbor Lane, Rockport, ME 04856' },
  { title: 'Phone', body: '(207) 555-0188', href: 'tel:+12075550188' },
  { title: 'Email', body: 'hello@harborandhearth.com', href: 'mailto:hello@harborandhearth.com' },
  { title: 'Check-in', body: '3:00 PM–7:00 PM · Check-out by 11:00 AM' },
];

const travelNotes = [
  'Parking is available on-site for all guests.',
  'The inn is about a 20-minute drive from Knox County Regional Airport.',
  'Portland is reachable in roughly two hours by car for weekend arrivals.',
  'Please let us know in advance about mobility needs so we can guide you to the most suitable room.',
];

export default function ContactPage() {
  return (
    <>
      <section className="bg-background px-5 pt-32 pb-16 md:px-8 md:pb-20 lg:px-10">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_340px] lg:items-center">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.22em] text-secondary">CONTACT</p>
            <h1 className="mt-6 font-heading text-[40px] leading-none text-primary md:text-[56px]">Contact Harbor &amp; Hearth in Rockport, Maine.</h1>
            <p className="mt-6 max-w-2xl text-text/78">
              If you have dates in mind, questions about rooms, or want to ask about a retreat stay, send us a note. We’ll get back to you with clear answers and next steps.
            </p>
          </div>
          <div className="hidden overflow-hidden rounded-xl shadow-medium lg:block">
            <img
              src="https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=1000&h=700&fit=crop"
              alt="Harbor & Hearth inn exterior in Rockport, Maine with coastal garden planting"
              className="h-[260px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-muted/10 px-5 py-16 md:px-8 md:py-20 lg:px-10">
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {contactCards.map((card) => (
            <article key={card.title} className="rounded-xl bg-background p-6 shadow-soft">
              <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">{card.title}</h2>
              {card.href ? (
                <a href={card.href} className="mt-4 block text-text/78 transition-colors duration-300 hover:text-primary">
                  {card.body}
                </a>
              ) : (
                <p className="mt-4 text-text/78">{card.body}</p>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="bg-background px-5 py-16 md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto max-w-6xl rounded-xl bg-muted/10 p-8 shadow-soft md:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Map note</p>
          <h2 className="mt-4 font-heading text-[30px] leading-tight text-primary md:text-[40px]">Find us just above Rockport Harbor.</h2>
          <p className="mt-4 max-w-2xl text-text/78">
            A short walk from the harbor, galleries, and village center, with on-site parking for all guests.
          </p>
          <div className="mt-8 rounded-[24px] border border-secondary/40 bg-background p-8 shadow-soft">
            <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Rockport, Maine</p>
                <p className="mt-4 max-w-lg text-text/78">
                  Harbor &amp; Hearth sits just above the harbor with easy arrival by car and a calm walk down to the water once you’ve settled in.
                </p>
              </div>
              <div className="rounded-full border border-secondary/40 px-5 py-3 text-sm font-semibold text-primary">
                Guest parking on-site
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-muted/10 px-5 py-16 md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto max-w-6xl rounded-xl bg-background p-8 shadow-medium md:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Inquiry form</p>
          <h2 id="inquiry-form" className="mt-4 font-heading text-[30px] leading-tight text-primary md:text-[40px]">Send an inquiry</h2>
          <form action="https://formsubmit.co/hello@harborandhearth.com" method="POST" className="mt-8 grid gap-5 md:grid-cols-2">
            <input type="hidden" name="_subject" value="Harbor & Hearth website inquiry" />
            <input type="hidden" name="_captcha" value="false" />
            <label className="flex flex-col gap-2 text-sm font-medium text-text">
              Name
              <input name="name" required className="min-h-11 rounded-md border border-secondary/30 bg-background px-4 py-3 outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/40" />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium text-text">
              Email
              <input type="email" name="email" required className="min-h-11 rounded-md border border-secondary/30 bg-background px-4 py-3 outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/40" />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium text-text">
              Phone
              <input type="tel" name="phone" className="min-h-11 rounded-md border border-secondary/30 bg-background px-4 py-3 outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/40" />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium text-text">
              Preferred dates
              <input name="preferred-dates" className="min-h-11 rounded-md border border-secondary/30 bg-background px-4 py-3 outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/40" />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium text-text">
              Room or retreat interest
              <input name="room-interest" className="min-h-11 rounded-md border border-secondary/30 bg-background px-4 py-3 outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/40" />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium text-text">
              Guest count
              <input name="guest-count" className="min-h-11 rounded-md border border-secondary/30 bg-background px-4 py-3 outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/40" />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium text-text md:col-span-2">
              Message
              <textarea name="message" rows={6} className="rounded-md border border-secondary/30 bg-background px-4 py-3 outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/40" />
            </label>
            <div className="flex flex-col gap-4 md:col-span-2 sm:flex-row">
              <button type="submit" className="inline-flex min-h-11 items-center justify-center rounded-pill bg-accent px-6 py-3 font-semibold text-background transition-all duration-300 hover:-translate-y-0.5 hover:shadow-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">Send Inquiry</button>
              <a href="tel:+12075550188" className="inline-flex min-h-11 items-center justify-center rounded-pill border border-primary px-6 py-3 font-semibold text-primary transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary hover:text-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">Call Now</a>
            </div>
          </form>
        </div>
      </section>

      <section className="bg-background px-5 py-16 md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Helpful travel notes</p>
          <h2 className="mt-4 font-heading text-[30px] leading-tight text-primary md:text-[40px]">Helpful travel notes</h2>
          <div className="mt-8 space-y-5">
            {travelNotes.map((note) => (
              <article key={note} className="border-b border-secondary/30 pb-5">
                <p className="text-text/78">{note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
