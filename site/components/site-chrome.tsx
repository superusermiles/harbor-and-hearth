'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import clsx from 'clsx';
import { usePathname } from 'next/navigation';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Menu', href: '/menu/' },
  { label: 'Private Dining', href: '/private-dining/' },
  { label: 'Contact', href: '/contact/' },
];

function Logo({ reversed = false }: { reversed?: boolean }) {
  return (
    <span className={clsx('inline-flex items-center', reversed ? 'text-background' : 'text-primary')}>
      <svg
        width="220"
        height="48"
        viewBox="0 0 220 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Harbor & Hearth logo"
        className="h-10 w-auto"
      >
        <g fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="24" cy="24" r="16" />
          <path d="M18 29C18 22.5 23 19 24 13C27 16 30 20 30 24C30 29 26.5 33 22 33C18.8 33 16 30.6 16 27.4C16 25.3 17 23.7 18.6 22.2" />
          <path d="M13 26.5C16 25 18.6 24.5 21.4 25C24.2 25.5 26.7 27.1 30 27C32.2 26.9 34 26.2 35 25.4" />
        </g>
        <text x="54" y="20" fill="currentColor" fontFamily="Cormorant Garamond, serif" fontSize="22" fontWeight="700" letterSpacing="1.2">
          HARBOR
        </text>
        <text x="54" y="38" fill="currentColor" fontFamily="Manrope, sans-serif" fontSize="11" fontWeight="600" letterSpacing="3.4">
          &amp; HEARTH
        </text>
      </svg>
    </span>
  );
}

function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const firstLinkRef = useRef<HTMLAnchorElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const normalizedPath = useMemo(() => {
    if (!pathname) return '/';
    return pathname.endsWith('/') ? pathname : `${pathname}/`;
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    firstLinkRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        return;
      }

      if (event.key !== 'Tab') return;

      const focusable = [closeButtonRef.current, ...Array.from(document.querySelectorAll('[data-drawer-link="true"]'))].filter(
        Boolean,
      ) as HTMLElement[];

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [normalizedPath]);

  const headerClasses = clsx(
    'fixed inset-x-0 top-0 z-50 transition-all duration-300',
    scrolled
      ? 'border-b border-muted/80 bg-background/92 text-primary backdrop-blur-md shadow-soft'
      : 'bg-transparent text-background',
  );

  const linkClasses = (href: string) =>
    clsx(
      'group relative text-[15px] font-semibold uppercase tracking-[0.2em] transition-colors duration-300',
      normalizedPath === href ? (scrolled ? 'text-primary' : 'text-background') : scrolled ? 'text-text/80 hover:text-primary' : 'text-background/86 hover:text-background',
    );

  return (
    <>
      <header className={headerClasses}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8 lg:px-10">
          <Link href="/" aria-label="Harbor & Hearth home" className="shrink-0">
            <Logo reversed={!scrolled} />
          </Link>
          <nav className="hidden items-center gap-8 min-[900px]:flex" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className={linkClasses(link.href)}>
                {link.label}
                <span className="absolute left-0 top-full mt-1 h-[1.5px] w-full origin-left scale-x-0 bg-secondary transition-transform duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100" />
              </Link>
            ))}
            <Link
              href="/contact/#inquiry-form"
              className={clsx(
                'group inline-flex min-h-11 items-center gap-2 rounded-pill px-5 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary',
                scrolled ? 'bg-accent text-text' : 'bg-background text-primary',
              )}
            >
              Reserve a Table
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5">
                →
              </span>
            </Link>
          </nav>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className={clsx(
              'inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary min-[900px]:hidden',
              scrolled ? 'border-muted bg-background text-primary' : 'border-background/50 bg-background/10 text-background backdrop-blur-sm',
            )}
            aria-label="Open navigation menu"
            aria-expanded={open}
          >
            <Menu size={22} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[60] bg-primary/55 min-[900px]:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.aside
              className="ml-auto flex h-full w-[min(86vw,24rem)] flex-col bg-background px-6 py-6 text-text shadow-hard"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
              onClick={(event) => event.stopPropagation()}
              aria-label="Mobile navigation drawer"
            >
              <div className="flex items-center justify-between">
                <Link href="/" aria-label="Harbor & Hearth home">
                  <Logo />
                </Link>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-muted text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
                  aria-label="Close navigation menu"
                >
                  <X size={20} />
                </button>
              </div>

              <nav className="mt-12 flex flex-col gap-6" aria-label="Mobile navigation">
                {navLinks.map((link, index) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    ref={index === 0 ? firstLinkRef : undefined}
                    data-drawer-link="true"
                    className={clsx(
                      'border-b border-muted pb-4 text-xl font-medium',
                      normalizedPath === link.href ? 'text-primary' : 'text-text/82',
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              <div className="mt-auto rounded-xl bg-primary px-5 py-6 text-background">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-secondary">Tonight at the hearth</p>
                <p className="mt-3 text-sm text-background/78">Reserve ahead for weekends and any table for four or more.</p>
                <Link
                  href="/contact/#inquiry-form"
                  data-drawer-link="true"
                  className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-pill bg-accent px-5 py-3 text-sm font-semibold text-text transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
                >
                  <Phone size={16} />
                  Reserve a Table
                </Link>
              </div>
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

function Footer() {
  return (
    <footer className="bg-primary text-background">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-3 md:px-8 lg:px-10">
        <div>
          <p className="mb-3 inline-block border-t border-secondary pt-3 text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Harbor & Hearth</p>
          <p>18 Wharf Lantern Lane</p>
          <p>Portland, ME 04101</p>
          <p className="mt-4 max-w-xs text-background/74">In the Old Port, a short walk from the waterfront and just far enough from the rush.</p>
        </div>
        <div>
          <p className="mb-3 inline-block border-t border-secondary pt-3 text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Hours</p>
          <p>Tue–Thu 5–9 PM</p>
          <p>Fri–Sat 5–10 PM</p>
          <p>Sun 4:30–8:30 PM</p>
          <p className="mt-4 text-background/74">(207) 555-0148 · hello@harborandhearth.com</p>
        </div>
        <div>
          <p className="mb-3 inline-block border-t border-secondary pt-3 text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Explore</p>
          <div className="flex flex-col gap-3 text-background/86">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="transition-colors duration-300 hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary">
                {link.label}
              </Link>
            ))}
          </div>
          <Link
            href="/contact/#inquiry-form"
            className="mt-6 inline-flex min-h-11 items-center rounded-pill bg-accent px-5 py-3 text-sm font-semibold text-text transition-all duration-300 hover:-translate-y-0.5 hover:shadow-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
          >
            Reserve a Table
          </Link>
          <p className="mt-5 text-sm text-background/74">Cooked by flame. Rooted in the coast.</p>
        </div>
      </div>
    </footer>
  );
}

export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
