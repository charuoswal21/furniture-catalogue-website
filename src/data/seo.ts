import { CategoryId } from './catalogue';

export interface SeoEntry {
  url: string;
  title: string;
  description: string;
  ogType?: 'website' | 'article' | 'product';
}

export const STATIC_PAGE_SEO = {
  home: {
    url: '/',
    title: 'Solid Wood Furniture for Modern Indian Homes | CASAORA',
    description:
      'Explore handcrafted Burma teak, walnut, and cane solid wood furniture made to order in Nashik for calm Indian homes. Browse collections and enquire today.',
    ogType: 'website',
  },
  collections: {
    url: '/collections',
    title: 'Furniture Collections: 18 Solid Wood Designs | CASAORA',
    description:
      'Browse 18 handcrafted furniture collections across living, bedroom, dining, office, outdoor, and luxury spaces. Filter solid wood designs and enquire now.',
    ogType: 'website',
  },
  about: {
    url: '/about',
    title: 'About CASAORA: Nashik Solid Wood Furniture Atelier',
    description:
      'Meet the Nashik atelier behind CASAORA. Learn about our kiln-dried Burma teak, traditional joinery, and ten-year care guarantee. Discover our story today.',
    ogType: 'website',
  },
  blogs: {
    url: '/blogs',
    title: 'Furniture Buying Guides & Interior Journal | CASAORA',
    description:
      'Read expert furniture buying guides, solid wood comparisons, and modern Indian interior tips from CASAORA architects and makers. Start reading now online.',
    ogType: 'website',
  },
  contact: {
    url: '/contact',
    title: 'Contact CASAORA: Custom Furniture Enquiry in Nashik',
    description:
      'Contact CASAORA in Nashik for bespoke furniture quotes, custom sizes, and timber finish swatches. Call, WhatsApp, or submit your enquiry online right now.',
    ogType: 'website',
  },
} as const satisfies Record<string, SeoEntry>;

export const CATEGORY_SEO: Record<CategoryId, SeoEntry> = {
  'living-room': {
    url: '/collections/living-room',
    title: 'Living Room Furniture: Teak Sofas & Chairs | CASAORA',
    description:
      'Shop handcrafted living room furniture including solid Burma teak sofas, rattan cane armchairs, and honed travertine coffee tables. View our designs today.',
    ogType: 'website',
  },
  bedroom: {
    url: '/collections/bedroom',
    title: 'Bedroom Furniture: Walnut Beds & Nightstands | CASAORA',
    description:
      'Discover calm bedroom furniture crafted in solid American walnut, teak, and woven cane, from platform beds to fluted nightstands. Explore the pieces today.',
    ogType: 'website',
  },
  'dining-room': {
    url: '/collections/dining-room',
    title: 'Dining Room Furniture: Solid Teak Tables | CASAORA',
    description:
      'Explore architectural dining room furniture featuring chamfered Burma teak tables, sculpted leather chairs, and cane sideboards. Request a custom quote now.',
    ogType: 'website',
  },
  office: {
    url: '/collections/office',
    title: 'Office Furniture: Solid Oak Desks & Chairs | CASAORA',
    description:
      'Furnish a serene home study with solid oak office furniture, leather study chairs, and brass-pinned architectural bookcases. Browse our designs and enquire.',
    ogType: 'website',
  },
  outdoor: {
    url: '/collections/outdoor',
    title: 'Outdoor Furniture: Weatherproof Teak Seating | CASAORA',
    description:
      'Upgrade verandahs and terraces with weather-oiled outdoor furniture in plantation teak, slatted daybeds, and quick-dry cushions. Explore all designs today.',
    ogType: 'website',
  },
  luxury: {
    url: '/collections/luxury',
    title: 'Luxury Furniture: Velvet Sofas & Travertine | CASAORA',
    description:
      'Experience atelier reserve luxury furniture featuring curved velvet sofas, travertine marble consoles, and walnut burl cabinets. Request full details today.',
    ogType: 'website',
  },
};

export const BLOG_SEO: Record<string, SeoEntry> = {
  'how-to-choose-the-perfect-sofa': {
    url: '/blogs/how-to-choose-the-perfect-sofa',
    title: 'How to Choose the Perfect Sofa for Your Home | CASAORA',
    description:
      'Learn how to choose the perfect sofa with room measurement rules, hardwood frame checks, fabric ratings, and seat depth tips. Read the complete guide now.',
    ogType: 'article',
  },
  'modern-furniture-trends-india': {
    url: '/blogs/modern-furniture-trends-india',
    title: 'Modern Furniture Trends for Indian Homes Now | CASAORA',
    description:
      'Explore five modern furniture trends shaping Indian homes, from warm minimalism and cane accents to versatile solid wood pieces. Read our full guide today.',
    ogType: 'article',
  },
  'solid-wood-vs-engineered-wood': {
    url: '/blogs/solid-wood-vs-engineered-wood',
    title: 'Solid Wood vs Engineered Wood Furniture Guide | CASAORA',
    description:
      'Compare solid wood vs engineered wood across Burma teak, BWR plywood, MDF, and particleboard for Indian climates. Read our honest workshop guide online.',
    ogType: 'article',
  },
};

export const FURNITURE_SEO: Record<string, SeoEntry> = {
  'aarav-lounge-sofa': {
    url: '/furniture/aarav-lounge-sofa',
    title: 'Aarav Lounge Sofa: Solid Burma Teak & Bouclé | CASAORA',
    description:
      'Discover the Aarav Lounge Sofa crafted on a kiln-dried Burma teak plinth with Belgian boucle upholstery and removable covers. Inspect specs and enquire now.',
    ogType: 'product',
  },
  'kaveri-cane-armchair': {
    url: '/furniture/kaveri-cane-armchair',
    title: 'Kaveri Cane Armchair in Solid Burma Teak | CASAORA',
    description:
      'Explore the Kaveri Cane Armchair pairing hand-woven rattan webbing with oiled Burma teak and linen seating for airy lounges. View dimensions and enquire now.',
    ogType: 'product',
  },
  'narmada-travertine-table': {
    url: '/furniture/narmada-travertine-table',
    title: 'Narmada Travertine Coffee Table & Teak Base | CASAORA',
    description:
      'View the Narmada Travertine Coffee Table featuring a honed Italian limestone slab over fluted solid Burma teak pedestals. Check dimensions and enquire today.',
    ogType: 'product',
  },
  'vana-platform-bed': {
    url: '/furniture/vana-platform-bed',
    title: 'Vana Platform Bed: Walnut & Cane Headboard | CASAORA',
    description:
      'See the Vana Platform Bed built in solid American walnut with a breathable woven cane headboard and silent slat base. Explore finishes and enquire online.',
    ogType: 'product',
  },
  'malhar-fluted-nightstand': {
    url: '/furniture/malhar-fluted-nightstand',
    title: 'Malhar Fluted Nightstand in Solid Ash Wood | CASAORA',
    description:
      'Inspect the Malhar Fluted Nightstand with carved solid ash drawers, brushed brass pulls, and soft-close runners for calm bedrooms. Request details today.',
    ogType: 'product',
  },
  'tara-linen-bench': {
    url: '/furniture/tara-linen-bench',
    title: 'Tara End-of-Bed Bench: Teak & Belgian Linen | CASAORA',
    description:
      'Discover the Tara End-of-Bed Bench crafted with wedged Burma teak legs and heavyweight piped Belgian linen cushioning. View dimensions and request a quote.',
    ogType: 'product',
  },
  'sahyadri-dining-table': {
    url: '/furniture/sahyadri-dining-table',
    title: 'Sahyadri Dining Table: Solid Burma Teak Slab | CASAORA',
    description:
      'Explore the Sahyadri Dining Table for eight guests with chamfered solid Burma teak planks and food-safe matte oil finish. Inspect specs and enquire today.',
    ogType: 'product',
  },
  'konkan-sculpted-chair': {
    url: '/furniture/konkan-sculpted-chair',
    title: 'Konkan Sculpted Dining Chair in Teak & Leather | CASAORA',
    description:
      'Browse the Konkan Sculpted Dining Chair with a steam-bent solid teak backrest and saddle leather seat built for long meals. View finishes and enquire now.',
    ogType: 'product',
  },
  'deccan-credenza': {
    url: '/furniture/deccan-credenza',
    title: 'Deccan Cane Sideboard & Teak Dining Credenza | CASAORA',
    description:
      'See the Deccan Cane Sideboard with four breathable rattan doors, solid Burma teak framing, and adjustable timber shelves. Inspect specs and enquire today.',
    ogType: 'product',
  },
  'arth-writing-desk': {
    url: '/furniture/arth-writing-desk',
    title: 'Arth Executive Writing Desk in Solid White Oak | CASAORA',
    description:
      'Discover the Arth Executive Writing Desk in solid white oak with fluted drawers, brass pulls, and hidden cable management. Check specs and request a quote.',
    ogType: 'product',
  },
  'bodhi-study-chair': {
    url: '/furniture/bodhi-study-chair',
    title: 'Bodhi Leather Study Chair in Solid Burma Teak | CASAORA',
    description:
      'Explore the Bodhi Leather Study Chair combining sculpted Burma teak framing with full-grain vegetable-tanned leather seating. View options and enquire now.',
    ogType: 'product',
  },
  'samvad-bookcase': {
    url: '/furniture/samvad-bookcase',
    title: 'Samvad Architectural Bookcase: Teak & Brass | CASAORA',
    description:
      'Inspect the Samvad Architectural Bookcase featuring five open solid Burma teak tiers and machined brass upright pins. Explore dimensions and enquire today.',
    ogType: 'product',
  },
  'verandah-teak-lounger': {
    url: '/furniture/verandah-teak-lounger',
    title: 'Verandah Teak Lounge Chair for Outdoor Spaces | CASAORA',
    description:
      'View the Verandah Teak Lounge Chair built in weather-oiled plantation teak with quick-dry outdoor cushions for terraces. Check specifications and enquire.',
    ogType: 'product',
  },
  'monsoon-daybed': {
    url: '/furniture/monsoon-daybed',
    title: 'Monsoon Covered Terrace Daybed in Solid Teak | CASAORA',
    description:
      'Relax on the Monsoon Covered Terrace Daybed with slatted drainage teak framing and outdoor acrylic bolster cushions. Explore full details and enquire now.',
    ogType: 'product',
  },
  'courtyard-bistro-set': {
    url: '/furniture/courtyard-bistro-set',
    title: 'Courtyard Bistro Table: Round Slatted Teak | CASAORA',
    description:
      'See the Courtyard Bistro Table crafted in solid plantation teak with radial drainage slats for sunlit balconies and patios. Check dimensions and enquire.',
    ogType: 'product',
  },
  'solstice-curved-sofa': {
    url: '/furniture/solstice-curved-sofa',
    title: 'Solstice Curved Velvet Sofa with Brass Plinth | CASAORA',
    description:
      'Discover the Solstice Curved Velvet Sofa upholstered in Italian cotton velvet atop a recessed satin brass plinth. View custom options and enquire today.',
    ogType: 'product',
  },
  'aurum-travertine-console': {
    url: '/furniture/aurum-travertine-console',
    title: 'Aurum Fluted Marble Console & Brass Inlay | CASAORA',
    description:
      'Explore the Aurum Fluted Marble Console crafted from honed Italian travertine with solid brass inlay for refined foyers. Inspect specs and enquire today.',
    ogType: 'product',
  },
  'atelier-bar-cabinet': {
    url: '/furniture/atelier-bar-cabinet',
    title: 'Atelier Burl & Brass Bar Cabinet in Walnut | CASAORA',
    description:
      'Inspect the Atelier Burl & Brass Bar Cabinet with book-matched walnut doors, stone mixing deck, and stemware storage. Request bespoke details online now.',
    ogType: 'product',
  },
};
