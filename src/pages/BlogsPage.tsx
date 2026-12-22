import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BLOG_ARTICLES, LOCAL_IMAGES } from '../data/catalogue';
import { SafeImage } from '../components/SafeImage';
import { STATIC_PAGE_SEO } from '../data/seo';
import { usePageSeo } from '../utils/seo';

export function BlogsPage() {
  usePageSeo({
    path: STATIC_PAGE_SEO.blogs.url,
    title: STATIC_PAGE_SEO.blogs.title,
    description: STATIC_PAGE_SEO.blogs.description,
    ogType: STATIC_PAGE_SEO.blogs.ogType,
    image: LOCAL_IMAGES.heroLiving,
  });

  return (
    <>
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-section-md">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
            The CASAORA Journal
          </span>
          <h1 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">
            Furniture Buying Guides &amp; Interior Design Journal
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl">
            In-depth architectural guides on timber selection, living room proportions, and
            contemporary Indian residential design.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-gutter-lg py-section-lg flex flex-col gap-gutter-xl">
        {BLOG_ARTICLES.map((post) => (
          <article
            key={post.slug}
            className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          >
            <Link
              to={post.route}
              aria-label={`Read ${post.title}`}
              className="lg:col-span-5 aspect-[16/10] lg:aspect-auto bg-light-surface-container overflow-hidden block"
            >
              <SafeImage
                src={post.image}
                fallbackSrc={post.fallbackImage}
                alt={post.imageAlt}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 ease-image-hover"
              />
            </Link>
            <div className="lg:col-span-7 p-gutter-xl flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex flex-wrap items-center gap-gutter-md font-label text-label-md text-light-secondary">
                  <span>{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.readTime}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-light-on-surface-variant">
                    By {post.author} · {post.publishedDate}
                  </span>
                </div>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                  <Link to={post.route} className="hover:text-light-primary transition-colors">
                    {post.title}
                  </Link>
                </h2>
                <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                  {post.excerpt}
                </p>
              </div>
              <div>
                <Link
                  to={post.route}
                  className="inline-flex items-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-lg py-3 rounded-sm font-body text-label-lg uppercase tracking-widest hover:bg-light-primary-container transition-colors duration-150 ease-state-change whitespace-nowrap"
                >
                  <span>
                    {post.slug === 'how-to-choose-the-perfect-sofa'
                      ? 'Read Sofa Buying Guide'
                      : post.slug === 'modern-furniture-trends-india'
                      ? 'Read India Trends Guide'
                      : 'Read Wood Comparison Guide'}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
