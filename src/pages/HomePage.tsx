import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Trees,
  Hammer,
  Palette,
  ShieldCheck,
  MessageCircle,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react';
import {
  CATEGORIES,
  FURNITURE_CATALOGUE,
  BLOG_ARTICLES,
  TESTIMONIALS,
  DESIGN_PROCESS_STEPS,
  LOCAL_IMAGES,
} from '../data/catalogue';
import { SafeImage } from '../components/SafeImage';
import { ProductCard } from '../components/ProductCard';
import { STATIC_PAGE_SEO } from '../data/seo';
import { usePageSeo } from '../utils/seo';

export function HomePage() {
  usePageSeo({
    path: STATIC_PAGE_SEO.home.url,
    title: STATIC_PAGE_SEO.home.title,
    description: STATIC_PAGE_SEO.home.description,
    ogType: STATIC_PAGE_SEO.home.ogType,
    image: LOCAL_IMAGES.heroLiving,
  });

  const featuredProducts = FURNITURE_CATALOGUE.filter((item) => item.featured);

  return (
    <>
      {/* 1. Asymmetric Editorial Hero */}
      <section className="group/hero relative w-full min-h-[640px] flex items-end overflow-hidden border-b border-light-outline-variant">
        <div className="absolute inset-0">
          <SafeImage
            src={LOCAL_IMAGES.heroLiving}
            alt="CASAORA architectural living room featuring solid Burma teak and oatmeal bouclé sofa"
            title="CASAORA Solid Burma Teak Living Room"
            className="w-full h-full object-cover"
            loading="eager"
            showAltOverlay={false}
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-light-on-surface/95 via-light-on-surface/75 to-light-on-surface/30" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-4 right-4 z-20 max-w-sm rounded-sm bg-black/75 backdrop-blur-[2px] px-3 py-2 text-white font-body text-xs leading-snug opacity-0 -translate-y-1 transition-all duration-300 ease-out group-hover/hero:opacity-100 group-hover/hero:translate-y-0"
        >
          CASAORA architectural living room featuring solid Burma teak and oatmeal bouclé sofa
        </div>
        <div className="relative z-10 max-w-7xl mx-auto w-full px-gutter-lg py-section-md">
          <div className="max-w-2xl flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase tracking-widest text-light-on-primary">
              Nashik Furniture Atelier · Architectural Catalogue
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">
              Solid Wood Furniture Designed for Living
            </h1>
            <p className="font-body text-body-lg text-light-on-primary text-pretty max-w-xl">
              Heirloom solid-timber furniture proportioned for contemporary Indian homes. Explore our
              curated collections and request a bespoke consultation.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <Link
                to="/collections"
                className="inline-flex items-center justify-center bg-light-primary text-light-on-primary px-gutter-xl py-3.5 rounded-sm uppercase tracking-widest hover:bg-light-primary-container transition-colors duration-150 ease-state-change whitespace-nowrap"
              >
                <span className="font-body text-label-lg">Solid Wood Collections</span>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center bg-light-surface text-light-primary px-gutter-xl py-3.5 rounded-sm uppercase tracking-widest hover:bg-light-surface-container transition-colors duration-150 ease-state-change whitespace-nowrap"
              >
                <span className="font-body text-label-lg">Custom Quote Enquiry</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Brand Introduction */}
      <section className="max-w-7xl mx-auto px-gutter-lg py-section-lg border-b border-light-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
              The CASAORA Philosophy
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              What makes CASAORA solid wood furniture different?
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Founded as a bespoke furniture studio, CASAORA builds pieces meant to outlast trends.
              We pair{' '}
              <Link
                to="/blogs/solid-wood-vs-engineered-wood"
                className="underline decoration-light-outline-variant underline-offset-4 hover:text-light-primary hover:decoration-light-primary transition-colors"
              >
                kiln-dried Burma teak
              </Link>
              , American walnut, and natural cane with tactile Belgian linens—creating calm,
              enduring rooms rather than seasonal inventory.
            </p>
            <div className="pt-gutter-sm">
              <Link
                to="/about"
                className="inline-flex items-center gap-gutter-sm font-body text-label-lg uppercase tracking-widest text-light-primary border-b border-light-primary pb-1 hover:text-light-secondary hover:border-light-secondary transition-colors duration-150 ease-state-change"
              >
                <span>About Our Nashik Atelier</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="aspect-[16/9] overflow-hidden rounded-sm border border-light-outline-variant bg-light-surface-container">
              <SafeImage
                src={LOCAL_IMAGES.craftWorkshop}
                alt="Master carpenter hand-planing solid Burma teak joinery in the CASAORA Nashik atelier"
                title="CASAORA Nashik Woodworking Atelier"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Furniture Collections (6 Categories) */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                Curated Categories
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                Featured Solid Wood Furniture Collections
              </h2>
            </div>
            <Link
              to="/collections"
              className="inline-flex items-center gap-gutter-xs font-body text-label-lg uppercase tracking-widest text-light-primary hover:text-light-secondary transition-colors duration-150 ease-state-change whitespace-nowrap"
            >
              <span>All Furniture Collections</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-xl items-stretch">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                to={`/collections/${cat.id}`}
                className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden flex flex-col hover:border-light-primary transition-colors duration-150 ease-state-change"
              >
                <div className="aspect-[4/3] overflow-hidden bg-light-surface-container">
                  <SafeImage
                    src={cat.image}
                    fallbackSrc={cat.fallbackImage}
                    alt={`${cat.title} — ${cat.description}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-image-hover"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-secondary">
                    {cat.indexLabel}
                  </span>
                  <h3 className="font-headline text-headline-sm text-light-on-surface group-hover:text-light-primary transition-colors duration-150 ease-state-change">
                    {cat.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {cat.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Furniture Products */}
      <section className="max-w-7xl mx-auto px-gutter-lg py-section-lg border-b border-light-outline-variant">
        <div className="flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                Signature Pieces
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                Signature Handcrafted Furniture Designs
              </h2>
            </div>
            <Link
              to="/collections"
              className="inline-flex items-center gap-gutter-xs font-body text-label-lg uppercase tracking-widest text-light-primary hover:text-light-secondary transition-colors duration-150 ease-state-change whitespace-nowrap"
            >
              <span>Browse All 18 Furniture Designs</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {featuredProducts.map((item) => (
              <ProductCard key={item.slug} item={item} compact />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us */}
      <section className="bg-light-primary text-light-on-primary py-section-lg border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="max-w-2xl flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase tracking-widest text-light-on-primary-container">
              The CASAORA Standard
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary">
              Why do homeowners choose our solid wood furniture?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            <div className="bg-light-primary-container p-gutter-lg rounded-sm border border-light-on-primary-container/30 flex flex-col gap-gutter-sm">
              <Trees className="w-7 h-7 text-light-on-primary-container" aria-hidden="true" />
              <h3 className="font-headline text-headline-sm text-light-on-primary">
                Kiln-Dried Hardwoods
              </h3>
              <p className="font-body text-body-md text-light-surface-container-low">
                Every timber plank is seasoned to 10–12% moisture to prevent warping across Indian
                monsoons.
              </p>
            </div>
            <div className="bg-light-primary-container p-gutter-lg rounded-sm border border-light-on-primary-container/30 flex flex-col gap-gutter-sm">
              <Hammer className="w-7 h-7 text-light-on-primary-container" aria-hidden="true" />
              <h3 className="font-headline text-headline-sm text-light-on-primary">
                Mortise &amp; Tenon Joinery
              </h3>
              <p className="font-body text-body-md text-light-surface-container-low">
                Traditional interlocking timber joints reinforced for decades of silent structural
                stability.
              </p>
            </div>
            <div className="bg-light-primary-container p-gutter-lg rounded-sm border border-light-on-primary-container/30 flex flex-col gap-gutter-sm">
              <Palette className="w-7 h-7 text-light-on-primary-container" aria-hidden="true" />
              <h3 className="font-headline text-headline-sm text-light-on-primary">
                Bespoke Finishes
              </h3>
              <p className="font-body text-body-md text-light-surface-container-low">
                Custom dimensions, wood stains, and performance upholstery tailored to your interior
                palette.
              </p>
            </div>
            <div className="bg-light-primary-container p-gutter-lg rounded-sm border border-light-on-primary-container/30 flex flex-col gap-gutter-sm">
              <ShieldCheck
                className="w-7 h-7 text-light-on-primary-container"
                aria-hidden="true"
              />
              <h3 className="font-headline text-headline-sm text-light-on-primary">
                10-Year Structural Care
              </h3>
              <p className="font-body text-body-md text-light-surface-container-low">
                Backed by our Nashik workshop warranty and dedicated annual timber conditioning
                guidance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Interior Inspiration Gallery */}
      <section className="max-w-7xl mx-auto px-gutter-lg py-section-lg border-b border-light-outline-variant">
        <div className="flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
              Interior Inspiration
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Interior Inspiration: Solid Wood Spaces Lived In
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Curated residential vignettes across Mumbai, Pune, Nashik, and Bengaluru.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg">
            <div className="md:col-span-7 aspect-[16/10] overflow-hidden rounded-sm border border-light-outline-variant">
              <SafeImage
                src={LOCAL_IMAGES.mumbaiSalon}
                alt="Curved deep green velvet sofa and travertine side table in a Mumbai luxury residence salon"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:col-span-5 aspect-[4/3] md:aspect-auto overflow-hidden rounded-sm border border-light-outline-variant">
              <SafeImage
                src={LOCAL_IMAGES.puneDining}
                alt="Solid Burma teak dining table and woven cane chairs in a sunlit Pune dining room"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:col-span-4 aspect-[4/3] overflow-hidden rounded-sm border border-light-outline-variant">
              <SafeImage
                src={LOCAL_IMAGES.nashikBedroom}
                alt="Solid American walnut platform bed with oatmeal linen bedding in a minimalist Nashik bedroom"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:col-span-4 aspect-[4/3] overflow-hidden rounded-sm border border-light-outline-variant">
              <SafeImage
                src={LOCAL_IMAGES.bengaluruStudy}
                alt="Solid white oak executive desk, leather study chair, and teak bookcase in a Bengaluru home office"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:col-span-4 aspect-[4/3] overflow-hidden rounded-sm border border-light-outline-variant">
              <SafeImage
                src={LOCAL_IMAGES.alibaugVerandah}
                alt="Weather-oiled plantation teak lounge chairs, daybed, and bistro table on a coastal Alibaug verandah"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. Our Design Process */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
              How We Work
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              How does our bespoke furniture design process work?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter-lg">
            {DESIGN_PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-sm"
              >
                <span className="font-label text-label-md text-light-secondary">{item.step}</span>
                <h3 className="font-headline text-headline-sm text-light-on-surface">
                  {item.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Customer Testimonials */}
      <section className="max-w-7xl mx-auto px-gutter-lg py-section-lg border-b border-light-outline-variant">
        <div className="flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
              Client Voices
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              What do architects and homeowners say about CASAORA?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {TESTIMONIALS.map((t) => (
              <article
                key={t.name}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col justify-between gap-gutter-md"
              >
                <p className="font-body text-body-lg text-light-on-surface italic text-pretty">
                  {t.quote}
                </p>
                <footer className="border-t border-light-outline-variant pt-gutter-md">
                  <p className="font-body text-title-md text-light-on-surface">{t.name}</p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {t.location}
                  </p>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Blog Section (3 Articles) */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                The CASAORA Journal
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                Guides on Solid Wood Craft, Timber &amp; Living
              </h2>
            </div>
            <Link
              to="/blogs"
              className="inline-flex items-center gap-gutter-xs font-body text-label-lg uppercase tracking-widest text-light-primary hover:text-light-secondary transition-colors duration-150 ease-state-change whitespace-nowrap"
            >
              <span>Furniture Buying Guides</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {BLOG_ARTICLES.map((post) => (
              <Link
                key={post.slug}
                to={post.route}
                className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden flex flex-col hover:border-light-primary transition-colors duration-150 ease-state-change"
              >
                <div className="aspect-[16/10] overflow-hidden bg-light-surface-container">
                  <SafeImage
                    src={post.image}
                    fallbackSrc={post.fallbackImage}
                    alt={post.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-image-hover"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1 justify-between">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-secondary">
                      {post.category} · {post.readTime}
                    </span>
                    <h3 className="font-headline text-headline-sm text-light-on-surface group-hover:text-light-primary transition-colors duration-150 ease-state-change">
                      {post.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {post.homeExcerpt}
                    </p>
                  </div>
                  <span className="font-body text-label-lg uppercase tracking-wider text-light-primary pt-gutter-sm inline-flex items-center gap-1.5">
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Enquiry Call-to-Action & Contact Strip */}
      <section className="max-w-7xl mx-auto px-gutter-lg py-section-lg">
        <div className="bg-light-surface-container border border-light-outline-variant rounded-sm p-gutter-xl md:p-section-md grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
              Personal Consultation
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              Planning a room or custom solid wood piece?
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Share your requirements with our Nashik design team for bespoke dimensions, timber
              finish samples, and a tailored quotation.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center bg-light-primary text-light-on-primary px-gutter-xl py-3.5 rounded-sm uppercase tracking-widest hover:bg-light-primary-container transition-colors duration-150 ease-state-change whitespace-nowrap"
              >
                <span className="font-body text-label-lg">Request Custom Furniture Quote</span>
              </Link>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with CASAORA design studio on WhatsApp"
                className="inline-flex items-center justify-center gap-gutter-sm bg-light-secondary text-light-on-secondary px-gutter-xl py-3.5 rounded-sm uppercase tracking-widest hover:opacity-90 transition-opacity duration-150 ease-state-change whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span className="font-body text-label-lg">WhatsApp Design Studio</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-md">
            <h3 className="font-headline text-headline-sm text-light-on-surface">
              Direct Atelier Contact
            </h3>
            <div className="flex flex-col gap-gutter-sm font-body text-body-md">
              <a
                href="mailto:hello@casaora.in"
                className="flex items-center gap-gutter-sm text-light-on-surface hover:text-light-primary"
              >
                <Mail className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                <span>hello@casaora.in</span>
              </a>
              <a
                href="tel:+919876543210"
                className="flex items-center gap-gutter-sm text-light-on-surface hover:text-light-primary"
              >
                <Phone className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                <span className="tabular-nums">+91 98765 43210</span>
              </a>
              <div className="flex items-center gap-gutter-sm text-light-on-surface-variant">
                <MapPin className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                <span>Nashik, Maharashtra, India</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
