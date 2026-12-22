import { useState, useEffect, ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
}

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Collections', to: '/collections' },
  { label: 'About Us', to: '/about' },
  { label: 'Blogs', to: '/blogs' },
  { label: 'Contact', to: '/contact' },
];

export function Layout({ children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname, location.search]);

  const isActivePath = (path: string) => {
    if (path === '/') return location.pathname === '/';
    if (path === '/collections') {
      return (
        location.pathname === '/collections' ||
        location.pathname.startsWith('/collections/') ||
        location.pathname.startsWith('/furniture/')
      );
    }
    if (path === '/blogs') {
      return location.pathname === '/blogs' || location.pathname.startsWith('/blogs/');
    }
    return location.pathname === path;
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased selection:bg-light-primary selection:text-light-on-primary">
      {/* Shared Header Shell */}
      <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-3 group whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-sm"
            aria-label="CASAORA Home"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
              className="text-light-primary shrink-0"
            >
              <rect x="2" y="2" width="24" height="24" stroke="currentColor" strokeWidth="1.5" />
              <path
                d="M8 26V13C8 9.68629 10.6863 7 14 7C17.3137 7 20 9.68629 20 13V26"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <line x1="14" y1="7" x2="14" y2="26" stroke="#914C18" strokeWidth="1.2" />
            </svg>
            <span className="font-headline text-headline-md tracking-wide text-light-on-surface">
              CASAORA
            </span>
          </Link>

          {/* Zone 2: Primary Navigation */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-gutter-xl">
            {NAV_ITEMS.map((item) => {
              const active = isActivePath(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`font-body text-body-md whitespace-nowrap shrink-0 transition-colors duration-150 ease-state-change focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary ${
                    active
                      ? 'font-bold text-light-primary border-b border-light-primary pb-1'
                      : 'text-light-on-surface-variant hover:text-light-primary'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-gutter-sm shrink-0">
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center justify-center bg-light-primary text-light-on-primary px-gutter-lg py-2.5 rounded-sm uppercase tracking-widest hover:bg-light-primary-container transition-colors duration-150 ease-state-change whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span className="font-body text-label-lg">Enquire Now</span>
            </Link>
            <button
              type="button"
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-light-outline-variant bg-light-surface-container-low px-gutter-lg py-gutter-md flex flex-col gap-gutter-md">
            {NAV_ITEMS.map((item) => {
              const active = isActivePath(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`font-body text-body-md py-1.5 ${
                    active ? 'font-bold text-light-primary' : 'text-light-on-surface'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              to="/contact"
              className="inline-flex items-center justify-center bg-light-primary text-light-on-primary px-gutter-lg py-3 rounded-sm uppercase tracking-widest"
            >
              <span className="font-body text-label-lg">Enquire Now</span>
            </Link>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Shared Footer Shell */}
      <footer className="bg-light-primary text-light-on-primary border-t border-light-primary-container">
        <div className="max-w-7xl mx-auto px-gutter-lg py-section-md grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
          <div className="flex flex-col gap-gutter-md">
            <span className="font-headline text-headline-md tracking-wide text-light-on-primary">
              CASAORA
            </span>
            <p className="font-body text-body-md text-light-on-primary-container">
              Designed for Living. Crafted for Comfort.
            </p>
            <p className="font-body text-body-sm text-light-surface-container-low">
              Architectural solid-wood furniture crafted to order in Nashik, Maharashtra.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <p className="font-body text-label-lg uppercase tracking-widest text-light-on-primary-container mb-1">
              Collections
            </p>
            <Link
              to="/collections/living-room"
              className="font-body text-body-sm text-light-surface-container-low hover:text-light-on-primary"
            >
              Living Room Furniture
            </Link>
            <Link
              to="/collections/bedroom"
              className="font-body text-body-sm text-light-surface-container-low hover:text-light-on-primary"
            >
              Bedroom Furniture
            </Link>
            <Link
              to="/collections/dining-room"
              className="font-body text-body-sm text-light-surface-container-low hover:text-light-on-primary"
            >
              Dining Room Furniture
            </Link>
            <Link
              to="/collections/office"
              className="font-body text-body-sm text-light-surface-container-low hover:text-light-on-primary"
            >
              Office Furniture
            </Link>
            <Link
              to="/collections/outdoor"
              className="font-body text-body-sm text-light-surface-container-low hover:text-light-on-primary"
            >
              Outdoor Furniture
            </Link>
            <Link
              to="/collections/luxury"
              className="font-body text-body-sm text-light-surface-container-low hover:text-light-on-primary"
            >
              Luxury Furniture
            </Link>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <p className="font-body text-label-lg uppercase tracking-widest text-light-on-primary-container mb-1">
              Studio &amp; Journal
            </p>
            <Link
              to="/"
              className="font-body text-body-sm text-light-surface-container-low hover:text-light-on-primary"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="font-body text-body-sm text-light-surface-container-low hover:text-light-on-primary"
            >
              About Us
            </Link>
            <Link
              to="/blogs"
              className="font-body text-body-sm text-light-surface-container-low hover:text-light-on-primary"
            >
              Blogs
            </Link>
            <Link
              to="/contact"
              className="font-body text-body-sm text-light-surface-container-low hover:text-light-on-primary"
            >
              Contact &amp; Enquiry
            </Link>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <p className="font-body text-label-lg uppercase tracking-widest text-light-on-primary-container mb-1">
              Contact
            </p>
            <a
              href="mailto:hello@casaora.in"
              className="font-body text-body-sm text-light-surface-container-low hover:text-light-on-primary"
            >
              hello@casaora.in
            </a>
            <a
              href="tel:+919876543210"
              className="font-body text-body-sm text-light-surface-container-low hover:text-light-on-primary tabular-nums"
            >
              +91 98765 43210
            </a>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Start a WhatsApp furniture consultation with CASAORA"
              className="font-body text-body-sm text-light-surface-container-low hover:text-light-on-primary"
            >
              WhatsApp Consultation
            </a>
            <p className="font-body text-body-sm text-light-on-primary-container">
              Nashik, Maharashtra, India
            </p>
          </div>
        </div>

        <div className="border-t border-light-primary-container">
          <div className="max-w-7xl mx-auto px-gutter-lg py-gutter-md flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
            <p className="font-body text-body-sm text-light-on-primary-container">
              © 2026 CASAORA Furniture Atelier. All rights reserved.
            </p>
            <p className="font-label text-label-md text-light-on-primary-container">
              Catalogue Showcase · Enquiries Only
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
