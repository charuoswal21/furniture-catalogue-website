export type CategoryId =
  | 'living-room'
  | 'bedroom'
  | 'dining-room'
  | 'office'
  | 'outdoor'
  | 'luxury';

export interface CategoryInfo {
  id: CategoryId;
  indexLabel: string;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  fallbackImage: string;
}

export interface FurnitureItem {
  slug: string;
  category: CategoryId;
  categoryLabel: string;
  name: string;
  shortDesc: string;
  longDesc: string;
  materials: string;
  materialDetail: string;
  finishes: string;
  colours: string[];
  dimensions: string;
  dimensionsDetail: string;
  img: string;
  fallbackImg: string;
  photos: { src: string; fallback: string; label: string }[];
  specs: string[];
  care: string[];
  related: string[];
  featured?: boolean;
}

// Compressed local WebP assets (bundled in /src/assets/images/)
export const LOCAL_IMAGES = {
  heroLiving: '/src/assets/images/burma-teak-living-room-sofa.webp',
  craftWorkshop: '/src/assets/images/nashik-carpenter-teak-joinery-workshop.webp',
  sofaAarav: '/src/assets/images/aarav-lounge-sofa-burma-teak-boucle.webp',
  armchairKaveri: '/src/assets/images/kaveri-cane-armchair-solid-teak.webp',
  diningSahyadri: '/src/assets/images/sahyadri-solid-burma-teak-dining-table.webp',
  bedVana: '/src/assets/images/vana-platform-bed-walnut-cane-headboard.webp',
  mumbaiSalon: '/src/assets/images/mumbai-luxury-curved-velvet-salon.webp',
  puneDining: '/src/assets/images/pune-solid-burma-teak-dining-room.webp',
  nashikBedroom: '/src/assets/images/nashik-walnut-minimalist-bedroom-suite.webp',
  bengaluruStudy: '/src/assets/images/bengaluru-white-oak-home-study.webp',
  alibaugVerandah: '/src/assets/images/alibaug-coastal-teak-verandah-terrace.webp',
  sofaSwatches: '/src/assets/images/sofa-upholstery-swatches-floor-plan.webp',
} as const;

// Stitch-exported imagery URLs with local fallbacks
export const STITCH_IMAGES = {
  catLiving:
    'https://lh3.googleusercontent.com/aida/ALJJyrAWQu97lPu5xpRiO-hD7rKotLMs4DxDl6owctTh-PJ_AVEuAZJMh_5iGGPdopu8yQSX4_rW5MqRRcJ2Qkbl3QbsNcXi5Lhury7ROYmpwDfLUWi2KUw-k3O7987aCrAwwbOtQo65MAOh6hfonlHvEz2aunKwGUxEdvxVuTL3RN7jwkrKupTNezh8fwlrDbXiTCXxyktxpslkiWJMq3qzWHGvebIVVHjaYD6HK_jLbcHNuTrv',
  catBedroom:
    'https://lh3.googleusercontent.com/aida/ALJJyrDjUlUGKCBlL-9gqzzxN-L_CK-Be7zf_FVWhyyRZDtXVV0zZeClr_8kNaO1UykHrYstY_TD2sU1NgONScgZwpvbnKSNevcyv5nlYuuc2OB0HcqyNr7LsIEP4HXDW3BvoYz3V6EPs9uHLdOu7wk5nbQPB5LpglsYxXeoRgarNQOOEpis8SzRc_fvvtBJ5f5PI7YuHQjVAlkBhkISeOKbx7VXQJ0kbt0H4WT_L5PYf2jJILyJww',
  catDining:
    'https://lh3.googleusercontent.com/aida/ALJJyrAekVInXnJrvMqznI00KTdtSf4TiSRC4lAXyGH5OHnK0AGFS8udKkxPXBxYiuRyiItWiUJmUCBkNGsaN4z0MUjGzE5LIJz05yWux4ECfmd2uRBDg6QYGtulFNuQcIByWd7T8a8y4hBvw2mpyXN657sOwXcMerPPz1iIWWc4URT8IGmgTkXaioMu3B2lk87d0ikIiGZFDBMCMMWxFN8Yo6sfH5gG3_U_lRROQXquxNqA2aJmvg',
  catOffice:
    'https://lh3.googleusercontent.com/aida/ALJJyrDb7udapA3vN5OwEMvP6WNq9cWSuu-d2RTr-m7se_0AHC4LpBsc45RpHJWKjeZ4bhTggypFqiXa1apMf2A8wvc39B6Kz4uhjky_WQeUXRemrbmn8eZLO2PiUddRE5ERvQsPyuM-zF16l2wv0x6HXxZ7eeA2jZhI010PNrtOiy09B2tjGq7Fc1NkMNJ8q_dNN49gtgJhvQEBe3oC67RODJuqWm2FIgxWHI4tqv_rqF_R1SfGJg',
  catOutdoor:
    'https://lh3.googleusercontent.com/aida/ALJJyrCPtzZ5bcHM_8b-ImfgWodb73GtHS5dMtXcxvFqNMqV3a7gPH8sfq5YxqY4gHbuEvTmZtzk6ssxcYUHhFryLmqBImasbTB6UXBIbydbGE9TUfFQ7eBsiBCfQ5AddntgfusmxNk-tz7hwG59gPfUYeS8nQST7KcQrajws7zY5sn1RRjDE0vintbsgh1XtTWKRvCqvpEKXoS9pk5Mv-F5_dvOR4SJsKt7AsQNqkrEITiOrNQDBUI',
  catLuxury:
    'https://lh3.googleusercontent.com/aida/ALJJyrBwicoBalfdYFtJdzk28s-DtmLjs6al-WLZH7G9qEZmc7nSHqsgAa01bvPyvl_FUzLbIeawfIUh6CktbdWHpXGMkx61idtboLmVKvvwRUg62pE-C0QX8EiDe1cYPj9txbhVaYT4ioGvs2r6FkiYq5oBhf_wVRQaMV_nuASiuP6rEHCCOVQWYF5mBPK3c9GBrVChTjViaZZWLE8QSdfVEQuJmOMk2eHQOKBzAwP3ADFsc3HICw',
  prodDeskStudy:
    'https://lh3.googleusercontent.com/aida/ALJJyrClHAfY-YEXP-Ykb43Qlp2yYECzq1hC-YCfnFKeoU10jS07lFx4SCmEbK4VppIXDh4wXAOMSC3BaUECJrjorZNCiVfiRgF1RYmnZEFI-ky7aiJhv8Cve695vujC7wN5kXMiudDiIkkKj_9nyknkMkU_aPrp8qQXo_-lXpugLPKv2hDnFSVpNxSOF2BvZsd65ciNqiWA3Tne_-lt4OMiH4zgTZRB3shJnw-1F31fVqz_pWdYh8bNGD4PQA',
  blogWoodGrains:
    'https://lh3.googleusercontent.com/aida/ALJJyrBdK-sXAJxaFT9ESOeWUJn_76lvbUK2POMQNE3MFuPAZGVfGb3fcxm47EjzC4zVFO-8bmKDv0ykDViqLU5KJO1S2eXyLHvoVo5LkbSndSTEhamXgMcNrvQslhNEp012CQvLEj73HhIIfAeMf7ws_5vH98alDT0VZ5m6g6Q-Vcw2pO-UBxrT6j9Tz90hvtaKsE0GP7LuDw6_l9mPYgMsd2KNpx_gARjQizoId08FFoQRy3U3UeAVx7wafw',
} as const;

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'living-room',
    indexLabel: '01 · LIVING ROOM',
    title: 'Living Room Furniture',
    shortTitle: 'Living Room',
    description: 'Low-slung sofas, cane lounge chairs, and travertine coffee tables.',
    image: STITCH_IMAGES.catLiving,
    fallbackImage: LOCAL_IMAGES.heroLiving,
  },
  {
    id: 'bedroom',
    indexLabel: '02 · BEDROOM',
    title: 'Bedroom Furniture',
    shortTitle: 'Bedroom',
    description: 'Platform beds, woven rattan headboards, and fluted nightstands.',
    image: STITCH_IMAGES.catBedroom,
    fallbackImage: LOCAL_IMAGES.bedVana,
  },
  {
    id: 'dining-room',
    indexLabel: '03 · DINING ROOM',
    title: 'Dining Room Furniture',
    shortTitle: 'Dining Room',
    description: 'Architectural Burma teak tables, sculpted chairs, and credenzas.',
    image: STITCH_IMAGES.catDining,
    fallbackImage: LOCAL_IMAGES.diningSahyadri,
  },
  {
    id: 'office',
    indexLabel: '04 · HOME STUDY & OFFICE',
    title: 'Office Furniture',
    shortTitle: 'Office',
    description: 'Solid oak writing desks, ergonomic leather seating, and shelving.',
    image: STITCH_IMAGES.prodDeskStudy,
    fallbackImage: LOCAL_IMAGES.bengaluruStudy,
  },
  {
    id: 'outdoor',
    indexLabel: '05 · VERANDAH & TERRACE',
    title: 'Outdoor Furniture',
    shortTitle: 'Outdoor',
    description: 'Weather-oiled teak loungers, verandah daybeds, and bistro sets.',
    image: STITCH_IMAGES.catOutdoor,
    fallbackImage: LOCAL_IMAGES.armchairKaveri,
  },
  {
    id: 'luxury',
    indexLabel: '06 · ATELIER RESERVE',
    title: 'Luxury Furniture',
    shortTitle: 'Luxury',
    description: 'Sculptural travertine consoles, velvet curved sofas, and brass inlay.',
    image: STITCH_IMAGES.catLuxury,
    fallbackImage: LOCAL_IMAGES.sofaAarav,
  },
];

export const FURNITURE_CATALOGUE: FurnitureItem[] = [
  // Living Room
  {
    slug: 'aarav-lounge-sofa',
    category: 'living-room',
    categoryLabel: 'Living Room Furniture',
    name: 'Aarav Lounge Sofa',
    shortDesc: 'Solid Burma teak plinth with Belgian oatmeal bouclé upholstery.',
    longDesc:
      'Proportioned for generous Indian living rooms, the Aarav Lounge Sofa pairs a solid Burma teak plinth with deep, high-resilience cushions wrapped in tactile Belgian bouclé.',
    materials: 'Burma Teak, Belgian Bouclé',
    materialDetail:
      'Kiln-dried Burma Teak frame · Natural Matte Oil & Warm Walnut Stain · Belgian Bouclé upholstery (48,000 Martindale rubs)',
    finishes: 'Natural Matte Oil · Warm Walnut Stain',
    colours: ['Oatmeal Bouclé', 'Forest Linen', 'Warm Sand'],
    dimensions: 'W 220 × D 95 × H 78 cm',
    dimensionsDetail: 'W 220 × D 95 × H 78 cm · Seat Height 42 cm · Arm Height 61 cm',
    img: LOCAL_IMAGES.sofaAarav,
    fallbackImg: LOCAL_IMAGES.sofaAarav,
    photos: [
      { src: LOCAL_IMAGES.sofaAarav, fallback: LOCAL_IMAGES.sofaAarav, label: 'Front three-quarter view' },
      { src: LOCAL_IMAGES.heroLiving, fallback: LOCAL_IMAGES.heroLiving, label: 'Living room styling' },
      { src: STITCH_IMAGES.catLiving, fallback: LOCAL_IMAGES.armchairKaveri, label: 'Material & room pairing' },
    ],
    specs: [
      'Mortise-and-tenon solid Burma teak undercarriage seasoned to 10–12% moisture.',
      'Multi-density HR foam core topped with down-alternative feather wrap.',
      'Removable, dry-clean-friendly zippered seat and back cushion covers.',
      'Available in 2-seater (180 cm), 3-seater (220 cm), and custom L-sectional layouts.',
    ],
    care: [
      'Vacuum upholstery weekly using a soft brush attachment.',
      'Blot spills immediately with a clean, dry, undyed cotton cloth.',
      'Wipe teak base with a damp microfiber cloth and re-oil annually.',
      'Position away from harsh direct afternoon sunlight to preserve fabric tone.',
    ],
    related: ['kaveri-cane-armchair', 'narmada-travertine-table', 'sahyadri-dining-table'],
    featured: true,
  },
  {
    slug: 'kaveri-cane-armchair',
    category: 'living-room',
    categoryLabel: 'Living Room Furniture',
    name: 'Kaveri Cane Armchair',
    shortDesc: 'Hand-woven natural rattan backrest framed in oiled teak.',
    longDesc:
      'A breathable tropical-modern accent chair featuring hand-woven natural rattan cane framed within sculpted, oiled Burma teak.',
    materials: 'Solid Teak, Natural Rattan Cane',
    materialDetail: 'Solid Burma Teak · Hand-woven Indonesian Rattan Cane · Natural Linen Cushion',
    finishes: 'Hand-Rubbed Beeswax · Dark Teak',
    colours: ['Natural Cane', 'Sage Cushion', 'Terracotta Linen'],
    dimensions: 'W 74 × D 80 × H 76 cm',
    dimensionsDetail: 'W 74 × D 80 × H 76 cm · Seat Height 41 cm',
    img: LOCAL_IMAGES.armchairKaveri,
    fallbackImg: LOCAL_IMAGES.armchairKaveri,
    photos: [
      { src: LOCAL_IMAGES.armchairKaveri, fallback: LOCAL_IMAGES.armchairKaveri, label: 'Studio profile' },
      { src: LOCAL_IMAGES.heroLiving, fallback: LOCAL_IMAGES.heroLiving, label: 'Lounge pairing' },
      { src: LOCAL_IMAGES.craftWorkshop, fallback: LOCAL_IMAGES.craftWorkshop, label: 'Teak joinery craft' },
    ],
    specs: [
      'Double-layered rattan webbing tensioned by hand for lasting support.',
      'Gentle 105-degree backrest rake engineered for reading comfort.',
      'Precision bridal-jointed armrests with hand-sanded chamfers.',
    ],
    care: [
      'Dust cane weave gently with a dry soft-bristle brush.',
      'Lightly mist natural cane twice a year in dry air-conditioned rooms.',
      'Spot clean linen seat pad with mild pH-neutral soap.',
    ],
    related: ['aarav-lounge-sofa', 'narmada-travertine-table', 'vana-platform-bed'],
    featured: true,
  },
  {
    slug: 'narmada-travertine-table',
    category: 'living-room',
    categoryLabel: 'Living Room Furniture',
    name: 'Narmada Travertine Coffee Table',
    shortDesc: 'Honed limestone slab resting on fluted solid timber cylindrical pedestals.',
    longDesc:
      'Grounded and architectural, the Narmada Coffee Table pairs a bullnose-chamfered slab of natural honed travertine with turned solid Burma teak pedestals.',
    materials: 'Honed Travertine, Burma Teak',
    materialDetail: '28 mm Honed Italian Travertine Stone · Solid Burma Teak Fluted Columns',
    finishes: 'Honed Matte Stone · Natural Oil',
    colours: ['Ivory Travertine', 'Smoked Teak Base'],
    dimensions: 'W 135 × D 75 × H 36 cm',
    dimensionsDetail: 'W 135 × D 75 × H 36 cm · Slab Thickness 2.8 cm',
    img: STITCH_IMAGES.catLiving,
    fallbackImg: LOCAL_IMAGES.heroLiving,
    photos: [
      { src: STITCH_IMAGES.catLiving, fallback: LOCAL_IMAGES.heroLiving, label: 'Living room centerpiece' },
      { src: LOCAL_IMAGES.heroLiving, fallback: LOCAL_IMAGES.heroLiving, label: 'Full salon context' },
      { src: LOCAL_IMAGES.sofaAarav, fallback: LOCAL_IMAGES.sofaAarav, label: 'Paired with Aarav Sofa' },
    ],
    specs: [
      'Filled and honed natural travertine sealed with breathable matte stone protector.',
      'Recessed stainless-steel locator pins anchor the slab safely to twin fluted teak plinths.',
      'Softened 6 mm radius edge profile safe for family living rooms.',
    ],
    care: [
      'Wipe stone daily with a damp cloth; avoid acidic citrus or vinegar cleaners.',
      'Use coasters under red wine, coffee, and hot ceramic vessels.',
      'Re-apply natural stone sealer every 18–24 months.',
    ],
    related: ['aarav-lounge-sofa', 'kaveri-cane-armchair', 'aurum-travertine-console'],
  },

  // Bedroom
  {
    slug: 'vana-platform-bed',
    category: 'bedroom',
    categoryLabel: 'Bedroom Furniture',
    name: 'Vana Platform Bed',
    shortDesc: 'Solid American walnut frame with breathable cane headboard.',
    longDesc:
      'A serene low-profile platform bed in solid American walnut and breathable natural cane, designed to anchor calm minimalist bedrooms.',
    materials: 'American Walnut, Natural Cane',
    materialDetail: 'Solid American Walnut · Natural Rattan Cane · Beechwood Slats',
    finishes: 'Satin Hardwax Oil · Raw Walnut',
    colours: ['Warm Walnut', 'Smoked Oak', 'Natural Teak'],
    dimensions: 'W 195 × D 215 × H 98 cm',
    dimensionsDetail: 'W 195 × D 215 × H 98 cm (King) · Platform Height 30 cm',
    img: LOCAL_IMAGES.bedVana,
    fallbackImg: LOCAL_IMAGES.bedVana,
    photos: [
      { src: LOCAL_IMAGES.bedVana, fallback: LOCAL_IMAGES.bedVana, label: 'Bedroom showcase' },
      { src: STITCH_IMAGES.catBedroom, fallback: LOCAL_IMAGES.bedVana, label: 'Alternate suite view' },
      { src: LOCAL_IMAGES.craftWorkshop, fallback: LOCAL_IMAGES.craftWorkshop, label: 'Hand-rubbed joinery' },
    ],
    specs: [
      'Heavy-duty slatted mattress base allowing 360-degree airflow.',
      'Recessed corner joinery eliminates sharp shin-level protrusions.',
      'Silent felt-lined center support beam for zero squeak.',
      'Available in Queen (165 cm) and King (195 cm) mattress widths.',
    ],
    care: [
      'Wipe timber rails with a soft dry or slightly damp cloth.',
      'Tighten corner brass bolts once after the first 6 months of seasonal settling.',
      'Dust woven rattan headboard with a soft brush attachment.',
    ],
    related: ['malhar-fluted-nightstand', 'tara-linen-bench', 'aarav-lounge-sofa'],
    featured: true,
  },
  {
    slug: 'malhar-fluted-nightstand',
    category: 'bedroom',
    categoryLabel: 'Bedroom Furniture',
    name: 'Malhar Fluted Nightstand',
    shortDesc: 'Compact bedside cabinet featuring carved solid-wood tambour drawers and brass pulls.',
    longDesc:
      'Designed as a quiet companion to the Vana Platform Bed, the Malhar Nightstand pairs fluted solid timber drawer fronts with custom-milled brushed brass pulls.',
    materials: 'Solid Ash Wood, Brushed Brass',
    materialDetail: 'Seasoned Solid Ash & Teak · Unlacquered Brushed Brass Pulls',
    finishes: 'Smoked Ash · Honey Teak',
    colours: ['Honey Teak', 'Espresso Ash'],
    dimensions: 'W 52 × D 42 × H 54 cm',
    dimensionsDetail: 'W 52 × D 42 × H 54 cm · 2 Soft-Close Drawers',
    img: STITCH_IMAGES.catBedroom,
    fallbackImg: LOCAL_IMAGES.bedVana,
    photos: [
      { src: STITCH_IMAGES.catBedroom, fallback: LOCAL_IMAGES.bedVana, label: 'Bedside profile' },
      { src: LOCAL_IMAGES.bedVana, fallback: LOCAL_IMAGES.bedVana, label: 'Paired with Vana Bed' },
      { src: LOCAL_IMAGES.craftWorkshop, fallback: LOCAL_IMAGES.craftWorkshop, label: 'Fluted millwork' },
    ],
    specs: [
      'CNC-fluted solid timber drawer fronts hand-sanded across every reed.',
      'Concealed soft-close Blum runners rated for 30 kg per drawer.',
      'Felt-lined top drawer insert for watches, spectacles, and reading essentials.',
    ],
    care: [
      'Use a coaster under water carafes and bedside mugs.',
      'Dust fluted channels using a soft dry brush.',
    ],
    related: ['vana-platform-bed', 'tara-linen-bench', 'deccan-credenza'],
  },
  {
    slug: 'tara-linen-bench',
    category: 'bedroom',
    categoryLabel: 'Bedroom Furniture',
    name: 'Tara End-of-Bed Bench',
    shortDesc: 'Upholstered bedroom bench with spindle teak legs and piped linen seat.',
    longDesc:
      'A refined end-of-bed or foyer bench featuring turned Burma teak legs and a tailored heavyweight Belgian linen cushion with crisp French piping.',
    materials: 'Burma Teak, Heavyweight Linen',
    materialDetail: 'Kiln-Dried Burma Teak · 520 gsm Belgian Linen Upholstery',
    finishes: 'Natural Matte Oil',
    colours: ['Chalk Linen', 'Olive Herringbone'],
    dimensions: 'W 140 × D 45 × H 46 cm',
    dimensionsDetail: 'W 140 × D 45 × H 46 cm · Weight Capacity 220 kg',
    img: LOCAL_IMAGES.sofaAarav,
    fallbackImg: LOCAL_IMAGES.sofaAarav,
    photos: [
      { src: LOCAL_IMAGES.sofaAarav, fallback: LOCAL_IMAGES.sofaAarav, label: 'Linen weave & teak' },
      { src: LOCAL_IMAGES.bedVana, fallback: LOCAL_IMAGES.bedVana, label: 'Foot-of-bed placement' },
      { src: STITCH_IMAGES.catBedroom, fallback: LOCAL_IMAGES.bedVana, label: 'Bedroom ensemble' },
    ],
    specs: [
      'Wedged tenon leg joints reinforced with under-seat teak stretchers.',
      'High-resilience 40 kg/m³ cushion core retains crisp architectural edges.',
    ],
    care: [
      'Vacuum linen weave monthly and blot fresh spills promptly.',
      'Re-oil exposed teak legs every 12–18 months.',
    ],
    related: ['vana-platform-bed', 'malhar-fluted-nightstand', 'kaveri-cane-armchair'],
  },

  // Dining Room
  {
    slug: 'sahyadri-dining-table',
    category: 'dining-room',
    categoryLabel: 'Dining Room Furniture',
    name: 'Sahyadri Dining Table',
    shortDesc: 'Eight-seater chamfered Burma teak slab with mortise joinery.',
    longDesc:
      'An architectural eight-seater dining table crafted from wide, book-matched Burma teak planks with a signature 45-degree chamfered underside.',
    materials: 'Seasoned Burma Teak',
    materialDetail: 'Seasoned Burma Teak · Food-Safe Natural Hardwax Oil',
    finishes: 'Food-Safe Matte Oil · Satin Lacquer',
    colours: ['Golden Teak', 'Deep Walnut'],
    dimensions: 'W 240 × D 105 × H 75 cm',
    dimensionsDetail: 'W 240 × D 105 × H 75 cm · Apron Clearance 67 cm',
    img: LOCAL_IMAGES.diningSahyadri,
    fallbackImg: LOCAL_IMAGES.diningSahyadri,
    photos: [
      { src: LOCAL_IMAGES.diningSahyadri, fallback: LOCAL_IMAGES.diningSahyadri, label: 'Dining room showcase' },
      { src: STITCH_IMAGES.catDining, fallback: LOCAL_IMAGES.diningSahyadri, label: 'Table & chair ensemble' },
      { src: LOCAL_IMAGES.craftWorkshop, fallback: LOCAL_IMAGES.craftWorkshop, label: 'Chamfered plank craft' },
    ],
    specs: [
      '38 mm thick solid teak tabletop with floating C-channel steel underside stabilizers.',
      'Seats 8 comfortably (also customizable for 6 or 10 guests).',
      'Zero-VOC European hardwax oil finish resistant to hot tea and water rings.',
    ],
    care: [
      'Use trivets under hot cookware and wipe spills promptly.',
      'Avoid harsh ammonia or silicone-based furniture sprays.',
      'Refresh top coat with CASAORA maintenance oil every 12–18 months.',
    ],
    related: ['konkan-sculpted-chair', 'deccan-credenza', 'aarav-lounge-sofa'],
    featured: true,
  },
  {
    slug: 'konkan-sculpted-chair',
    category: 'dining-room',
    categoryLabel: 'Dining Room Furniture',
    name: 'Konkan Sculpted Dining Chair',
    shortDesc: 'Ergonomic steam-bent backrest dining chair designed for long family gatherings.',
    longDesc:
      'Engineered for multi-hour dining comfort, the Konkan Chair combines a gently curved solid teak backrest with an optional vegetable-tanned saddle leather seat.',
    materials: 'Solid Teak, Saddle Leather',
    materialDetail: 'Solid Burma Teak · Full-Grain Vegetable-Tanned Saddle Leather',
    finishes: 'Hand-Rubbed Oil',
    colours: ['Cognac Leather', 'Forest Canvas', 'All Timber'],
    dimensions: 'W 52 × D 54 × H 81 cm',
    dimensionsDetail: 'W 52 × D 54 × H 81 cm · Seat Height 45 cm',
    img: STITCH_IMAGES.catDining,
    fallbackImg: LOCAL_IMAGES.diningSahyadri,
    photos: [
      { src: STITCH_IMAGES.catDining, fallback: LOCAL_IMAGES.diningSahyadri, label: 'Paired at dining table' },
      { src: LOCAL_IMAGES.diningSahyadri, fallback: LOCAL_IMAGES.diningSahyadri, label: 'Cognac leather upholstery' },
      { src: LOCAL_IMAGES.armchairKaveri, fallback: LOCAL_IMAGES.armchairKaveri, label: 'Teak joinery finish' },
    ],
    specs: [
      'Contoured backrest milled from solid 35 mm teak stock for lumbar support.',
      'Compact 52 cm width tucks cleanly beneath standard dining table aprons.',
      'Felt glides pre-fitted to protect marble, terrazzo, and hardwood floors.',
    ],
    care: [
      'Condition saddle leather twice a year with neutral beeswax balm.',
      'Wipe teak rails dry after damp cleaning.',
    ],
    related: ['sahyadri-dining-table', 'deccan-credenza', 'kaveri-cane-armchair'],
  },
  {
    slug: 'deccan-credenza',
    category: 'dining-room',
    categoryLabel: 'Dining Room Furniture',
    name: 'Deccan Cane Sideboard',
    shortDesc: 'Four-door dining credenza with breathable cane panels and adjustable solid-wood shelving.',
    longDesc:
      'Built for dining rooms and living salons alike, the Deccan Sideboard conceals tableware and linens behind ventilated Indonesian rattan cane doors framed in Burma teak.',
    materials: 'Burma Teak, Rattan Webbing',
    materialDetail: 'Solid Burma Teak Frame · Natural Rattan Webbing · Soft-Close Brass Hinges',
    finishes: 'Warm Teak Stain',
    colours: ['Natural Teak', 'Ebonized Oak'],
    dimensions: 'W 180 × D 48 × H 82 cm',
    dimensionsDetail: 'W 180 × D 48 × H 82 cm · 4 Doors · Adjustable Shelves',
    img: STITCH_IMAGES.catLiving,
    fallbackImg: LOCAL_IMAGES.diningSahyadri,
    photos: [
      { src: STITCH_IMAGES.catLiving, fallback: LOCAL_IMAGES.diningSahyadri, label: 'Salon credenza view' },
      { src: LOCAL_IMAGES.diningSahyadri, fallback: LOCAL_IMAGES.diningSahyadri, label: 'Dining room backdrop' },
      { src: LOCAL_IMAGES.armchairKaveri, fallback: LOCAL_IMAGES.armchairKaveri, label: 'Rattan cane detail' },
    ],
    specs: [
      'Breathable woven cane doors prevent mustiness during humid monsoon months.',
      'Rear cable pass-through cutouts allow use as a low-profile media console.',
      'Adjustable solid timber interior shelves on machined brass pins.',
    ],
    care: [
      'Dust cane doors with a soft brush; avoid pressing sharp objects into webbing.',
      'Use mats under ceramic planters or decorative vessels on the top surface.',
    ],
    related: ['sahyadri-dining-table', 'konkan-sculpted-chair', 'malhar-fluted-nightstand'],
  },

  // Office
  {
    slug: 'arth-writing-desk',
    category: 'office',
    categoryLabel: 'Office Furniture',
    name: 'Arth Executive Writing Desk',
    shortDesc: 'Minimalist home-study desk with concealed cable channel and fluted stationery drawers.',
    longDesc:
      'A quiet, clutter-free writing desk featuring fluted solid-oak drawer fronts, brushed brass pulls, and a concealed rear cable trough.',
    materials: 'White Oak, Brushed Brass',
    materialDetail: 'Solid White Oak · Brushed Brass Hardware',
    finishes: 'Matte Polyurethane · Natural Oil',
    colours: ['Natural White Oak', 'Smoked Walnut'],
    dimensions: 'W 160 × D 75 × H 75 cm',
    dimensionsDetail: 'W 160 × D 75 × H 75 cm · Knee Clearance 64 cm',
    img: STITCH_IMAGES.prodDeskStudy,
    fallbackImg: LOCAL_IMAGES.craftWorkshop,
    photos: [
      { src: STITCH_IMAGES.prodDeskStudy, fallback: LOCAL_IMAGES.craftWorkshop, label: 'Study desk view' },
      { src: STITCH_IMAGES.catOffice, fallback: LOCAL_IMAGES.craftWorkshop, label: 'Home study context' },
      { src: LOCAL_IMAGES.craftWorkshop, fallback: LOCAL_IMAGES.craftWorkshop, label: 'Joinery detail' },
    ],
    specs: [
      'Two soft-close dovetail drawers with felt-lined stationery trays.',
      'Flip-top solid brass grommet for laptop and lamp cords.',
      'Matte polyurethane topcoat resists coffee rings and pen indentation.',
    ],
    care: [
      'Use a leather desk blotter under heavy writing or monitor stands.',
      'Dust with a dry microfiber cloth along the wood grain.',
    ],
    related: ['bodhi-study-chair', 'samvad-bookcase', 'sahyadri-dining-table'],
  },
  {
    slug: 'bodhi-study-chair',
    category: 'office',
    categoryLabel: 'Office Furniture',
    name: 'Bodhi Leather Study Chair',
    shortDesc: 'Supportive timber-framed task chair upholstered in vegetable-tanned full-grain leather.',
    longDesc:
      'Designed for residential libraries and architectural studios, the Bodhi Study Chair trades plastic task-chair aesthetics for sculpted Burma teak and breathable full-grain leather.',
    materials: 'Burma Teak, Full-Grain Leather',
    materialDetail: 'Solid Burma Teak Frame · Full-Grain Vegetable-Tanned Leather · Brass Swivel',
    finishes: 'Satin Oil',
    colours: ['Saddle Tan', 'Deep Olive', 'Charcoal'],
    dimensions: 'W 62 × D 64 × H 86 cm',
    dimensionsDetail: 'W 62 × D 64 × H 86 cm · Seat Height 46 cm',
    img: STITCH_IMAGES.catOffice,
    fallbackImg: LOCAL_IMAGES.armchairKaveri,
    photos: [
      { src: STITCH_IMAGES.catOffice, fallback: LOCAL_IMAGES.armchairKaveri, label: 'Home office pairing' },
      { src: STITCH_IMAGES.prodDeskStudy, fallback: LOCAL_IMAGES.craftWorkshop, label: 'Study desk pairing' },
      { src: LOCAL_IMAGES.armchairKaveri, fallback: LOCAL_IMAGES.armchairKaveri, label: 'Teak armrest detail' },
    ],
    specs: [
      'Ergonomic lumbar curvature upholstered in high-density molded foam and full-grain leather.',
      'Available with fixed sculpted timber legs or concealed brass swivel base.',
      'Arms shaped to slide cleanly under 75 cm writing desks.',
    ],
    care: [
      'Wipe leather weekly with a dry soft cloth and condition biannually.',
      'Keep away from direct heating vents or harsh afternoon window glare.',
    ],
    related: ['arth-writing-desk', 'samvad-bookcase', 'konkan-sculpted-chair'],
  },
  {
    slug: 'samvad-bookcase',
    category: 'office',
    categoryLabel: 'Office Furniture',
    name: 'Samvad Architectural Bookcase',
    shortDesc: 'Open-back five-tier library shelving system with solid brass upright pins.',
    longDesc:
      'An airy floor-to-eye-level shelving system crafted from seasoned solid teak planks and machined brass collars, equally suited to books, ceramics, and room division.',
    materials: 'Solid Teak, Brass Hardware',
    materialDetail: 'Solid Burma Teak · Turned Solid Brass Spacers · Anti-Tip Wall Anchors',
    finishes: 'Natural Matte Oil',
    colours: ['Golden Teak', 'Walnut Stain'],
    dimensions: 'W 120 × D 36 × H 195 cm',
    dimensionsDetail: 'W 120 × D 36 × H 195 cm · 5 Tiers (34 cm clearance)',
    img: STITCH_IMAGES.prodDeskStudy,
    fallbackImg: LOCAL_IMAGES.craftWorkshop,
    photos: [
      { src: STITCH_IMAGES.prodDeskStudy, fallback: LOCAL_IMAGES.craftWorkshop, label: 'Library composition' },
      { src: STITCH_IMAGES.catOffice, fallback: LOCAL_IMAGES.craftWorkshop, label: 'Study storage' },
      { src: LOCAL_IMAGES.craftWorkshop, fallback: LOCAL_IMAGES.craftWorkshop, label: 'Solid plank finish' },
    ],
    specs: [
      '28 mm thick solid teak shelves resist sagging under heavy art monographs.',
      'Modular brass upright spacers allow custom tier spacing upon order.',
      'Includes concealed brass wall-restraint brackets for seismic safety.',
    ],
    care: [
      'Dust shelves regularly and distribute heavy hardcovers evenly across tiers.',
      'Wipe brass collars with a dry cloth to allow natural warm patina.',
    ],
    related: ['arth-writing-desk', 'bodhi-study-chair', 'deccan-credenza'],
  },

  // Outdoor
  {
    slug: 'verandah-teak-lounger',
    category: 'outdoor',
    categoryLabel: 'Outdoor Furniture',
    name: 'Verandah Teak Lounge Chair',
    shortDesc: 'Weather-seasoned plantation teak lounge chair with quick-dry Sunbrella cushions.',
    longDesc:
      'Built for covered verandahs, courtyard gardens, and coastal terraces, pairing marine-oiled Grade-A teak with breathable quick-dry outdoor cushions.',
    materials: 'Grade-A Teak, Outdoor Olefin',
    materialDetail: 'Grade-A Plantation Teak · UV-Resistant Solution-Dyed Olefin Fabric',
    finishes: 'Marine Weather Oil',
    colours: ['Ivory Canvas', 'Terracotta', 'Sage'],
    dimensions: 'W 78 × D 86 × H 74 cm',
    dimensionsDetail: 'W 78 × D 86 × H 74 cm · Seat Height 40 cm',
    img: STITCH_IMAGES.catOutdoor,
    fallbackImg: LOCAL_IMAGES.armchairKaveri,
    photos: [
      { src: STITCH_IMAGES.catOutdoor, fallback: LOCAL_IMAGES.armchairKaveri, label: 'Terrace verandah' },
      { src: LOCAL_IMAGES.armchairKaveri, fallback: LOCAL_IMAGES.armchairKaveri, label: 'Teak profile' },
      { src: LOCAL_IMAGES.heroLiving, fallback: LOCAL_IMAGES.heroLiving, label: 'Indoor-outdoor transition' },
    ],
    specs: [
      'Slatted seat deck promotes rapid airflow and monsoon rainwater drainage.',
      'Reticulated quick-dry foam cushion core resists mildew and UV fading.',
      'Marine-grade 316 stainless steel concealed fasteners.',
    ],
    care: [
      'Brush off dust and dry leaves after windy afternoons.',
      'Store cushions indoors during heavy monsoon downpours and re-oil teak yearly.',
    ],
    related: ['monsoon-daybed', 'courtyard-bistro-set', 'kaveri-cane-armchair'],
  },
  {
    slug: 'monsoon-daybed',
    category: 'outdoor',
    categoryLabel: 'Outdoor Furniture',
    name: 'Monsoon Covered Terrace Daybed',
    shortDesc: 'Deep verandah daybed engineered with slatted drainage and mildew-resistant bolster pillows.',
    longDesc:
      'Inspired by classic Konkan and Alibaug verandah charpais, reimagined in wide-slat Grade-A teak and deep outdoor acrylic bolsters.',
    materials: 'Grade-A Teak, Solution-Dyed Acrylic',
    materialDetail: 'Grade-A Teak · Sunbrella Solution-Dyed Acrylic · Quick-Dry Core',
    finishes: 'Natural Unfinished / Marine Oil',
    colours: ['Stone Grey', 'Oatmeal'],
    dimensions: 'W 200 × D 105 × H 70 cm',
    dimensionsDetail: 'W 200 × D 105 × H 70 cm · Bolster Set Included',
    img: STITCH_IMAGES.catOutdoor,
    fallbackImg: LOCAL_IMAGES.sofaAarav,
    photos: [
      { src: STITCH_IMAGES.catOutdoor, fallback: LOCAL_IMAGES.sofaAarav, label: 'Verandah daybed' },
      { src: LOCAL_IMAGES.sofaAarav, fallback: LOCAL_IMAGES.sofaAarav, label: 'Cushion silhouette' },
      { src: LOCAL_IMAGES.heroLiving, fallback: LOCAL_IMAGES.heroLiving, label: 'Terrace living' },
    ],
    specs: [
      'Deep 105 cm lounge platform doubles as an afternoon guest daybed.',
      'Includes two cylindrical side bolsters and three lumbar cushions.',
      'Left unfinished to silver gracefully outdoors, or sealed in golden marine oil.',
    ],
    care: [
      'Wash removable cushion covers on a gentle cold cycle.',
      'Clean teak frame seasonally with mild soap and a soft nylon brush.',
    ],
    related: ['verandah-teak-lounger', 'courtyard-bistro-set', 'aarav-lounge-sofa'],
  },
  {
    slug: 'courtyard-bistro-set',
    category: 'outdoor',
    categoryLabel: 'Outdoor Furniture',
    name: 'Courtyard Bistro Table',
    shortDesc: 'Compact round slatted teak table built for sunlit balconies and garden terraces.',
    longDesc:
      'Sized gracefully for urban apartment balconies and morning coffee courtyards, the Courtyard Bistro Table features radial teak slats and mortised X-frame legs.',
    materials: 'Solid Plantation Teak',
    materialDetail: 'Solid Plantation Teak · Brass Umbrella Cap · Weather-Sealed Oil',
    finishes: 'Weather-Sealed Oil',
    colours: ['Natural Teak'],
    dimensions: 'Dia 95 × H 74 cm',
    dimensionsDetail: 'Dia 95 × H 74 cm · Seats 2 to 4 Guests',
    img: LOCAL_IMAGES.diningSahyadri,
    fallbackImg: LOCAL_IMAGES.diningSahyadri,
    photos: [
      { src: LOCAL_IMAGES.diningSahyadri, fallback: LOCAL_IMAGES.diningSahyadri, label: 'Teak grain & finish' },
      { src: STITCH_IMAGES.catOutdoor, fallback: LOCAL_IMAGES.armchairKaveri, label: 'Courtyard placement' },
      { src: LOCAL_IMAGES.craftWorkshop, fallback: LOCAL_IMAGES.craftWorkshop, label: 'Workshop joinery' },
    ],
    specs: [
      '4 mm expansion gaps between slats prevent pooling during rain.',
      'Weighted pedestal footpads ensure stability on stone pavers.',
    ],
    care: [
      'Apply teak weather oil before and after monsoon season to maintain golden hue.',
    ],
    related: ['verandah-teak-lounger', 'monsoon-daybed', 'sahyadri-dining-table'],
  },

  // Luxury
  {
    slug: 'solstice-curved-sofa',
    category: 'luxury',
    categoryLabel: 'Luxury Furniture',
    name: 'Solstice Curved Velvet Sofa',
    shortDesc: 'Statement crescent salon sofa upholstered in Italian cotton velvet over a recessed brass plinth.',
    longDesc:
      'Created for double-height living salons and formal entertaining spaces, the Solstice Curved Sofa sweeps gently in a social arc atop a recessed satin brass plinth.',
    materials: 'Kiln-Dried Teak, Cotton Velvet, Brass',
    materialDetail: 'Kiln-Dried Burma Teak Internal Frame · Italian Cotton Velvet · Satin Brass Plinth',
    finishes: 'Brushed Brass · Smoked Walnut',
    colours: ['Deep Forest Velvet', 'Burnished Amber', 'Ivory'],
    dimensions: 'W 265 × D 110 × H 76 cm',
    dimensionsDetail: 'W 265 × D 110 × H 76 cm · Custom Radius Available',
    img: STITCH_IMAGES.catLuxury,
    fallbackImg: LOCAL_IMAGES.sofaAarav,
    photos: [
      { src: STITCH_IMAGES.catLuxury, fallback: LOCAL_IMAGES.sofaAarav, label: 'Luxury salon view' },
      { src: LOCAL_IMAGES.heroLiving, fallback: LOCAL_IMAGES.heroLiving, label: 'Architectural setting' },
      { src: LOCAL_IMAGES.sofaAarav, fallback: LOCAL_IMAGES.sofaAarav, label: 'Upholstery craftsmanship' },
    ],
    specs: [
      'Hand-built curved solid timber frame with 8-way coil-and-webbing suspension.',
      '100% Italian cotton-pile velvet rated at 60,000 Martindale rubs.',
      'Recessed 40 mm brushed brass shadow-gap plinth.',
    ],
    care: [
      'Brush velvet pile gently in one direction with a soft garment brush.',
      'Professional dry upholstery cleaning recommended every 18 months.',
    ],
    related: ['aurum-travertine-console', 'atelier-bar-cabinet', 'narmada-travertine-table'],
  },
  {
    slug: 'aurum-travertine-console',
    category: 'luxury',
    categoryLabel: 'Luxury Furniture',
    name: 'Aurum Fluted Marble Console',
    shortDesc: 'Gallery entryway console crafted from honed travertine marble with hand-inlaid brass.',
    longDesc:
      'A sculptural foyer and gallery console combining fluted solid timber columns, a thick honed travertine top, and subtle hand-inlaid solid brass fillets.',
    materials: 'Italian Travertine, Solid Brass',
    materialDetail: 'Honed Italian Travertine · Solid Brass Inlay · Smoked Walnut Columns',
    finishes: 'Honed Stone · Satin Brass',
    colours: ['Warm Travertine'],
    dimensions: 'W 165 × D 42 × H 84 cm',
    dimensionsDetail: 'W 165 × D 42 × H 84 cm · Slim 42 cm Foyer Depth',
    img: STITCH_IMAGES.catLuxury,
    fallbackImg: LOCAL_IMAGES.heroLiving,
    photos: [
      { src: STITCH_IMAGES.catLuxury, fallback: LOCAL_IMAGES.heroLiving, label: 'Foyer vignette' },
      { src: LOCAL_IMAGES.heroLiving, fallback: LOCAL_IMAGES.heroLiving, label: 'Travertine texture' },
      { src: LOCAL_IMAGES.craftWorkshop, fallback: LOCAL_IMAGES.craftWorkshop, label: 'Brass inlay craft' },
    ],
    specs: [
      'Slim 42 cm profile proportioned cleanly for apartment foyers and corridors.',
      'Hand-inlaid 3 mm solid brass flush lines across the stone apron.',
      'Concealed wall-tie anchor for heavy sculptural lamp placement.',
    ],
    care: [
      'Wipe stone with pH-neutral stone soap; polish brass gently with a dry cloth.',
    ],
    related: ['solstice-curved-sofa', 'atelier-bar-cabinet', 'narmada-travertine-table'],
  },
  {
    slug: 'atelier-bar-cabinet',
    category: 'luxury',
    categoryLabel: 'Luxury Furniture',
    name: 'Atelier Burl & Brass Bar Cabinet',
    shortDesc: 'Bespoke entertaining cabinet featuring book-matched walnut burl doors and stone prep surface.',
    longDesc:
      'An heirloom entertaining cabinet wrapped in book-matched walnut burl, opening to reveal an illuminated travertine mixing deck, stemware racks, and brass bottle rails.',
    materials: 'Walnut Burl, Travertine, Brass',
    materialDetail: 'Book-Matched Walnut Burl · Solid Walnut Carcass · Honed Travertine · Brass',
    finishes: 'Hand-French Polish',
    colours: ['Book-Matched Walnut'],
    dimensions: 'W 110 × D 50 × H 145 cm',
    dimensionsDetail: 'W 110 × D 50 × H 145 cm · Internal Warm LED Illumination',
    img: LOCAL_IMAGES.armchairKaveri,
    fallbackImg: LOCAL_IMAGES.armchairKaveri,
    photos: [
      { src: LOCAL_IMAGES.armchairKaveri, fallback: LOCAL_IMAGES.armchairKaveri, label: 'Atelier craft' },
      { src: STITCH_IMAGES.catLuxury, fallback: LOCAL_IMAGES.heroLiving, label: 'Reserve collection styling' },
      { src: LOCAL_IMAGES.craftWorkshop, fallback: LOCAL_IMAGES.craftWorkshop, label: 'Hand-finished timber' },
    ],
    specs: [
      'Book-matched walnut burl doors with 180-degree concealed brass pivot hinges.',
      'Pull-out honed travertine preparation shelf resistant to spills.',
      'Dovetail glassware drawer and solid brass bottle retainers.',
    ],
    care: [
      'Wipe French-polished surfaces with a soft chamois cloth; avoid alcohol splashes on exterior burl.',
    ],
    related: ['solstice-curved-sofa', 'aurum-travertine-console', 'deccan-credenza'],
  },
];

export interface BlogArticleSummary {
  slug: string;
  route: string;
  category: string;
  readTime: string;
  author: string;
  authorRole: string;
  publishedDate: string;
  title: string;
  excerpt: string;
  homeExcerpt: string;
  image: string;
  fallbackImage: string;
  imageAlt: string;
  caption: string;
}

export const BLOG_ARTICLES: BlogArticleSummary[] = [
  {
    slug: 'how-to-choose-the-perfect-sofa',
    route: '/blogs/how-to-choose-the-perfect-sofa',
    category: 'BUYING GUIDE',
    readTime: '8 MIN READ',
    author: 'Ananya Deshmukh',
    authorRole: 'Lead Interior Architect',
    publishedDate: 'November 18, 2026',
    title: 'How to Choose the Perfect Sofa for Your Living Room',
    excerpt:
      'A comprehensive guide covering sofa silhouettes, accurate room measurements, kiln-dried hardwood frames, upholstery Martindale ratings, seat depth ergonomics, and the most common sizing mistakes homeowners make.',
    homeExcerpt:
      'Room measurements, frame timbers, upholstery weaves, and common sizing mistakes explained.',
    image: LOCAL_IMAGES.sofaSwatches,
    fallbackImage: LOCAL_IMAGES.sofaSwatches,
    imageAlt:
      'Belgian bouclé, forest velvet, and linen sofa swatches beside a brass tape measure, teak samples, and floor plan',
    caption: 'Measuring your floor plan and testing upholstery swatches beside seasoned Burma teak and walnut blocks.',
  },
  {
    slug: 'modern-furniture-trends-india',
    route: '/blogs/modern-furniture-trends-india',
    category: 'INTERIORS',
    readTime: '7 MIN READ',
    author: 'Vikramaditya Joshi',
    authorRole: 'Design Director',
    publishedDate: 'December 2, 2026',
    title: '5 Modern Furniture Trends Transforming Indian Homes',
    excerpt:
      'Explore how warm minimalism, natural Burma teak and cane pairings, multifunctional dining-study spaces, earthy neutral palettes, and sustainable heirloom craft are reshaping residences across India.',
    homeExcerpt:
      'From warm minimalism and natural cane to multifunctional timber pieces for urban residences.',
    image: STITCH_IMAGES.catOffice,
    fallbackImage: LOCAL_IMAGES.puneDining,
    imageAlt:
      'Warm minimalist Indian hybrid study and living space with solid oak timber desk and natural daylight',
    caption: 'Warm minimalism: multifunctional solid-wood furniture styled with calm earthy textures and daylight.',
  },
  {
    slug: 'solid-wood-vs-engineered-wood',
    route: '/blogs/solid-wood-vs-engineered-wood',
    category: 'MATERIALS',
    readTime: '8 MIN READ',
    author: 'Rajesh Kulkarni',
    authorRole: 'Master Woodworker',
    publishedDate: 'December 10, 2026',
    title: 'Solid Wood vs Engineered Wood: Which Is Better for Your Furniture?',
    excerpt:
      'An unvarnished technical comparison of solid Burma teak and walnut against BWR plywood, HDHMR, MDF, and particleboard—examining moisture resistance, screw-holding strength, longevity, and ideal room applications.',
    homeExcerpt:
      'An honest comparison of Burma teak, marine plywood, MDF, and particleboard for Indian climates.',
    image: STITCH_IMAGES.blogWoodGrains,
    fallbackImage: LOCAL_IMAGES.craftWorkshop,
    imageAlt:
      'Side-by-side grain comparison of solid Burma teak, American walnut, and multi-ply engineered wood',
    caption: 'Cross-section comparison: solid Burma teak, walnut, and multi-ply birch engineered board.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      '“The Sahyadri dining table has anchored our home for two years now. The chamfered teak edge and matte oil finish feel warmer every season.”',
    name: 'Meera & Rohan Kulkarni',
    location: 'Koregaon Park, Pune',
  },
  {
    quote:
      '“As an interior studio, we specify CASAORA for clients who want custom sofa depths without sacrificing crisp joinery.”',
    name: 'Siddharth Nair, Principal Architect',
    location: 'Indiranagar, Bengaluru',
  },
  {
    quote:
      '“From swatch selection to delivery in Bandra, the consultation felt unhurried and deeply knowledgeable. Nothing felt mass-produced.”',
    name: 'Kavita & Arjun Mehta',
    location: 'Bandra West, Mumbai',
  },
];

export const DESIGN_PROCESS_STEPS = [
  {
    step: 'STEP 01',
    title: 'Design Consultation',
    desc: 'Share your floor plan, room dimensions, and preferred pieces via our enquiry desk.',
  },
  {
    step: 'STEP 02',
    title: 'Material & Swatch Curation',
    desc: 'Select your timber species, natural oil finish, and upholstery swatches with our specialists.',
  },
  {
    step: 'STEP 03',
    title: 'Atelier Craftsmanship',
    desc: 'Your furniture is built to order over 4–6 weeks in our Nashik workshop.',
  },
  {
    step: 'STEP 04',
    title: 'White-Glove Placement',
    desc: 'Delivered, assembled, and positioned in your home with care instructions.',
  },
];
