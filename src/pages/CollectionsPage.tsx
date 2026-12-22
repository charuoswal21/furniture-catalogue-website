import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Search, SearchX } from 'lucide-react';
import { CATEGORIES, CategoryId, FURNITURE_CATALOGUE, LOCAL_IMAGES } from '../data/catalogue';
import { ProductCard } from '../components/ProductCard';
import { CATEGORY_SEO, STATIC_PAGE_SEO } from '../data/seo';
import { usePageSeo } from '../utils/seo';

type FilterCategory = 'all' | CategoryId;

const FILTER_TABS: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'All (18)' },
  ...CATEGORIES.map((c) => ({ id: c.id, label: c.shortTitle })),
];

const resolveCategory = (raw?: string | null): FilterCategory => {
  if (raw && FILTER_TABS.some((t) => t.id === raw)) {
    return raw as FilterCategory;
  }
  return 'all';
};

export function CollectionsPage() {
  const { category: paramCategory } = useParams<{ category?: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const legacyQueryCat = searchParams.get('category');
  const routeCat = resolveCategory(paramCategory ?? legacyQueryCat);

  const [activeCategory, setActiveCategory] = useState<FilterCategory>(routeCat);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // Redirect legacy query-string category URLs to clean hyphenated category paths
    if (!paramCategory && legacyQueryCat) {
      const normalized = resolveCategory(legacyQueryCat);
      navigate(normalized === 'all' ? '/collections' : `/collections/${normalized}`, {
        replace: true,
      });
    }
  }, [paramCategory, legacyQueryCat, navigate]);

  useEffect(() => {
    setActiveCategory(resolveCategory(paramCategory ?? legacyQueryCat));
  }, [paramCategory, legacyQueryCat]);

  const activeSeo =
    activeCategory === 'all' ? STATIC_PAGE_SEO.collections : CATEGORY_SEO[activeCategory];
  const activeCategoryInfo =
    activeCategory === 'all' ? undefined : CATEGORIES.find((c) => c.id === activeCategory);

  usePageSeo({
    path: activeSeo.url,
    title: activeSeo.title,
    description: activeSeo.description,
    ogType: activeSeo.ogType,
    image: activeCategoryInfo?.fallbackImage ?? LOCAL_IMAGES.heroLiving,
  });

  const handleSelectCategory = (cat: FilterCategory) => {
    setActiveCategory(cat);
    navigate(cat === 'all' ? '/collections' : `/collections/${cat}`, { replace: true });
  };

  const resetAll = () => {
    setActiveCategory('all');
    setSearchQuery('');
    navigate('/collections', { replace: true });
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FURNITURE_CATALOGUE.filter((item) => {
      const matchCat = activeCategory === 'all' || item.category === activeCategory;
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.shortDesc.toLowerCase().includes(q) ||
        item.materials.toLowerCase().includes(q) ||
        item.finishes.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  const isFiltered = activeCategory !== 'all' || searchQuery.trim().length > 0;

  return (
    <>
      {/* Page Header */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-section-md">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-md">
          <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
            Complete Design Catalogue
          </span>
          <h1 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">
            {activeCategoryInfo ? activeCategoryInfo.title : 'Solid Wood Furniture Collections'}
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
            {activeCategoryInfo ? (
              <>
                What defines our {activeCategoryInfo.title.toLowerCase()}?{' '}
                {activeCategoryInfo.description} Each piece is crafted to order in our{' '}
                <Link
                  to="/about"
                  className="underline decoration-light-outline-variant underline-offset-4 hover:text-light-primary hover:decoration-light-primary transition-colors"
                >
                  Nashik workshop
                </Link>
                —browse{' '}
                <Link
                  to="/collections"
                  className="underline decoration-light-outline-variant underline-offset-4 hover:text-light-primary hover:decoration-light-primary transition-colors"
                >
                  all furniture collections
                </Link>{' '}
                or{' '}
                <Link
                  to="/contact"
                  className="underline decoration-light-outline-variant underline-offset-4 hover:text-light-primary hover:decoration-light-primary transition-colors"
                >
                  request a custom quote
                </Link>
                .
              </>
            ) : (
              <>
                Explore eighteen signature designs across six architectural categories. Compare
                timbers in our{' '}
                <Link
                  to="/blogs/solid-wood-vs-engineered-wood"
                  className="underline decoration-light-outline-variant underline-offset-4 hover:text-light-primary hover:decoration-light-primary transition-colors"
                >
                  solid wood guide
                </Link>
                , inspect specifications, or{' '}
                <Link
                  to="/contact"
                  className="underline decoration-light-outline-variant underline-offset-4 hover:text-light-primary hover:decoration-light-primary transition-colors"
                >
                  request a bespoke quotation
                </Link>
                .
              </>
            )}
          </p>
        </div>
      </section>

      {/* Search & Category Filter Bar */}
      <section className="bg-light-surface border-b border-light-outline-variant py-gutter-lg sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
          <div
            role="tablist"
            aria-label="Furniture Categories"
            className="flex flex-wrap items-center gap-gutter-xs"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectCategory(tab.id)}
                  className={`px-gutter-md py-2 rounded-sm font-label text-label-md uppercase tracking-wider transition-colors duration-150 ease-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container text-light-on-surface-variant hover:bg-light-surface-container-high'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="w-full lg:w-80">
            <label className="relative flex items-center">
              <span className="sr-only">Search furniture catalogue</span>
              <Search
                aria-hidden="true"
                className="w-4 h-4 absolute left-3 text-light-on-surface-variant pointer-events-none"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search sofa, teak, cane, desk..."
                className="w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm pl-10 pr-gutter-md py-2 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              />
            </label>
          </div>
        </div>
      </section>

      {/* Catalogue Grid */}
      <section className="max-w-7xl mx-auto px-gutter-lg py-section-md">
        <div className="flex items-center justify-between mb-gutter-lg">
          <h2 className="font-label text-label-md text-light-on-surface-variant tabular-nums">
            {activeCategoryInfo
              ? `${activeCategoryInfo.title.toUpperCase()} — SHOWING ${filteredItems.length} ${filteredItems.length === 1 ? 'DESIGN' : 'DESIGNS'}`
              : `ALL FURNITURE DESIGNS — SHOWING ${filteredItems.length} ${filteredItems.length === 1 ? 'DESIGN' : 'DESIGNS'}`}
          </h2>
          {isFiltered && (
            <button
              type="button"
              onClick={resetAll}
              className="font-label text-label-md uppercase tracking-wider text-light-secondary hover:underline cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>

        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-xl items-stretch">
            {filteredItems.map((item) => (
              <ProductCard key={item.slug} item={item} />
            ))}
          </div>
        ) : (
          <div className="bg-light-surface-container-low border border-light-outline-variant rounded-sm p-section-md text-center flex flex-col items-center gap-gutter-md">
            <SearchX
              className="w-12 h-12 text-light-on-surface-variant"
              aria-hidden="true"
            />
            <h2 className="font-headline text-headline-md text-light-on-surface">
              No furniture designs match your search
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
              Try searching for a material like &ldquo;Burma Teak&rdquo;, &ldquo;Walnut&rdquo;, or
              &ldquo;Bouclé&rdquo;, or clear your category filter.
            </p>
            <button
              type="button"
              onClick={resetAll}
              className="bg-light-primary text-light-on-primary px-gutter-lg py-2.5 rounded-sm font-body text-label-lg uppercase tracking-widest hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              Show All Collections
            </button>
          </div>
        )}
      </section>
    </>
  );
}
