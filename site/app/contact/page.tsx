import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Harbor & Hearth | Book Dinner in Portland Maine',
  description:
    'Contact Harbor & Hearth to book dinner in Portland, Maine, ask about private dining, check restaurant hours, and plan your visit to the Old Port.',
  keywords: [
    'contact Harbor and Hearth',
    'book dinner Portland Maine',
    'restaurant hours Portland Maine',
    'private dining inquiry Portland Maine',
    'Old Port restaurant contact',
  ],
  openGraph: {
    title: 'Contact Harbor & Hearth | Book Dinner in Portland Maine',
    description:
      'Contact Harbor & Hearth in Portland, Maine for reservations, private dining inquiries, hours, and visit details in the Old Port.',
    url: 'https://harbor-and-hearth.vercel.app/contact/',
  },
  twitter: {
    title: 'Contact Harbor & Hearth | Book Dinner in Portland Maine',
    description:
      'Contact Harbor & Hearth in Portland, Maine for reservations, private dining inquiries, hours, and visit details in the Old Port.',
  },
  alternates: { canonical: '/contact/' },
};

const contactCards = [
  {
    title: 'Address',
    body: ['18 Wharf Lantern Lane', 'Portland, ME 04101'],
  },
  {
    title: 'Phone',
    body: ['(207) 555-0148'],
    href: 'tel:+12075550148',
  },
  {
    title: 'Email',
    body: ['hello@harborandhearth.com'],
    href: 'mailto:hello@harborandhearth.com',
  },
  {
    title: 'Hours',
    body: ['Tuesday–Thursday 5–9 PM', 'Friday–Saturday 5–10 PM', 'Sunday 4:30–8:30 PM', 'Closed Monday'],
  },
];

const faqs = [
  {
    question: 'Do you accept walk-ins?',
    answer:
      'Yes, when space allows. Bar and counter availability shifts nightly, so reservations are recommended for weekends.',
  },
  {
    question: 'Where should we park?',
    answer: 'There is metered street parking nearby plus several public garages in the Old Port.',
  },
  {
    question: 'Can you accommodate dietary needs?',
    answer: 'We can usually accommodate common dietary preferences with notice. Let us know when booking.',
  },
  {
    question: 'Is private dining available for smaller groups?',
    answer:
      'Yes. We host intimate gatherings and can suggest the best format based on your group size and date.',
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="bg-background px-5 pt-32 pb-16 md:px-8 md:pb-20 lg:px-10">
        <div className="mx-auto max-w-4xl">
          <p className="text-[13px] font-semibold uppercase tracking-[0.22em] text-secondary">CONTACT</p>
          <h1 className="mt-6 font-heading text-[44px] leading-none text-primary md:text-[64px]">Contact Harbor &amp; Hearth in Portland, Maine</h1>
          <p className="mt-6 max-w-2xl text-text/78">We keep things simple: clear hours, a warm welcome, and direct answers if you need them.</p>
          <div className="mt-8 h-px w-24 bg-secondary" />
        </div>
      </section>

      <section className="bg-muted/35 px-5 py-16 md:px-8 md:py-20 lg:px-10">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 xl:grid-cols-4">
          {contactCards.map((card) => (
            <article key={card.title} className="rounded-xl bg-background p-6 shadow-soft">
              <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">{card.title}</h2>
              <div className="mt-4 space-y-2 text-text/78">
                {card.body.map((line) => (
                  <p key={line}>
                    {card.href ? (
                      <a href={card.href} className="transition-colors duration-300 hover:text-primary">{line}</a>
                    ) : (
                      line
                    )}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-background px-5 py-16 md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-stretch">
          <div className="relative overflow-hidden rounded-xl bg-primary p-6 shadow-medium">
            <div className="absolute inset-6 rounded-lg border border-background/18 [background-image:linear-gradient(rgba(246,241,232,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(246,241,232,0.1)_1px,transparent_1px)] [background-size:42px_42px]" />
            <div className="relative flex h-full min-h-[420px] flex-col justify-between rounded-lg border border-background/15 bg-primary/80 p-6 text-background">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">In Portland’s Old Port</p>
                <h2 className="mt-4 font-heading text-[32px] leading-tight md:text-[40px]">Find Harbor &amp; Hearth in Portland’s Old Port</h2>
                <p className="mt-4 max-w-md text-background/80">A short walk from the waterfront, tucked just off the busier cobblestone stretch.</p>
                <p className="mt-4 max-w-md text-background/74">Street parking and nearby garages available. Rideshare drop-off recommended on busy weekend evenings.</p>
              </div>
              <div className="ml-auto mt-8 w-full max-w-sm overflow-hidden rounded-lg border border-background/15 shadow-hard">
                <img src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1000&h=700&fit=crop" alt="Old Port Portland Maine street near Harbor & Hearth restaurant" className="h-56 w-full object-cover" />
              </div>
            </div>
          </div>
          <div id="inquiry-form" className="rounded-xl bg-muted p-8 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Reservation &amp; Inquiry Form</p>
            <h2 className="mt-4 font-heading text-[32px] leading-tight text-primary md:text-[40px]">Reservation and inquiry form</h2>
            <form action="https://formsubmit.co/hello@harborandhearth.com" method="POST" className="mt-8 grid gap-5 md:grid-cols-2">
              <input type="hidden" name="_subject" value="Harbor & Hearth website inquiry" />
              <input type="hidden" name="_captcha" value="false" />
              <label className="flex flex-col gap-2 text-sm font-medium text-text">
                Name
                <input name="name" required className="min-h-11 rounded-md border border-transparent bg-background px-4 py-3 outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/40" />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium text-text">
                Email
                <input type="email" name="email" required className="min-h-11 rounded-md border border-transparent bg-background px-4 py-3 outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/40" />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium text-text">
                Phone
                <input type="tel" name="phone" className="min-h-11 rounded-md border border-transparent bg-background px-4 py-3 outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/40" />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium text-text">
                Desired date
                <input type="date" name="desired-date" className="min-h-11 rounded-md border border-transparent bg-background px-4 py-3 outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/40" />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium text-text">
                Party size
                <input name="party-size" className="min-h-11 rounded-md border border-transparent bg-background px-4 py-3 outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/40" />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium text-text">
                Inquiry type
                <select name="inquiry-type" className="min-h-11 rounded-md border border-transparent bg-background px-4 py-3 outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/40">
                  <option>Reservation question</option>
                  <option>Private dining</option>
                  <option>General inquiry</option>
                  <option>Press / partnership</option>
                </select>
              </label>
              <label className="md:col-span-2 flex flex-col gap-2 text-sm font-medium text-text">
                Message
                <textarea name="message" rows={6} className="rounded-md border border-transparent bg-background px-4 py-3 outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/40" />
              </label>
              <div className="md:col-span-2">
                <button type="submit" className="inline-flex min-h-11 items-center justify-center rounded-pill bg-accent px-6 py-3 font-semibold text-text transition-all duration-300 hover:-translate-y-0.5 hover:shadow-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary">Send Inquiry</button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <section className="bg-background px-5 py-16 md:px-8 md:py-24 lg:px-10">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">FAQ</p>
          <h2 className="mt-4 font-heading text-[32px] leading-tight text-primary md:text-[40px]">A few practical notes before you visit</h2>
          <div className="mt-10 space-y-6">
            {faqs.map((item) => (
              <article key={item.question} className="border-b border-secondary/25 pb-6">
                <h3 className="font-heading text-[28px] text-primary">{item.question}</h3>
                <p className="mt-3 text-text/78">{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
