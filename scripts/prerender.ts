import fs from 'fs';
import path from 'path';
import {
  BLOG_ARTICLES,
  CATEGORIES,
  DESIGN_PROCESS_STEPS,
  FURNITURE_CATALOGUE,
  LOCAL_IMAGES,
  TESTIMONIALS,
} from '../src/data/catalogue.ts';
import {
  BLOG_SEO,
  CATEGORY_SEO,
  FURNITURE_SEO,
  STATIC_PAGE_SEO,
  type SeoEntry,
} from '../src/data/seo.ts';

const DEFAULT_ORIGIN =
  'https://ais-pre-oeyui2obmmlnjclnp7xlg7-605547746111.asia-east1.run.app';

const rawOrigin =
  process.env.SITE_URL ||
  process.env.VITE_SITE_URL ||
  process.env.VERCEL_PROJECT_PRODUCTION_URL ||
  process.env.VERCEL_URL ||
  DEFAULT_ORIGIN;

const ORIGIN = (
  rawOrigin.startsWith('http://') || rawOrigin.startsWith('https://')
    ? rawOrigin
    : `https://${rawOrigin}`
).replace(/\/+$/, '');

const distDir = path.resolve(process.cwd(), 'dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  throw new Error('dist/index.html not found. Run vite build before prerendering.');
}

const baseTemplate = fs.readFileSync(templatePath, 'utf8');

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function toAbsoluteImageUrl(src: string): string {
  if (src.startsWith('http://') || src.startsWith('https://')) {
    return src;
  }
  return `${ORIGIN}${src.startsWith('/') ? src : `/${src}`}`;
}

function renderNav(): string {
  return `
    <header class="border-b border-light-outline-variant bg-light-surface">
      <nav aria-label="Primary Navigation" class="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-6">
        <a href="/" class="font-headline text-2xl text-light-primary">CASAORA</a>
        <div class="flex flex-wrap items-center gap-6 font-body text-sm">
          <a href="/">Home</a>
          <a href="/collections">Collections</a>
          <a href="/about">About</a>
          <a href="/blogs">Blogs</a>
          <a href="/contact">Contact</a>
        </div>
      </nav>
    </header>
  `;
}

function renderFooter(): string {
  const categoryLinks = CATEGORIES.map(
    (c) => `<li><a href="/collections/${escapeHtml(c.id)}">${escapeHtml(c.title)}</a></li>`
  ).join('');
  return `
    <footer class="bg-light-primary text-light-on-primary mt-12">
      <div class="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <p class="font-headline text-xl">CASAORA</p>
          <p>Handcrafted solid wood furniture made to order in Nashik, Maharashtra, India.</p>
        </div>
        <ul>${categoryLinks}</ul>
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/about">About CASAORA</a></li>
          <li><a href="/blogs">Furniture Buying Guides</a></li>
          <li><a href="/contact">Contact &amp; Enquiry</a></li>
        </ul>
      </div>
    </footer>
  `;
}

const IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  '/src/assets/images/aarav-lounge-sofa-burma-teak-boucle.webp': { width: 1000, height: 747 },
  '/src/assets/images/alibaug-coastal-teak-verandah-terrace.webp': { width: 1000, height: 747 },
  '/src/assets/images/bengaluru-white-oak-home-study.webp': { width: 1000, height: 747 },
  '/src/assets/images/burma-teak-living-room-sofa.webp': { width: 1280, height: 714 },
  '/src/assets/images/kaveri-cane-armchair-solid-teak.webp': { width: 1000, height: 747 },
  '/src/assets/images/mumbai-luxury-curved-velvet-salon.webp': { width: 1200, height: 670 },
  '/src/assets/images/nashik-carpenter-teak-joinery-workshop.webp': { width: 1200, height: 670 },
  '/src/assets/images/nashik-walnut-minimalist-bedroom-suite.webp': { width: 1000, height: 747 },
  '/src/assets/images/pune-solid-burma-teak-dining-room.webp': { width: 1000, height: 747 },
  '/src/assets/images/sahyadri-solid-burma-teak-dining-table.webp': { width: 1000, height: 747 },
  '/src/assets/images/sofa-upholstery-swatches-floor-plan.webp': { width: 1200, height: 670 },
  '/src/assets/images/vana-platform-bed-walnut-cane-headboard.webp': { width: 1000, height: 747 },
};

function renderPageHtml(
  seo: SeoEntry,
  imageSrc: string,
  imageAlt: string,
  mainHtml: string
): string {
  const canonicalUrl = `${ORIGIN}${seo.url}`;
  const ogImageUrl = toAbsoluteImageUrl(imageSrc);
  const dims = IMAGE_DIMENSIONS[imageSrc] || { width: 1280, height: 714 };

  // Rewrite any default origin occurrences (including JSON-LD @id, url, logo, image)
  let html = baseTemplate.replaceAll(DEFAULT_ORIGIN, ORIGIN);
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(seo.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${escapeHtml(seo.description)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"[\s\S]*?\/>/,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"[\s\S]*?\/>/,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"[\s\S]*?\/>/,
    `<meta property="og:type" content="${escapeHtml(seo.ogType || 'website')}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/,
    `<meta property="og:title" content="${escapeHtml(seo.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${escapeHtml(seo.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"[\s\S]*?\/>/,
    `<meta property="og:image" content="${escapeHtml(ogImageUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image:width"[\s\S]*?\/>/,
    `<meta property="og:image:width" content="${dims.width}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image:height"[\s\S]*?\/>/,
    `<meta property="og:image:height" content="${dims.height}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image:alt"[\s\S]*?\/>/,
    `<meta property="og:image:alt" content="${escapeHtml(imageAlt)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/,
    `<meta name="twitter:title" content="${escapeHtml(seo.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${escapeHtml(seo.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"[\s\S]*?\/>/,
    `<meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image:alt"[\s\S]*?\/>/,
    `<meta name="twitter:image:alt" content="${escapeHtml(imageAlt)}" />`
  );

  const shell = `<div id="root">${renderNav()}<main class="max-w-7xl mx-auto px-6 py-12">${mainHtml}</main>${renderFooter()}</div>`;
  return html.replace('<div id="root"></div>', shell);
}

function writeRouteHtml(routePath: string, html: string): void {
  if (routePath === '/') {
    fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf8');
    return;
  }
  const cleanRel = routePath.replace(/^\/+/, '');
  const outPath = path.join(distDir, `${cleanRel}.html`);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, 'utf8');
}

const allRoutes: string[] = [];

// 1. Home
{
  const featured = FURNITURE_CATALOGUE.filter((item) => item.featured);
  const body = `
    <section>
      <h1>Solid Wood Furniture Designed for Living</h1>
      <p>Heirloom solid-timber furniture proportioned for contemporary Indian homes. Crafted to order in our Nashik workshop from kiln-dried Burma teak, American walnut, white oak, and natural rattan cane.</p>
      <p><a href="/collections">Solid Wood Collections</a> · <a href="/contact">Custom Quote Enquiry</a></p>
    </section>
    <section>
      <h2>What makes CASAORA solid wood furniture different?</h2>
      <p>Founded as a bespoke furniture studio in Nashik, Maharashtra, CASAORA builds furniture meant to outlast trends. We pair <a href="/blogs/solid-wood-vs-engineered-wood">kiln-dried Burma teak</a>, American walnut, and natural cane with tactile Belgian linens—creating calm, enduring rooms rather than seasonal inventory.</p>
      <p><a href="/about">About Our Nashik Atelier</a></p>
    </section>
    <section>
      <h2>Featured Solid Wood Furniture Collections</h2>
      <ul>
        ${CATEGORIES.map(
          (cat) =>
            `<li><h3><a href="/collections/${escapeHtml(cat.id)}">${escapeHtml(cat.title)}</a></h3><p>${escapeHtml(cat.description)}</p></li>`
        ).join('')}
      </ul>
    </section>
    <section>
      <h2>Signature Handcrafted Furniture Designs</h2>
      <ul>
        ${featured
          .map(
            (item) =>
              `<li><h3><a href="/furniture/${escapeHtml(item.slug)}">${escapeHtml(item.name)}</a></h3><p>${escapeHtml(item.shortDesc)} Dimensions: ${escapeHtml(item.dimensions)}.</p></li>`
          )
          .join('')}
      </ul>
      <p><a href="/collections">Browse All 18 Furniture Designs</a></p>
    </section>
    <section>
      <h2>Why do homeowners choose our solid wood furniture?</h2>
      <h3>Kiln-Dried Hardwoods</h3>
      <p>Every timber plank is seasoned to 10–12% moisture to prevent warping across Indian monsoons.</p>
      <h3>Mortise &amp; Tenon Joinery</h3>
      <p>Traditional interlocking timber joints reinforced for decades of silent structural stability.</p>
      <h3>Bespoke Finishes</h3>
      <p>Custom dimensions, wood stains, and performance upholstery tailored to your interior palette.</p>
      <h3>10-Year Structural Care</h3>
      <p>Backed by our Nashik workshop warranty and dedicated annual timber conditioning guidance.</p>
    </section>
    <section>
      <h2>How does our bespoke furniture design process work?</h2>
      <ol>
        ${DESIGN_PROCESS_STEPS.map(
          (s) => `<li><h3>${escapeHtml(s.title)}</h3><p>${escapeHtml(s.desc)}</p></li>`
        ).join('')}
      </ol>
    </section>
    <section>
      <h2>What do architects and homeowners say about CASAORA?</h2>
      ${TESTIMONIALS.map(
        (t) =>
          `<blockquote><p>${escapeHtml(t.quote)}</p><footer>${escapeHtml(t.name)}, ${escapeHtml(t.location)}</footer></blockquote>`
      ).join('')}
    </section>
    <section>
      <h2>Guides on Solid Wood Craft, Timber &amp; Living</h2>
      <ul>
        ${BLOG_ARTICLES.map(
          (b) =>
            `<li><h3><a href="${escapeHtml(b.route)}">${escapeHtml(b.title)}</a></h3><p>${escapeHtml(b.homeExcerpt)}</p></li>`
        ).join('')}
      </ul>
      <p><a href="/blogs">Furniture Buying Guides</a></p>
    </section>
    <section>
      <h2>Planning a room or custom solid wood piece?</h2>
      <p>Share your requirements with our Nashik design team for bespoke dimensions, timber finish samples, and a tailored quotation. <a href="/contact">Request Custom Furniture Quote</a>.</p>
    </section>
  `;
  writeRouteHtml(
    '/',
    renderPageHtml(
      STATIC_PAGE_SEO.home,
      LOCAL_IMAGES.heroLiving,
      'CASAORA architectural living room featuring solid Burma teak and oatmeal bouclé sofa',
      body
    )
  );
  allRoutes.push('/');
}

// 2. Collections index
{
  const body = `
    <h1>Solid Wood Furniture Collections</h1>
    <p>Explore eighteen signature designs across six architectural categories crafted to order in our Nashik workshop. Compare timbers in our <a href="/blogs/solid-wood-vs-engineered-wood">solid wood guide</a> or <a href="/contact">request a bespoke quotation</a>.</p>
    <h2>ALL FURNITURE DESIGNS — SHOWING ${FURNITURE_CATALOGUE.length} DESIGNS</h2>
    <ul>
      ${FURNITURE_CATALOGUE.map(
        (item) =>
          `<li><h3><a href="/furniture/${escapeHtml(item.slug)}">${escapeHtml(item.name)}</a></h3><p>${escapeHtml(item.categoryLabel)} — ${escapeHtml(item.shortDesc)} Materials: ${escapeHtml(item.materials)}. Dimensions: ${escapeHtml(item.dimensions)}.</p></li>`
      ).join('')}
    </ul>
  `;
  writeRouteHtml(
    '/collections',
    renderPageHtml(
      STATIC_PAGE_SEO.collections,
      LOCAL_IMAGES.heroLiving,
      'CASAORA solid wood furniture collections',
      body
    )
  );
  allRoutes.push('/collections');
}

// 3. About
{
  const body = `
    <h1>About CASAORA: Handcrafted Solid Wood Furniture Studio</h1>
    <p>CASAORA began in Nashik, Maharashtra with a straightforward conviction: Indian homes deserve furniture built with the structural honesty of heirloom joinery and the quiet restraint of contemporary architecture.</p>
    <h2>What is CASAORA’s furniture design philosophy?</h2>
    <p>We do not manufacture fast, disposable furniture or stock crowded warehouses. Every sofa, dining table, and bed in the <a href="/collections">CASAORA catalogue</a> is made to order—allowing our artisans to honour timber grain, proportion, and tactile comfort without compromise.</p>
    <p>By operating strictly as a design catalogue and consultation studio, we give homeowners and interior architects the freedom to refine dimensions, timber oils, and upholstery weaves before a single plank is cut.</p>
    <h2>How do we craft heirloom joinery that lasts?</h2>
    <p>Inside our Nashik workshop, third-generation carpenters pair traditional mortise-and-tenon, bridle, and dovetail joinery with precision CNC calibration. All surfaces are hand-sanded through five progressive grits and sealed with zero-VOC European hardwax oils, preserving the warm, open-pore tactility of <a href="/blogs/solid-wood-vs-engineered-wood">Burma teak, American walnut, and white oak</a>.</p>
    <h2>Why is our solid wood furniture built for India?</h2>
    <h3>Precision Kiln Seasoning</h3>
    <p>Every timber batch is kiln-dried to 10–12% moisture to resist monsoon humidity swells and dry summer shrinkage across coastal and inland India.</p>
    <h3>Performance Upholstery</h3>
    <p>Our bouclé, Belgian linen, and cotton-velvet textiles pass 45,000+ Martindale abrasion rubs for everyday family living.</p>
    <h3>Commitment to Clients</h3>
    <p>Every piece carries a 10-year structural joinery guarantee and lifetime timber re-conditioning guidance from our atelier.</p>
    <h2>Ready to start a custom furniture conversation?</h2>
    <p>Explore our <a href="/collections">Solid Wood Collections</a> or <a href="/contact">Contact Nashik Atelier</a> to book a consultation in Nashik or over video call.</p>
  `;
  writeRouteHtml(
    '/about',
    renderPageHtml(
      STATIC_PAGE_SEO.about,
      LOCAL_IMAGES.craftWorkshop,
      'CASAORA furniture maker inspecting mortise-and-tenon Burma teak joinery inside the Nashik workshop',
      body
    )
  );
  allRoutes.push('/about');
}

// 4. Blogs index
{
  const body = `
    <h1>Furniture Buying Guides &amp; Interior Design Journal</h1>
    <p>In-depth architectural guides on timber selection, living room proportions, and contemporary Indian residential design.</p>
    ${BLOG_ARTICLES.map(
      (post) =>
        `<article><h2><a href="${escapeHtml(post.route)}">${escapeHtml(post.title)}</a></h2><p>${escapeHtml(post.category)} · ${escapeHtml(post.readTime)} · By ${escapeHtml(post.author)} (${escapeHtml(post.publishedDate)})</p><p>${escapeHtml(post.excerpt)}</p></article>`
    ).join('')}
  `;
  writeRouteHtml(
    '/blogs',
    renderPageHtml(
      STATIC_PAGE_SEO.blogs,
      LOCAL_IMAGES.sofaSwatches,
      'CASAORA furniture buying guides and interior design journal',
      body
    )
  );
  allRoutes.push('/blogs');
}

// 5. Contact
{
  const body = `
    <h1>Contact CASAORA for Custom Furniture Enquiries</h1>
    <p>Request custom dimensions, <a href="/blogs/solid-wood-vs-engineered-wood">timber finish samples</a>, or a bespoke quotation from our <a href="/about">Nashik atelier</a>.</p>
    <h2>How do you request a custom furniture quote?</h2>
    <p>Share your full name, email address, phone number, furniture category, preferred piece from our <a href="/collections">furniture collections</a>, room dimensions, and delivery city. Our design specialists respond within one business day with material options and lead times.</p>
    <h2>Where can you reach our Nashik atelier?</h2>
    <p>Email: <a href="mailto:hello@casaora.in">hello@casaora.in</a> · Phone: <a href="tel:+919876543210">+91 98765 43210</a> · Address: Gangapur Road Design District, Nashik, Maharashtra 422013, India. Open Mon–Sat, 10:00 AM – 7:00 PM IST.</p>
    <h3>CASAORA Nashik Atelier</h3>
    <p>Book a private consultation in Nashik or over video call to inspect solid Burma teak, American walnut, white oak, and upholstery swatch books.</p>
  `;
  writeRouteHtml(
    '/contact',
    renderPageHtml(
      STATIC_PAGE_SEO.contact,
      LOCAL_IMAGES.heroLiving,
      'CASAORA Nashik furniture atelier consultation studio',
      body
    )
  );
  allRoutes.push('/contact');
}

// 6. Category pages (6)
for (const cat of CATEGORIES) {
  const seo = CATEGORY_SEO[cat.id];
  const items = FURNITURE_CATALOGUE.filter((f) => f.category === cat.id);
  const body = `
    <h1>${escapeHtml(cat.title)}</h1>
    <p>What defines our ${escapeHtml(cat.title.toLowerCase())}? ${escapeHtml(cat.description)} Each piece is crafted to order in our <a href="/about">Nashik workshop</a>—browse <a href="/collections">all furniture collections</a> or <a href="/contact">request a custom quote</a>.</p>
    <h2>${escapeHtml(cat.title.toUpperCase())} — SHOWING ${items.length} DESIGNS</h2>
    <ul>
      ${items
        .map(
          (item) =>
            `<li><h3><a href="/furniture/${escapeHtml(item.slug)}">${escapeHtml(item.name)}</a></h3><p>${escapeHtml(item.longDesc)}</p><p>Materials: ${escapeHtml(item.materials)}. Finishes: ${escapeHtml(item.finishes)}. Dimensions: ${escapeHtml(item.dimensionsDetail)}.</p></li>`
        )
        .join('')}
    </ul>
  `;
  writeRouteHtml(
    seo.url,
    renderPageHtml(seo, cat.fallbackImage, `${cat.title} — ${cat.description}`, body)
  );
  allRoutes.push(seo.url);
}

// 7. Blog detail pages (3)
for (const post of BLOG_ARTICLES) {
  const seo = BLOG_SEO[post.slug];
  const related = BLOG_ARTICLES.filter((b) => b.slug !== post.slug);
  const body = `
    <article>
      <p><a href="/blogs">FURNITURE GUIDES</a> / ${escapeHtml(post.category)} · ${escapeHtml(post.readTime)}</p>
      <h1>${escapeHtml(post.title)}</h1>
      <p>By ${escapeHtml(post.author)}, ${escapeHtml(post.authorRole)} · Published ${escapeHtml(post.publishedDate)}</p>
      <p>${escapeHtml(post.excerpt)}</p>
      <p>${escapeHtml(post.caption)}</p>
      <h2>Overview &amp; Key Recommendations</h2>
      <p>This architectural guide from the CASAORA Nashik atelier walks homeowners and interior architects through practical material specifications, room clearances, Indian climate seasoning, and long-term care.</p>
      <h2>Related Articles</h2>
      <ul>
        ${related
          .map(
            (rel) =>
              `<li><h3><a href="${escapeHtml(rel.route)}">${escapeHtml(rel.title)}</a></h3><p>${escapeHtml(rel.homeExcerpt)}</p></li>`
          )
          .join('')}
      </ul>
      <p><a href="/collections">Explore All Collections</a> · <a href="/contact">Request Consultation</a></p>
    </article>
  `;
  writeRouteHtml(seo.url, renderPageHtml(seo, post.fallbackImage, post.imageAlt, body));
  allRoutes.push(seo.url);
}

// 8. Furniture detail pages (18)
for (const item of FURNITURE_CATALOGUE) {
  const seo = FURNITURE_SEO[item.slug];
  const related = item.related
    .map((rSlug) => FURNITURE_CATALOGUE.find((f) => f.slug === rSlug))
    .filter((f): f is NonNullable<typeof f> => Boolean(f));
  const body = `
    <nav aria-label="Breadcrumb"><a href="/collections">Collections</a> / <a href="/collections/${escapeHtml(item.category)}">${escapeHtml(item.categoryLabel)}</a> / ${escapeHtml(item.name)}</nav>
    <h1>${escapeHtml(item.name)}</h1>
    <p>${escapeHtml(item.longDesc)}</p>
    <p>Materials &amp; Finish: ${escapeHtml(item.materialDetail)}. Available colours: ${escapeHtml(item.colours.join(', '))}. Dimensions: ${escapeHtml(item.dimensionsDetail)}.</p>
    <p>Crafted to order in 4–6 weeks at our <a href="/about">Nashik atelier</a>. <a href="/contact">Enquire About This Design</a> for custom dimensions and fabric swatches.</p>
    <h2>What are the specifications of the ${escapeHtml(item.name)}?</h2>
    <ul>${item.specs.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul>
    <h2>How should you care for the ${escapeHtml(item.name)}?</h2>
    <ul>${item.care.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}</ul>
    <h2>Which designs pair well with the ${escapeHtml(item.name)}?</h2>
    <ul>
      ${related
        .map(
          (rel) =>
            `<li><h3><a href="/furniture/${escapeHtml(rel.slug)}">${escapeHtml(rel.name)}</a></h3><p>${escapeHtml(rel.shortDesc)}</p></li>`
        )
        .join('')}
    </ul>
  `;
  writeRouteHtml(
    seo.url,
    renderPageHtml(seo, item.fallbackImg, `${item.name} in ${item.materials} — ${item.shortDesc}`, body)
  );
  allRoutes.push(seo.url);
}

// Keep dist/sitemap.xml and dist/robots.txt perfectly synced to all 32 routes and live origin
const today = '2026-12-21';
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes
  .map((route) => {
    const priority = route === '/' ? '1.0' : route.split('/').length <= 2 ? '0.8' : '0.7';
    const changefreq = route === '/' ? 'weekly' : 'monthly';
    return `  <url>
    <loc>${ORIGIN}${route}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
  })
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${ORIGIN}/sitemap.xml
`;
fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');

console.log(`Prerendered ${allRoutes.length} static SEO pages + sitemap.xml + robots.txt for ${ORIGIN}`);
