import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Seafood Restaurant Menu in Portland Maine | Harbor & Hearth',
  description:
    'Explore the Harbor & Hearth seafood restaurant menu in Portland, Maine, with oysters, raw bar selections, hearth-cooked seafood, desserts, and cocktails in the Old Port.',
  keywords: [
    'seafood restaurant menu Portland Maine',
    'oyster bar menu Portland Maine',
    'Old Port restaurant menu',
    'live-fire seafood Portland Maine',
    'Harbor and Hearth menu',
  ],
  openGraph: {
    title: 'Seafood Restaurant Menu in Portland Maine | Harbor & Hearth',
    description:
      'Explore the Harbor & Hearth menu in Portland, Maine with oysters, seafood, desserts, and cocktails in the Old Port.',
    url: 'https://harbor-and-hearth.vercel.app/menu/',
  },
  twitter: {
    title: 'Seafood Restaurant Menu in Portland Maine | Harbor & Hearth',
    description:
      'Explore the Harbor & Hearth menu in Portland, Maine with oysters, seafood, desserts, and cocktails in the Old Port.',
  },
  alternates: { canonical: '/menu/' },
};

type MenuItem = [string, string, string];

type FoodSection = {
  title: string;
  note: string;
  image?: {
    src: string;
    alt: string;
  };
  items: MenuItem[];
};

type DrinkSection = {
  title: string;
  note: string;
  image?: {
    src: string;
    alt: string;
  };
  drinks: {
    cocktails: string[];
    wine: string;
    beer: string;
  };
};

const menuSections: Array<FoodSection | DrinkSection> = [
  {
    title: 'Raw Bar',
    note: 'Cold, bright, and close to the tide.',
    image: {
      src: 'https://images.unsplash.com/photo-1579631542720-3a87824fff86?w=1000&h=800&fit=crop',
      alt: 'Oysters on ice from the Harbor & Hearth raw bar in Portland, Maine',
    },
    items: [
      ['Casco Bay oysters', 'Mignonette, lemon, horseradish', '24 / half dozen'],
      ['Island Creek oysters', 'Green peppercorn mignonette', '27 / half dozen'],
      ['Chilled shrimp', 'Smoked cocktail sauce, lemon', '21'],
      ['Tuna crudo', 'Sea beans, citrus oil, radish', '19'],
    ],
  },
  {
    title: 'Small Plates',
    note: 'Built to share, though we understand if you don’t.',
    items: [
      ['Smoked haddock fritters', 'Pickled shallot aioli', '15'],
      ['Ember carrots', 'Labneh, dukkah, brassica ash', '16'],
      ['Coal-roasted cabbage', 'Rye crumbs, cultured cream, preserved lemon', '18'],
      ['Grilled littlenecks', 'White wine, garlic, fennel pollen', '20'],
    ],
  },
  {
    title: 'Hearth',
    note: 'The center of the room. The deepest part of the menu.',
    image: {
      src: 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=1000&h=800&fit=crop',
      alt: 'Hearth-cooked seafood served at Harbor & Hearth restaurant in Portland, Maine',
    },
    items: [
      ['Charred halibut', 'Brown butter, grilled fennel, sea herbs', '38'],
      ['Half roasted chicken', 'Black garlic jus, scorched brassicas', '32'],
      ['Fire-seared pork collar', 'Apple mostarda, chicories', '34'],
      ['Wood-grilled maitake', 'Lentils, onion broth, smoked butter', '29'],
    ],
  },
  {
    title: 'Desserts',
    note: 'Quiet endings with enough contrast to matter.',
    items: [
      ['Buckwheat tart', 'Burnt honey custard, sea salt caramel', '14'],
      ['Chocolate mousse', 'Toasted oat crumble, espresso cream', '13'],
      ['Poached pear', 'Bay leaf syrup, mascarpone, walnut', '12'],
    ],
  },
  {
    title: 'Cocktails, Wine & Beer',
    note: 'Clean, coastal, and built for the table.',
    image: {
      src: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?w=1000&h=800&fit=crop',
      alt: 'Cocktail served at Harbor & Hearth oyster bar in Portland, Maine',
    },
    drinks: {
      cocktails: [
        'Wharf Martini — Gin, dry vermouth, kelp brine — 17',
        'Brass Rail — Rye, amaro, burnt orange — 18',
        'Cold Current — Aquavit, grapefruit, dill, tonic — 16',
      ],
      wine: 'Focused list of mineral whites, savory rosés, and restrained reds available by the glass and bottle.',
      beer: 'Rotating Maine lagers, saisons, and stout pours.',
    },
  },
];

function isFoodSection(section: FoodSection | DrinkSection): section is FoodSection {
  return 'items' in section;
}

export default function MenuPage() {
  return (
    <>
      <section className="bg-background px-5 pt-32 pb-16 md:px-8 md:pb-24 lg:px-10">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.22em] text-secondary">SEASONAL MENU</p>
            <h1 className="mt-6 font-heading text-[44px] leading-none text-primary md:text-[64px]">Seafood restaurant menu in Portland, Maine</h1>
            <p className="mt-6 max-w-2xl text-text/78">Our offerings shift with catch, weather, and what’s coming off the hearth strongest that night. Sample items below reflect the shape of service, not a fixed daily list.</p>
          </div>
          <div className="overflow-hidden rounded-xl shadow-medium lg:translate-y-10">
            <img src="https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=1000&h=800&fit=crop" alt="Seafood menu plating at Harbor & Hearth restaurant in Portland, Maine" className="h-full min-h-[360px] w-full object-cover" />
          </div>
        </div>

        <div className="mt-14 -mx-5 overflow-x-auto px-5 pb-2 md:hidden">
          <div className="grid auto-cols-[82%] grid-flow-col gap-4 snap-x snap-mandatory">
            {menuSections.slice(0, 3).map((section) => (
              <article key={section.title} className="snap-start rounded-xl bg-muted p-5 shadow-soft">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">{section.title}</p>
                <p className="mt-3 text-text/74">{section.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {menuSections.map((section, index) => (
        <section key={section.title} className={`${index % 2 === 0 ? 'bg-muted/35' : 'bg-background'} border-t border-secondary/30 px-5 py-16 md:px-8 md:py-24 lg:px-10`}>
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Menu section</p>
              <h2 className="mt-4 font-heading text-[32px] leading-tight text-primary md:text-[40px]">{section.title}</h2>
              <p className="mt-3 text-text/74">{section.note}</p>
              {isFoodSection(section) ? (
                <ul className="mt-8 space-y-6">
                  {section.items.map(([name, description, price]) => (
                    <li key={name} className="grid gap-2 border-b border-secondary/20 pb-5 md:grid-cols-[1fr_auto] md:items-start">
                      <div>
                        <h3 className="font-heading text-[28px] leading-tight text-primary">{name}</h3>
                        <p className="mt-2 text-text/74">{description}</p>
                      </div>
                      <p className="text-lg font-semibold text-primary md:pl-8">{price}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-8 space-y-8">
                  <div>
                    <h3 className="font-heading text-[28px] text-primary">Cocktails</h3>
                    <ul className="mt-4 space-y-3 text-text/76">
                      {section.drinks.cocktails.map((drink) => (
                        <li key={drink}>{drink}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-heading text-[28px] text-primary">Wine</h3>
                    <p className="mt-3 text-text/76">{section.drinks.wine}</p>
                  </div>
                  <div>
                    <h3 className="font-heading text-[28px] text-primary">Beer</h3>
                    <p className="mt-3 text-text/76">{section.drinks.beer}</p>
                  </div>
                </div>
              )}
            </div>
            <div>
              {section.image ? (
                <div className="overflow-hidden rounded-xl shadow-soft">
                  <img src={section.image.src} alt={section.image.alt} className="h-[360px] w-full object-cover" />
                </div>
              ) : (
                <div className="rounded-xl bg-primary p-8 text-background shadow-soft">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Seasonal note</p>
                  <p className="mt-4 text-background/82">Menus stay concise so the room can move with the day’s catch, the cold on the shell, and what the hearth is giving back that evening.</p>
                </div>
              )}
            </div>
          </div>
        </section>
      ))}

      <section className="bg-accent px-5 py-16 md:px-8 md:py-20 lg:px-10">
        <div className="mx-auto max-w-4xl text-center text-text">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary/70">Reserve ahead</p>
          <h2 className="mt-4 font-heading text-[32px] leading-tight md:text-[40px]">Make a night of it</h2>
          <p className="mt-4 text-text/82">Reserve ahead for weekends, celebrations, and any evening that deserves oysters first.</p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/contact/#inquiry-form" className="inline-flex min-h-11 items-center justify-center rounded-pill bg-primary px-6 py-3 font-semibold text-background transition-all duration-300 hover:-translate-y-0.5 hover:shadow-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">Reserve a Table</Link>
            <Link href="/private-dining/" className="inline-flex min-h-11 items-center justify-center rounded-pill border border-primary px-6 py-3 font-semibold text-primary transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary hover:text-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">Ask About Private Dining</Link>
          </div>
        </div>
      </section>
    </>
  );
}
