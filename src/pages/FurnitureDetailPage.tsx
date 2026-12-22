import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';
import { FURNITURE_CATALOGUE } from '../data/catalogue';
import { SafeImage } from '../components/SafeImage';
import { FURNITURE_SEO } from '../data/seo';
import { usePageSeo } from '../utils/seo';

export function FurnitureDetailPage() {
  const { slug } = useParams<{ slug: string }>();

  const item =
    FURNITURE_CATALOGUE.find((f) => f.slug === slug) || FURNITURE_CATALOGUE[0];

  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [selectedColour, setSelectedColour] = useState(item.colours[0]);

  const seo = FURNITURE_SEO[item.slug] || {
    url: `/furniture/${item.slug}`,
    title: `${item.name} — Handcrafted Solid Wood | CASAORA`,
    description: item.shortDesc,
    ogType: 'product' as const,
  };

  usePageSeo({
    path: seo.url,
    title: seo.title,
    description: seo.description,
    ogType: seo.ogType,
    image: item.img,
  });

  useEffect(() => {
    setActivePhotoIndex(0);
    setSelectedColour(item.colours[0]);
  }, [item]);

  const activePhoto = item.photos[activePhotoIndex] || item.photos[0];

  const relatedItems = item.related
    .map((rSlug) => FURNITURE_CATALOGUE.find((f) => f.slug === rSlug))
    .filter((f): f is NonNullable<typeof f> => Boolean(f));

  const enquireHref = `/contact?furniture=${encodeURIComponent(
    item.name
  )}&category=${encodeURIComponent(item.categoryLabel)}&colour=${encodeURIComponent(
    selectedColour
  )}`;

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg py-3 flex flex-wrap items-center justify-between gap-gutter-md">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-gutter-xs font-label text-label-md text-light-on-surface-variant"
          >
            <Link to="/collections" className="hover:text-light-primary">
              Collections
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              to={`/collections/${item.category}`}
              className="hover:text-light-primary"
            >
              {item.categoryLabel}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-light-on-surface">{item.name}</span>
          </nav>

          <Link
            to="/collections"
            className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:underline whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>All Collections</span>
          </Link>
        </div>
      </div>

      {/* Product Showcase */}
      <section className="max-w-7xl mx-auto px-gutter-lg py-section-md border-b border-light-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left: Multiple Product Photographs */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <div className="aspect-[4/3] bg-light-surface-container border border-light-outline-variant rounded-sm overflow-hidden">
              <SafeImage
                src={activePhoto.src}
                fallbackSrc={activePhoto.fallback}
                alt={`${item.name} in ${item.materials} — ${activePhoto.label}`}
                title={`${item.name} — ${activePhoto.label}`}
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
            <div className="grid grid-cols-3 gap-gutter-md">
              {item.photos.map((photo, idx) => {
                const isSelected = idx === activePhotoIndex;
                return (
                  <button
                    key={`${item.slug}-photo-${idx}`}
                    type="button"
                    onClick={() => setActivePhotoIndex(idx)}
                    aria-label={`View ${photo.label}`}
                    className={`aspect-[4/3] overflow-hidden rounded-sm border bg-light-surface-container transition-all cursor-pointer ${
                      isSelected
                        ? 'border-light-primary ring-1 ring-light-primary'
                        : 'border-light-outline-variant hover:border-light-primary/60'
                    }`}
                  >
                    <SafeImage
                      src={photo.src}
                      fallbackSrc={photo.fallback}
                      alt={`${item.name} ${photo.label.toLowerCase()} in ${item.materials}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Specifications & Enquiry */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                {item.categoryLabel}
              </span>
              <h1 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                {item.name}
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty pt-1">
                {item.longDesc}
              </p>
            </div>

            <div className="border-t border-b border-light-outline-variant py-gutter-md flex flex-col gap-gutter-md">
              <div>
                <span className="font-label text-label-md uppercase text-light-on-surface-variant">
                  Material &amp; Finish
                </span>
                <p className="font-body text-body-md text-light-on-surface mt-1">
                  {item.materialDetail}
                </p>
              </div>

              <div>
                <span className="font-label text-label-md uppercase text-light-on-surface-variant">
                  Available Colours (Select Preference)
                </span>
                <div className="flex flex-wrap gap-gutter-sm mt-2">
                  {item.colours.map((colour) => {
                    const active = colour === selectedColour;
                    return (
                      <button
                        key={colour}
                        type="button"
                        onClick={() => setSelectedColour(colour)}
                        aria-pressed={active}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-sm border font-body text-body-sm transition-colors cursor-pointer ${
                          active
                            ? 'border-light-primary bg-light-surface-container-low text-light-on-surface font-bold'
                            : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:border-light-primary/60'
                        }`}
                      >
                        {colour}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="font-label text-label-md uppercase text-light-on-surface-variant">
                  Dimensions
                </span>
                <p className="font-label text-title-md text-light-primary tabular-nums mt-1">
                  {item.dimensionsDetail}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-gutter-sm">
              <Link
                to={enquireHref}
                className="flex-1 inline-flex items-center justify-center bg-light-primary text-light-on-primary px-gutter-lg py-3.5 rounded-sm uppercase tracking-widest hover:bg-light-primary-container transition-colors duration-150 ease-state-change whitespace-nowrap"
              >
                <span className="font-body text-label-lg">Enquire About This Design</span>
              </Link>
              <a
                href={`https://wa.me/919876543210?text=${encodeURIComponent(
                  `Hello CASAORA, I would like to enquire about the ${item.name} in ${selectedColour}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Enquire about ${item.name} in ${selectedColour} on WhatsApp`}
                className="inline-flex items-center justify-center gap-gutter-xs border border-light-primary text-light-primary px-gutter-lg py-3.5 rounded-sm uppercase tracking-widest hover:bg-light-surface-container transition-colors duration-150 ease-state-change whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span className="font-body text-label-lg">WhatsApp</span>
              </a>
            </div>

            <p className="font-body text-body-sm text-light-on-surface-variant">
              Crafted to order in 4–6 weeks at our{' '}
              <Link
                to="/about"
                className="underline decoration-light-outline-variant underline-offset-4 hover:text-light-primary hover:decoration-light-primary transition-colors"
              >
                Nashik atelier
              </Link>
              . Custom dimensions and{' '}
              <Link
                to={enquireHref}
                className="underline decoration-light-outline-variant underline-offset-4 hover:text-light-primary hover:decoration-light-primary transition-colors"
              >
                fabric swatches
              </Link>{' '}
              available upon enquiry.
            </p>
          </div>
        </div>
      </section>

      {/* Features & Specifications + Maintenance */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-section-md">
        <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              What are the specifications of the {item.name}?
            </h2>
            <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-variant list-disc pl-5">
              {item.specs.map((spec) => (
                <li key={spec}>{spec}</li>
              ))}
            </ul>
          </div>

          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              How should you care for the {item.name}?
            </h2>
            <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-variant list-disc pl-5">
              {item.care.map((careItem) => (
                <li key={careItem}>{careItem}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Related Furniture */}
      <section className="max-w-7xl mx-auto px-gutter-lg py-section-lg">
        <div className="flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-end justify-between gap-gutter-md">
            <div>
              <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                Pair With
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                Which designs pair well with the {item.name}?
              </h2>
            </div>
            <Link
              to="/collections"
              className="inline-flex items-center gap-1.5 font-body text-label-lg uppercase tracking-widest text-light-primary hover:underline whitespace-nowrap"
            >
              <span>All Furniture Collections</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {relatedItems.map((rel) => (
              <article
                key={rel.slug}
                className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden flex flex-col justify-between hover:border-light-primary transition-colors"
              >
                <Link
                  to={`/furniture/${rel.slug}`}
                  aria-label={`Explore ${rel.name} details`}
                  className="block aspect-[4/3] bg-light-surface-container overflow-hidden"
                >
                  <SafeImage
                    src={rel.img}
                    fallbackSrc={rel.fallbackImg}
                    alt={`${rel.name} crafted in ${rel.materials}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-image-hover"
                  />
                </Link>
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-secondary uppercase">
                    {rel.categoryLabel}
                  </span>
                  <h3 className="font-headline text-headline-sm text-light-on-surface">
                    <Link
                      to={`/furniture/${rel.slug}`}
                      className="hover:text-light-primary transition-colors"
                    >
                      {rel.name}
                    </Link>
                  </h3>
                  <p className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                    {rel.dimensions}
                  </p>
                </div>
                <footer className="px-gutter-lg pb-gutter-lg pt-gutter-sm border-t border-light-outline-variant">
                  <Link
                    to={`/furniture/${rel.slug}`}
                    aria-label={`View ${rel.name} details`}
                    className="block text-center border border-light-primary text-light-primary py-2 rounded-sm font-body text-label-lg uppercase tracking-wider hover:bg-light-surface-container transition-colors duration-150 ease-state-change"
                  >
                    View Details
                  </Link>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
