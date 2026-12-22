import { Link } from 'react-router-dom';
import { LOCAL_IMAGES } from '../data/catalogue';
import { SafeImage } from '../components/SafeImage';
import { STATIC_PAGE_SEO } from '../data/seo';
import { usePageSeo } from '../utils/seo';

export function AboutPage() {
  usePageSeo({
    path: STATIC_PAGE_SEO.about.url,
    title: STATIC_PAGE_SEO.about.title,
    description: STATIC_PAGE_SEO.about.description,
    ogType: STATIC_PAGE_SEO.about.ogType,
    image: LOCAL_IMAGES.craftWorkshop,
  });

  return (
    <>
      {/* Hero Banner */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
              Our Story · Nashik Atelier
            </span>
            <h1 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              About CASAORA: Handcrafted Solid Wood Furniture Studio
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              CASAORA began in Nashik, Maharashtra with a straightforward conviction: Indian homes
              deserve furniture built with the structural honesty of heirloom joinery and the quiet
              restraint of contemporary architecture.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[16/10] overflow-hidden rounded-sm border border-light-outline-variant bg-light-surface-container">
              <SafeImage
                src={LOCAL_IMAGES.craftWorkshop}
                alt="CASAORA furniture maker inspecting mortise-and-tenon Burma teak joinery inside the Nashik workshop"
                title="Heirloom Mortise-and-Tenon Joinery at CASAORA Nashik"
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Brand Philosophy & Craftsmanship */}
      <section className="max-w-7xl mx-auto px-gutter-lg py-section-lg border-b border-light-outline-variant">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
          <div className="flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
              01 · Philosophy
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              What is CASAORA’s furniture design philosophy?
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              We do not manufacture fast, disposable furniture or stock crowded warehouses. Every
              sofa, dining table, and bed in the{' '}
              <Link
                to="/collections"
                className="underline decoration-light-outline-variant underline-offset-4 hover:text-light-primary hover:decoration-light-primary transition-colors"
              >
                CASAORA catalogue
              </Link>{' '}
              is made to order—allowing our artisans to honour timber grain, proportion, and tactile
              comfort without compromise.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              By operating strictly as a design catalogue and consultation studio, we give
              homeowners and interior architects the freedom to refine dimensions, timber oils, and
              upholstery weaves before a single plank is cut.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
              02 · Craftsmanship
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              How do we craft heirloom joinery that lasts?
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Inside our Nashik workshop, third-generation carpenters pair traditional
              mortise-and-tenon, bridle, and dovetail joinery with precision CNC calibration. We
              avoid exposed metal brackets wherever timber can lock into timber.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              All surfaces are hand-sanded through five progressive grits and sealed with zero-VOC
              European hardwax oils, preserving the warm, open-pore tactility of{' '}
              <Link
                to="/blogs/solid-wood-vs-engineered-wood"
                className="underline decoration-light-outline-variant underline-offset-4 hover:text-light-primary hover:decoration-light-primary transition-colors"
              >
                Burma teak, American walnut, and white oak
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Quality Standards */}
      <section className="bg-light-primary text-light-on-primary py-section-lg border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="max-w-2xl flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase tracking-widest text-light-on-primary-container">
              Quality Standards
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary">
              Why is our solid wood furniture built for India?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            <div className="bg-light-primary-container border border-light-on-primary-container/30 rounded-sm p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-light-on-primary-container tabular-nums">
                10–12% MOISTURE
              </span>
              <h3 className="font-headline text-headline-sm text-light-on-primary">
                Precision Kiln Seasoning
              </h3>
              <p className="font-body text-body-md text-light-surface-container-low">
                Every timber batch is kiln-dried to resist monsoon humidity swells and dry summer
                shrinkage across coastal and inland India.
              </p>
            </div>
            <div className="bg-light-primary-container border border-light-on-primary-container/30 rounded-sm p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-light-on-primary-container tabular-nums">
                45,000+ RUBS
              </span>
              <h3 className="font-headline text-headline-sm text-light-on-primary">
                Performance Upholstery
              </h3>
              <p className="font-body text-body-md text-light-surface-container-low">
                Our bouclé, Belgian linen, and cotton-velvet textiles pass commercial-grade abrasion
                tests for everyday family living.
              </p>
            </div>
            <div className="bg-light-primary-container border border-light-on-primary-container/30 rounded-sm p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-light-on-primary-container tabular-nums">
                10-YEAR WARRANTY
              </span>
              <h3 className="font-headline text-headline-sm text-light-on-primary">
                Commitment to Clients
              </h3>
              <p className="font-body text-body-md text-light-surface-container-low">
                Every piece carries a 10-year structural joinery guarantee and lifetime timber
                re-conditioning guidance from our atelier.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-gutter-lg py-section-lg text-center flex flex-col items-center gap-gutter-md">
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
          Ready to start a custom furniture conversation?
        </h2>
        <p className="font-body text-body-lg text-light-on-surface-variant max-w-xl">
          Explore our collections or book a personal consultation in Nashik or over video call.
        </p>
        <div className="flex flex-wrap justify-center gap-gutter-md pt-gutter-sm">
          <Link
            to="/collections"
            className="border border-light-primary text-light-primary px-gutter-xl py-3 rounded-sm font-body text-label-lg uppercase tracking-widest hover:bg-light-surface-container transition-colors duration-150 ease-state-change whitespace-nowrap"
          >
            Solid Wood Collections
          </Link>
          <Link
            to="/contact"
            className="bg-light-primary text-light-on-primary px-gutter-xl py-3 rounded-sm font-body text-label-lg uppercase tracking-widest hover:bg-light-primary-container transition-colors duration-150 ease-state-change whitespace-nowrap"
          >
            Contact Nashik Atelier
          </Link>
        </div>
      </section>
    </>
  );
}
