import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BLOG_ARTICLES, LOCAL_IMAGES, STITCH_IMAGES } from '../data/catalogue';
import { SafeImage } from '../components/SafeImage';
import { BLOG_SEO } from '../data/seo';
import { usePageSeo } from '../utils/seo';

export function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();

  const article =
    BLOG_ARTICLES.find((b) => b.slug === slug) || BLOG_ARTICLES[0];

  const seo = BLOG_SEO[article.slug] || {
    url: `/blogs/${article.slug}`,
    title: `${article.title} | CASAORA Journal`,
    description: article.excerpt,
    ogType: 'article' as const,
  };

  usePageSeo({
    path: seo.url,
    title: seo.title,
    description: seo.description,
    ogType: 'article',
    image: article.image,
  });

  const related = BLOG_ARTICLES.filter((b) => b.slug !== article.slug);

  const getToc = () => {
    if (article.slug === 'how-to-choose-the-perfect-sofa') {
      return [
        { id: 'room-measurements', label: '1. How should you measure your living room?' },
        { id: 'sofa-styles', label: '2. Choosing the Right Sofa Silhouette & Size' },
        { id: 'frame-materials', label: '3. Which frame materials and joinery last longest?' },
        { id: 'upholstery-colours', label: '4. How to choose upholstery weaves and colours' },
        { id: 'comfort-ergonomics', label: '5. What seat depth feels most comfortable?' },
        { id: 'common-mistakes', label: '6. Five Common Mistakes Homeowners Make' },
        { id: 'maintenance', label: '7. How do you maintain a solid wood sofa?' },
        { id: 'faqs', label: '8. Frequently Asked Questions' },
      ];
    }
    if (article.slug === 'modern-furniture-trends-india') {
      return [
        { id: 'trend-1', label: '1. Why is warm minimalism replacing sterile white?' },
        { id: 'trend-2', label: '2. Natural Wood & Hand-Woven Cane Revival' },
        { id: 'trend-3', label: '3. Multifunctional Furniture for Hybrid Living' },
        { id: 'trend-4', label: '4. Earthy Neutral Interiors & Tactile Stone' },
        { id: 'trend-5', label: '5. Sustainable, Made-to-Order Heirloom Craft' },
        { id: 'styling-tips', label: '6. How can you style a modern Indian home?' },
        { id: 'faqs', label: '7. Frequently Asked Questions' },
      ];
    }
    return [
      { id: 'solid-wood', label: '1. What is solid wood furniture?' },
      { id: 'plywood', label: '2. Plywood: Commercial MR vs. BWR Grade' },
      { id: 'mdf', label: '3. MDF & HDHMR: Smooth Surfaces, Lower Load' },
      { id: 'particleboard', label: '4. Particleboard: Where Does It Fall Short?' },
      { id: 'comparison', label: '5. How do wood types compare on durability?' },
      { id: 'applications', label: '6. Which wood material belongs in each room?' },
      { id: 'faqs', label: '7. Frequently Asked Questions' },
    ];
  };

  return (
    <article className="max-w-5xl mx-auto px-gutter-lg py-section-md">
      <header className="flex flex-col gap-gutter-md pb-gutter-xl border-b border-light-outline-variant">
        <div className="flex flex-wrap items-center gap-gutter-sm font-label text-label-md text-light-secondary">
          <Link to="/blogs" className="hover:underline">
            FURNITURE GUIDES
          </Link>
          <span aria-hidden="true">/</span>
          <span>{article.category}</span>
          <span aria-hidden="true">·</span>
          <span>{article.readTime}</span>
        </div>

        <h1 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
          {article.title}
        </h1>

        <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-3xl">
          {article.slug === 'how-to-choose-the-perfect-sofa' &&
            'A sofa is rarely an impulse decision—it anchors the circulation, acoustics, and daily rhythm of an Indian living room for a decade or more. Here is our atelier’s complete architectural guide to proportions, joinery, upholstery, and avoiding costly sizing mistakes.'}
          {article.slug === 'modern-furniture-trends-india' &&
            'Indian residential design has moved decisively past ornate, heavy carving and sterile gloss laminates. Across Mumbai, Pune, Bengaluru, and Hyderabad, homeowners are embracing calm, tactile spaces rooted in natural timber, climate-smart craft, and adaptable layouts.'}
          {article.slug === 'solid-wood-vs-engineered-wood' &&
            'Every furniture buyer eventually faces the timber question: is solid wood always superior, or do engineered boards like plywood and MDF have a legitimate place in a well-built home? Here is an unvarnished workshop breakdown of strength, moisture behaviour, and where each material belongs.'}
        </p>

        <div className="flex flex-wrap items-center gap-gutter-lg pt-gutter-xs font-body text-body-sm text-light-on-surface-variant">
          <span>
            <strong className="text-light-on-surface">Author:</strong> {article.author},{' '}
            {article.authorRole}
          </span>
          <span>
            <strong className="text-light-on-surface">Published:</strong> {article.publishedDate}
          </span>
          <span>
            <strong className="text-light-on-surface">Reading Time:</strong>{' '}
            {article.readTime.toLowerCase()}
          </span>
        </div>
      </header>

      {/* Featured Image */}
      <figure className="my-gutter-xl">
        <div className="aspect-[16/9] overflow-hidden rounded-sm border border-light-outline-variant bg-light-surface-container">
          <SafeImage
            src={article.image}
            fallbackSrc={article.fallbackImage}
            alt={article.imageAlt}
            title={article.title}
            className="w-full h-full object-cover"
            loading="eager"
          />
        </div>
        <figcaption className="font-label text-label-md text-light-on-surface-variant mt-gutter-sm">
          {article.caption}
        </figcaption>
      </figure>

      {/* Table of Contents + Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <aside className="lg:col-span-4 lg:sticky lg:top-28 bg-light-surface-container-low border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-sm text-light-on-surface">
            Table of Contents
          </h2>
          <nav
            aria-label="Table of Contents"
            className="flex flex-col gap-2 font-body text-body-sm text-light-on-surface-variant"
          >
            {getToc().map((entry) => (
              <a
                key={entry.id}
                href={`#${entry.id}`}
                className="hover:text-light-primary transition-colors"
              >
                {entry.label}
              </a>
            ))}
          </nav>
        </aside>

        <div className="lg:col-span-8 flex flex-col gap-gutter-lg font-body text-body-lg text-light-on-surface leading-relaxed">
          {article.slug === 'how-to-choose-the-perfect-sofa' && <SofaGuideBody />}
          {article.slug === 'modern-furniture-trends-india' && <IndianTrendsBody />}
          {article.slug === 'solid-wood-vs-engineered-wood' && <WoodGuideBody />}

          {/* Related Articles */}
          <section className="pt-gutter-xl border-t border-light-outline-variant flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Related Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  to={rel.route}
                  className="bg-light-surface-container-low border border-light-outline-variant rounded-sm p-gutter-md hover:border-light-primary transition-colors flex flex-col justify-between gap-2"
                >
                  <div>
                    <span className="font-label text-label-md text-light-secondary">
                      {rel.category} · {rel.readTime}
                    </span>
                    <h3 className="font-headline text-headline-sm text-light-on-surface mt-1">
                      {rel.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 font-label text-label-md text-light-primary">
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}

function SofaGuideBody() {
  return (
    <>
      <section id="room-measurements" className="flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-lg text-light-on-surface">
          1. How should you measure your living room before buying a sofa?
        </h2>
        <p className="text-pretty">
          The single most reliable rule in residential space planning is that a sofa must serve the
          circulation of a room, never obstruct it. Before you compare fabrics or leg profiles, take
          a steel tape measure to your living room and record three numbers: the total wall length
          where the sofa will sit, the clear walking path around it, and the narrowest doorway or
          elevator opening on the delivery route.
        </p>
        <h3 className="font-headline text-headline-md text-light-on-surface">
          The Two-Thirds Wall Rule and Walkway Clearances
        </h3>
        <p className="text-pretty">
          Ideally, a primary sofa should span roughly two-thirds of the wall or rug width behind it.
          For a standard 12-foot (365 cm) living room wall, a three-seater measuring 210 to 230 cm
          leaves balanced breathing room on either side for a floor lamp or side table. Maintain at
          least 75 to 90 cm of unobstructed walking clearance along primary pathways, and keep 40 to
          45 cm between the front edge of the sofa and your coffee table so guests can step through
          comfortably without grazing their shins.
        </p>
        <div className="bg-light-surface-container-low border border-light-outline-variant rounded-sm p-gutter-md text-body-md">
          <strong>Practical Example:</strong> In a 14 × 18 ft urban apartment living room in Pune or
          Bengaluru, pairing a 220 cm three-seater with two airy{' '}
          <Link
            to="/furniture/kaveri-cane-armchair"
            className="underline decoration-light-outline-variant underline-offset-4 hover:text-light-primary hover:decoration-light-primary transition-colors"
          >
            cane armchairs
          </Link>
          —rather than forcing
          a bulky L-shaped sectional—preserves sightlines to the balcony and keeps conversation
          effortless.
        </div>
      </section>

      <section
        id="sofa-styles"
        className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant"
      >
        <h2 className="font-headline text-headline-lg text-light-on-surface">
          2. Choosing the Right Sofa Silhouette &amp; Size
        </h2>
        <p className="text-pretty">
          Sofa styles fall into four architectural families, each suited to a different household
          rhythm. Understanding how each silhouette behaves visually helps you match the piece to
          your ceiling height and daylight.
        </p>
        <h3 className="font-headline text-headline-md text-light-on-surface">
          Plinth &amp; Raised-Leg Mid-Century Sofas
        </h3>
        <p className="text-pretty">
          Sofas elevated on tapered solid-teak legs allow light and floor tiles to pass continuously
          underneath. This visual lightness makes compact rooms feel noticeably larger and
          simplifies daily floor sweeping—a practical advantage in dusty Indian cities.
        </p>
        <h3 className="font-headline text-headline-md text-light-on-surface">
          Low-Slung Lounge &amp; Sectional Sofas
        </h3>
        <p className="text-pretty">
          With deeper seats (95 to 105 cm) and lower backrests (74 to 78 cm), lounge sofas invite
          weekend reading and family movie nights. If you host large gatherings, an L-shaped
          sectional or modular chaise anchors open-plan living-dining layouts without needing extra
          accent chairs.
        </p>
      </section>

      <section
        id="frame-materials"
        className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant"
      >
        <h2 className="font-headline text-headline-lg text-light-on-surface">
          3. Which frame materials and joinery last longest?
        </h2>
        <p className="text-pretty">
          Upholstery can be replaced in eight years; a weak frame cannot. Inside a poorly built
          sofa, stapled softwood or particleboard rails loosen within two monsoon seasons, leading
          to creaking joints and sagging seat decks.
        </p>
        <p className="text-pretty">
          Always specify{' '}
          <Link
            to="/blogs/solid-wood-vs-engineered-wood"
            className="font-bold underline decoration-light-outline-variant underline-offset-4 hover:text-light-primary hover:decoration-light-primary transition-colors"
          >
            kiln-dried hardwood
          </Link>
          —such as seasoned Burma teak, Indian
          rosewood (sheesham), or white oak—dried to 10–12% moisture content. At CASAORA, structural
          corners are locked with mortise-and-tenon joinery and corner blocks rather than nails
          alone, ensuring silent stability even under heavy daily use.
        </p>
      </section>

      <figure className="my-gutter-md">
        <div className="aspect-[16/9] overflow-hidden rounded-sm border border-light-outline-variant bg-light-surface-container">
          <SafeImage
            src={LOCAL_IMAGES.heroLiving}
            alt="Sunlit Indian living room pairing an oatmeal bouclé sofa with a honed travertine coffee table"
            className="w-full h-full object-cover"
          />
        </div>
        <figcaption className="font-label text-label-md text-light-on-surface-variant mt-gutter-sm">
          Warm oatmeal upholstery paired with travertine stone and indoor greenery creates a calm,
          timeless focal point.
        </figcaption>
      </figure>

      <section
        id="upholstery-colours"
        className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant"
      >
        <h2 className="font-headline text-headline-lg text-light-on-surface">
          4. How to choose upholstery weaves and colours
        </h2>
        <p className="text-pretty">
          India’s tropical heat and humidity reward breathable natural-blend fabrics. When evaluating
          fabric swatches, ask for the <strong>Martindale rub count</strong>—a laboratory measure of
          abrasion resistance. For a family living room, aim for 35,000 rubs or higher.
        </p>
        <ul className="list-disc pl-6 flex flex-col gap-2 text-body-md text-light-on-surface-variant">
          <li>
            <strong>Belgian Bouclé &amp; Textured Linen Blends:</strong> Tactile, breathable, and
            forgiving of minor creases. Ideal in oatmeal, warm sand, or stone grey.
          </li>
          <li>
            <strong>Performance Cotton Velvet:</strong> Adds depth and quiet luxury in formal
            salons, especially in deep forest green, burnished ochre, or terracotta.
          </li>
          <li>
            <strong>Full-Grain Saddle Leather:</strong> Develops a rich patina over decades and wipes
            clean easily, though it benefits from conditioned rooms away from direct sun.
          </li>
        </ul>
        <p className="text-pretty">
          For colour longevity, anchor the large sofa body in a grounded neutral—travertine cream,
          warm taupe, or muted sage—and introduce seasonal colour through handloom cushions and
          throws that are inexpensive to swap.
        </p>
      </section>

      <section
        id="comfort-ergonomics"
        className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant"
      >
        <h2 className="font-headline text-headline-lg text-light-on-surface">
          5. What seat depth and cushion core feel most comfortable?
        </h2>
        <p className="text-pretty">
          Comfort is not softness alone; it is ergonomic support. A sofa that feels plush for
          thirty seconds in a showroom can cause lower-back fatigue after an hour if the seat is too
          soft or too deep for your posture.
        </p>
        <p className="text-pretty">
          For upright conversation and multi-generational households (including older parents), look
          for a <strong>seat height of 42 to 45 cm</strong> and a{' '}
          <strong>seat depth of 54 to 58 cm</strong> (internal cushion depth). For relaxed lounging,
          deeper 62 to 68 cm seats paired with lumbar throw pillows offer the best of both worlds.
          Specify multi-density high-resilience (HR) foam—32 to 40 kg/m³—wrapped in a soft Dacron or
          feather-down layer so cushions rebound cleanly without flattening.
        </p>
      </section>

      <section
        id="common-mistakes"
        className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant"
      >
        <h2 className="font-headline text-headline-lg text-light-on-surface">
          6. Five Common Mistakes Homeowners Make
        </h2>
        <ol className="list-decimal pl-6 flex flex-col gap-2 text-body-md text-light-on-surface-variant">
          <li>
            <strong>Forgetting the elevator and stairwell check:</strong> Always measure lift
            diagonal height and staircase turns before ordering a monolithic 240 cm frame.
          </li>
          <li>
            <strong>Choosing wide, bulky armrests in small rooms:</strong> Track arms (8–12 cm
            wide) give you more seating width inside the same footprint than rolled arms (22–28 cm).
          </li>
          <li>
            <strong>Ignoring removable cushion covers:</strong> Zippered, removable covers make
            dry-cleaning coffee or monsoon dampness effortless.
          </li>
          <li>
            <strong>Pushing every piece flat against the wall:</strong> Floating the sofa even 15 cm
            off the wall—or anchoring it on a properly sized rug—immediately elevates the room’s
            architecture.
          </li>
          <li>
            <strong>Buying without testing fabric in your own light:</strong> Warm evening lamps
            shift cool greys toward blue; always view swatches in your living room at both noon and
            8 PM.
          </li>
        </ol>
      </section>

      <section
        id="maintenance"
        className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant"
      >
        <h2 className="font-headline text-headline-lg text-light-on-surface">
          7. How do you maintain a solid wood sofa?
        </h2>
        <p className="text-pretty">
          Vacuum upholstery weekly with a soft upholstery nozzle to prevent fine dust from abrading
          textile fibres. Rotate and flip loose seat cushions every two weeks so wear distributes
          evenly. For exposed solid-teak legs and plinths, wipe with a dry microfiber cloth and
          apply a thin coat of natural furniture oil once a year after the monsoon.
        </p>
      </section>

      <section
        id="faqs"
        className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant"
      >
        <h2 className="font-headline text-headline-lg text-light-on-surface">
          8. Frequently Asked Questions
        </h2>
        <div className="flex flex-col gap-gutter-md">
          {[
            {
              q: '1. What is the ideal sofa length for a standard Indian 3BHK living room?',
              a: 'A 210 to 225 cm three-seater sofa fits most 11 × 15 ft to 13 × 18 ft living rooms comfortably, leaving room for side tables and easy balcony access.',
            },
            {
              q: '2. Which wood is best for a sofa frame in humid coastal cities like Mumbai?',
              a: 'Kiln-dried Burma teak is the gold standard thanks to its natural oils, dimensional stability, and resistance to termites and monsoon humidity.',
            },
            {
              q: '3. Should I choose loose cushions or a fixed-back sofa?',
              a: 'Loose, zippered cushions are easier to clean, fluff, and re-upholster over time, whereas fixed backs offer a crisper, low-maintenance silhouette.',
            },
            {
              q: '4. How long does a quality solid-wood sofa last?',
              a: 'With mortise-and-tenon hardwood joinery, the frame can easily last 25–40 years; you only need to refresh cushion foam or upholstery every 8–12 years.',
            },
            {
              q: '5. Can CASAORA customize sofa depth and fabric for my floor plan?',
              a: 'Yes. Because every piece is made to order in our Nashik workshop, we tailor lengths, seat depths, and upholstery swatches to your exact room.',
            },
          ].map((faq) => (
            <div
              key={faq.q}
              className="bg-light-surface-container-low border border-light-outline-variant rounded-sm p-gutter-md"
            >
              <h3 className="font-title text-title-md text-light-on-surface">{faq.q}</h3>
              <p className="text-body-md text-light-on-surface-variant mt-1">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
        <h2 className="font-headline text-headline-lg text-light-on-surface">Conclusion</h2>
        <p className="text-pretty">
          Choosing the right sofa comes down to honest proportions, seasoned hardwood joinery, and
          breathable upholstery suited to how your household actually lives. Take your room
          measurements carefully, test seat depth for your posture, and invest in a frame built to
          outlast trends.
        </p>
      </section>

      <div className="bg-light-primary text-light-on-primary rounded-sm p-gutter-xl flex flex-col gap-gutter-md mt-gutter-md">
        <h2 className="font-headline text-headline-md text-light-on-primary">
          Explore Living Room Seating
        </h2>
        <p className="font-body text-body-md text-light-surface-container-low">
          Browse our handcrafted Burma teak sofas and cane armchairs, or request custom dimensions
          for your home.
        </p>
        <div className="flex flex-wrap gap-gutter-sm">
          <Link
            to="/collections/living-room"
            className="bg-light-surface text-light-on-surface px-gutter-lg py-2.5 rounded-sm font-body text-label-lg uppercase tracking-wider hover:bg-light-surface-container transition-colors"
          >
            Living Room Collection
          </Link>
          <Link
            to="/contact?category=Living%20Room%20Furniture"
            className="border border-light-on-primary text-light-on-primary px-gutter-lg py-2.5 rounded-sm font-body text-label-lg uppercase tracking-wider hover:bg-light-primary-container transition-colors"
          >
            Enquire With Our Atelier
          </Link>
        </div>
      </div>
    </>
  );
}

function IndianTrendsBody() {
  return (
    <>
      <section id="trend-1" className="flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-lg text-light-on-surface">
          1. Why is warm minimalism replacing sterile white interiors?
        </h2>
        <p className="text-pretty">
          For years, &ldquo;modern&rdquo; in Indian apartments meant high-gloss white acrylic,
          chrome legs, and cool LED strips. Homeowners quickly discovered that sterile spaces feel
          cold—especially alongside the warmth of Indian hospitality and family gatherings.
        </p>
        <h3 className="font-headline text-headline-md text-light-on-surface">
          Soft Curves, Matte Oils, and Quiet Whitespace
        </h3>
        <p className="text-pretty">
          Today’s warm minimalism keeps the uncluttered floor plan—fewer pieces, generous walking
          paths, zero visual noise—but replaces plastic gloss with matte-oiled timbers, curved sofa
          arms, and textured bouclé or slub linen. The room feels serene rather than empty.
        </p>
      </section>

      <section
        id="trend-2"
        className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant"
      >
        <h2 className="font-headline text-headline-lg text-light-on-surface">
          2. Natural Wood &amp; Hand-Woven Cane Revival
        </h2>
        <p className="text-pretty">
          <Link
            to="/collections/dining-room"
            className="underline decoration-light-outline-variant underline-offset-4 hover:text-light-primary hover:decoration-light-primary transition-colors"
          >
            Burma teak
          </Link>
          , Indian rosewood, and American walnut are returning to centre stage—finished in
          clear, low-sheen oils that celebrate natural grain rather than hiding it under dark red
          lacquer. Paired with breathable{' '}
          <Link
            to="/furniture/kaveri-cane-armchair"
            className="underline decoration-light-outline-variant underline-offset-4 hover:text-light-primary hover:decoration-light-primary transition-colors"
          >
            Indonesian rattan cane
          </Link>{' '}
          on armchair backrests, bed
          headboards, and credenza doors, solid wood feels remarkably light and suited to tropical
          summers.
        </p>
        <div className="bg-light-surface-container-low border border-light-outline-variant rounded-sm p-gutter-md text-body-md">
          <strong>Design Note:</strong> Cane-front sideboards and wardrobes naturally ventilate
          stored linens and tableware during humid monsoon months while softening long walls of
          timber.
        </div>
      </section>

      <figure className="my-gutter-md">
        <div className="aspect-[16/9] overflow-hidden rounded-sm border border-light-outline-variant bg-light-surface-container">
          <SafeImage
            src={STITCH_IMAGES.catDining}
            fallbackSrc={LOCAL_IMAGES.diningSahyadri}
            alt="Contemporary Indian dining room featuring a chamfered solid Burma teak table and woven chairs"
            className="w-full h-full object-cover"
          />
        </div>
        <figcaption className="font-label text-label-md text-light-on-surface-variant mt-gutter-sm">
          A solid-teak dining table doubles effortlessly as a daytime architectural work surface.
        </figcaption>
      </figure>

      <section
        id="trend-3"
        className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant"
      >
        <h2 className="font-headline text-headline-lg text-light-on-surface">
          3. Multifunctional Furniture for Hybrid Living
        </h2>
        <p className="text-pretty">
          With hybrid work now permanent across Indian metros, rooms are expected to shift roles
          gracefully from morning to evening. Dining tables with chamfered edges and comfortable 75
          cm heights serve as quiet laptop workspaces by day and host eight-person dinners by
          night. Similarly, bedrooms are adopting compact writing desks with concealed cable channels
          and end-of-bed benches with hidden linen storage.
        </p>
      </section>

      <section
        id="trend-4"
        className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant"
      >
        <h2 className="font-headline text-headline-lg text-light-on-surface">
          4. Earthy Neutral Interiors &amp; Tactile Stone
        </h2>
        <p className="text-pretty">
          Instead of bright accent walls, contemporary Indian interiors build depth through tonal
          neutrals: limestone, travertine, oatmeal linen, forest pine, and burnished terracotta.
          Because the palette is calm, natural materials—such as a honed travertine coffee table or
          a fluted timber console—provide all the visual interest a room needs.
        </p>
      </section>

      <section
        id="trend-5"
        className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant"
      >
        <h2 className="font-headline text-headline-lg text-light-on-surface">
          5. Sustainable, Made-to-Order Heirloom Craft
        </h2>
        <p className="text-pretty">
          Discerning buyers are moving away from flat-pack particleboard furniture that swells
          within three years and ends up in landfills. Investing in kiln-dried, FSC-conscious solid
          wood crafted to order reduces waste, supports regional Indian joinery ateliers, and
          creates pieces that can be sanded, re-oiled, and passed down.
        </p>
      </section>

      <section
        id="styling-tips"
        className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant"
      >
        <h2 className="font-headline text-headline-lg text-light-on-surface">
          6. How can you style a modern Indian home effortlessly?
        </h2>
        <ul className="list-disc pl-6 flex flex-col gap-2 text-body-md text-light-on-surface-variant">
          <li>
            <strong>Mix timber tones thoughtfully:</strong> Keep one dominant wood species (like
            Burma teak) for major pieces and echo it in smaller accents rather than matching every
            single grain identically.
          </li>
          <li>
            <strong>Layer lighting at three heights:</strong> Pair architectural ceiling fixtures
            with a warm brass floor lamp beside your armchair and soft table lamps on consoles.
          </li>
          <li>
            <strong>Let rugs anchor conversation zones:</strong> Choose a flat-weave dhurrie or wool
            rug large enough for the front legs of your sofa and armchairs to rest on it.
          </li>
        </ul>
      </section>

      <section
        id="faqs"
        className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant"
      >
        <h2 className="font-headline text-headline-lg text-light-on-surface">
          7. Frequently Asked Questions
        </h2>
        <div className="flex flex-col gap-gutter-md">
          {[
            {
              q: '1. Does minimalist furniture feel too bare for Indian family homes?',
              a: 'Not when styled with warm minimalism—combining rich timber grains, handloom textiles, brass accents, and indoor plants brings abundant warmth without clutter.',
            },
            {
              q: '2. Is natural cane durable enough for everyday seating?',
              a: 'Yes, high-grade Indonesian rattan webbing is remarkably tensile and lasts 10–15 years when kept out of standing water and lightly misted in dry seasons.',
            },
            {
              q: '3. How do I keep neutral oatmeal or cream upholstery clean?',
              a: 'Choose performance-treated linen or bouclé weaves with zippered removable covers so individual cushion casings can be dry-cleaned easily.',
            },
            {
              q: '4. Why is made-to-order furniture more sustainable?',
              a: 'It eliminates unsold warehouse overproduction and uses repairable solid-wood joinery instead of disposable glued particleboard.',
            },
            {
              q: '5. Can I pair modern solid-wood pieces with traditional Indian antiques?',
              a: 'Absolutely. Clean-lined contemporary teak sofas and travertine tables provide a calm backdrop that makes a cherished heirloom chest or Tanjore artwork shine.',
            },
          ].map((faq) => (
            <div
              key={faq.q}
              className="bg-light-surface-container-low border border-light-outline-variant rounded-sm p-gutter-md"
            >
              <h3 className="font-title text-title-md text-light-on-surface">{faq.q}</h3>
              <p className="text-body-md text-light-on-surface-variant mt-1">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
        <h2 className="font-headline text-headline-lg text-light-on-surface">Conclusion</h2>
        <p className="text-pretty">
          Modern Indian homes are embracing a quieter, more enduring aesthetic—one where honest
          timber, breathable textiles, and thoughtful proportions create spaces that age gracefully
          alongside your family.
        </p>
      </section>

      <div className="bg-light-primary text-light-on-primary rounded-sm p-gutter-xl flex flex-col gap-gutter-md mt-gutter-md">
        <h2 className="font-headline text-headline-md text-light-on-primary">
          Curate Your Home With CASAORA
        </h2>
        <p className="font-body text-body-md text-light-surface-container-low">
          Explore our six furniture collections or speak with our Nashik design team about custom
          pieces for your residence.
        </p>
        <div className="flex flex-wrap gap-gutter-sm">
          <Link
            to="/collections"
            className="bg-light-surface text-light-on-surface px-gutter-lg py-2.5 rounded-sm font-body text-label-lg uppercase tracking-wider hover:bg-light-surface-container transition-colors"
          >
            Explore All Collections
          </Link>
          <Link
            to="/contact"
            className="border border-light-on-primary text-light-on-primary px-gutter-lg py-2.5 rounded-sm font-body text-label-lg uppercase tracking-wider hover:bg-light-primary-container transition-colors"
          >
            Request Consultation
          </Link>
        </div>
      </div>
    </>
  );
}

function WoodGuideBody() {
  return (
    <>
      <section id="solid-wood" className="flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-lg text-light-on-surface">
          1. What is solid wood furniture?
        </h2>
        <p className="text-pretty">
          Solid wood—milled directly from seasoned timber logs such as Burma teak, American walnut,
          white oak, or Indian sheesham—has no synthetic core. Every millimetre through the plank
          is genuine wood fibre.
        </p>
        <h3 className="font-headline text-headline-md text-light-on-surface">
          Advantages &amp; Limitations of Solid Wood
        </h3>
        <p className="text-pretty">
          Its greatest strength is longevity and repairability: deep scratches, water marks, or
          decades of wear can be sanded away and re-oiled, restoring the piece to showroom
          condition. Solid wood also holds mortise-and-tenon joinery and heavy screws securely. Its
          only caveat is seasonal movement—if poorly seasoned, solid planks can expand or cup during
          intense coastal monsoons, which is why kiln-drying to 10–12% moisture is non-negotiable.
        </p>
      </section>

      <section
        id="plywood"
        className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant"
      >
        <h2 className="font-headline text-headline-lg text-light-on-surface">
          2. Plywood: Commercial MR vs. BWR Marine Grade
        </h2>
        <p className="text-pretty">
          Plywood is engineered by bonding thin peeled wood veneers at alternating 90-degree grain
          angles under heat and pressure. This cross-laminated structure makes plywood dimensionally
          stable—it resists warping across wide wardrobe doors or cabinet backs where a single wide
          solid plank might cup.
        </p>
        <p className="text-pretty">
          For Indian homes, <strong>BWR (Boiling Water Resistant)</strong> or marine-grade plywood
          is far superior to standard MR (Moisture Resistant) plywood, particularly in kitchens,
          utility cabinets, and coastal apartments.
        </p>
      </section>

      <section
        id="mdf"
        className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant"
      >
        <h2 className="font-headline text-headline-lg text-light-on-surface">
          3. MDF &amp; HDHMR: Smooth Surfaces, Lower Load
        </h2>
        <p className="text-pretty">
          Medium Density Fibreboard (MDF) compresses fine wood fibres with resin wax into a dense,
          grain-free sheet. Because it has no natural grain, MDF routes cleanly for fluted panels
          and takes smooth matte paint finishes exceptionally well. However, standard MDF swells
          irreversibly if exposed to standing water and holds screws poorly on edges. Higher-density{' '}
          <strong>HDHMR</strong> improves moisture resistance, making it viable for painted
          cabinetry shutters, though never for load-bearing chair or sofa frames.
        </p>
      </section>

      <section
        id="particleboard"
        className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant"
      >
        <h2 className="font-headline text-headline-lg text-light-on-surface">
          4. Particleboard: Where Does It Fall Short?
        </h2>
        <p className="text-pretty">
          Particleboard (chipboard) presses coarse sawdust and wood chips with adhesive and wraps
          them in melamine paper. While inexpensive and light for temporary rental furniture,
          particleboard sags under heavy books, crumbles when disassembled for a move, and
          deteriorates rapidly in humid Indian monsoons.
        </p>
      </section>

      <section
        id="comparison"
        className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant"
      >
        <h2 className="font-headline text-headline-lg text-light-on-surface">
          5. How do wood types compare on durability and moisture?
        </h2>
        <div className="bg-light-surface-container-low border border-light-outline-variant rounded-sm p-gutter-md text-body-md">
          <ul className="flex flex-col gap-2">
            <li>
              <strong>Load-Bearing Strength:</strong> Solid Hardwood (Highest) &gt; BWR Plywood &gt;
              HDHMR/MDF &gt; Particleboard.
            </li>
            <li>
              <strong>Moisture Resilience:</strong> Burma Teak &amp; BWR Plywood excel; MDF and
              Particleboard require strict dry environments.
            </li>
            <li>
              <strong>Refinishing Potential:</strong> Only Solid Wood (and thick-veneer plywood
              once or twice) can be sanded and re-oiled.
            </li>
          </ul>
        </div>
      </section>

      <section
        id="applications"
        className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant"
      >
        <h2 className="font-headline text-headline-lg text-light-on-surface">
          6. Which wood material belongs in each room?
        </h2>
        <p className="text-pretty">
          A thoughtful home does not use one material blindly everywhere. Use{' '}
          <strong>kiln-dried solid wood</strong> for every load-bearing, high-touch heirloom piece:
          <Link
            to="/furniture/sahyadri-dining-table"
            className="underline decoration-light-outline-variant underline-offset-4 hover:text-light-primary hover:decoration-light-primary transition-colors"
          >
            dining tables
          </Link>
          , chairs, sofa frames,{' '}
          <Link
            to="/furniture/vana-platform-bed"
            className="underline decoration-light-outline-variant underline-offset-4 hover:text-light-primary hover:decoration-light-primary transition-colors"
          >
            bed frames
          </Link>
          , and writing desks. Use{' '}
          <strong>BWR plywood with real wood veneer</strong> for wide wardrobe carcasses or credenza
          back panels where seasonal flatness matters most.
        </p>
      </section>

      <section
        id="faqs"
        className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant"
      >
        <h2 className="font-headline text-headline-lg text-light-on-surface">
          7. Frequently Asked Questions
        </h2>
        <div className="flex flex-col gap-gutter-md">
          {[
            {
              q: '1. Is solid wood always better than plywood?',
              a: 'For dining tables, chairs, beds, and sofa frames, yes—solid wood is unmatched. For large flat wardrobe shutters over 200 cm tall, BWR plywood with real teak veneer resists warping better.',
            },
            {
              q: '2. How can I tell real solid wood from veneer at a glance?',
              a: 'Inspect the end grain along the edge of a tabletop: in solid wood, the grain wraps continuously from the top face down the edge; in veneer, you will see a thin seam line.',
            },
            {
              q: '3. Does solid teak crack in air-conditioned Indian rooms?',
              a: 'Only if green or air-dried unevenly. Properly kiln-dried teak at 10–12% moisture adapts smoothly to both AC bedrooms and coastal humidity.',
            },
            {
              q: '4. Is engineered wood safe for children’s bedrooms?',
              a: 'If using plywood or MDF, insist on E0 or E1 low-formaldehyde emission grades, or choose solid hardwood sealed with zero-VOC natural hardwax oil.',
            },
            {
              q: '5. What timber does CASAORA use for its furniture?',
              a: 'CASAORA crafts its primary frames, tabletops, and legs from kiln-dried Burma teak, American walnut, and white oak, using BWR plywood only where structural flatness demands it.',
            },
          ].map((faq) => (
            <div
              key={faq.q}
              className="bg-light-surface-container-low border border-light-outline-variant rounded-sm p-gutter-md"
            >
              <h3 className="font-title text-title-md text-light-on-surface">{faq.q}</h3>
              <p className="text-body-md text-light-on-surface-variant mt-1">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
        <h2 className="font-headline text-headline-lg text-light-on-surface">Conclusion</h2>
        <p className="text-pretty">
          Knowing the difference between solid hardwood, marine plywood, MDF, and particleboard
          empowers you to invest where longevity counts. Prioritize seasoned solid timber for the
          pieces you touch and rely on every day.
        </p>
      </section>

      <div className="bg-light-primary text-light-on-primary rounded-sm p-gutter-xl flex flex-col gap-gutter-md mt-gutter-md">
        <h2 className="font-headline text-headline-md text-light-on-primary">
          Request Timber Samples From Our Atelier
        </h2>
        <p className="font-body text-body-md text-light-surface-container-low">
          Explore our solid-wood dining tables and bedroom suites, or enquire to receive timber
          finish swatches.
        </p>
        <div className="flex flex-wrap gap-gutter-sm">
          <Link
            to="/collections/dining-room"
            className="bg-light-surface text-light-on-surface px-gutter-lg py-2.5 rounded-sm font-body text-label-lg uppercase tracking-wider hover:bg-light-surface-container transition-colors"
          >
            Dining Room Collection
          </Link>
          <Link
            to="/contact"
            className="border border-light-on-primary text-light-on-primary px-gutter-lg py-2.5 rounded-sm font-body text-label-lg uppercase tracking-wider hover:bg-light-primary-container transition-colors"
          >
            Contact Our Workshop
          </Link>
        </div>
      </div>
    </>
  );
}
