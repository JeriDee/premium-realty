/* ════════════════════════════════════════════════════════════════════════
   PROPERTY DATA — PLACEHOLDER CONTENT
   ────────────────────────────────────────────────────────────────────────
   All property names, prices, locations and descriptions are fictional
   placeholders. Replace this dataset with your real portfolio.
   Images are high-quality placeholder photography from Unsplash.

   Rebranding tips:
   • Keep the `Property` shape intact — everything else reads from it.
   • `amenities` values must match keys in
     `components/properties/AmenityIcon.tsx` to render an icon; unknown
     values fall back to a default icon gracefully.
   ════════════════════════════════════════════════════════════════════════ */

export type PropertyType =
  | "Apartment"
  | "Villa"
  | "Duplex"
  | "Penthouse"
  | "Detached House";

export type PropertyStatus = "For Sale" | "For Rent" | "New Launch" | "Exclusive";

export interface PaymentStage {
  stage: string;
  /** Absolute amount in naira (already calculated from the list price). */
  amount: number;
  /** Short human explanation of this stage. */
  description: string;
}

export interface Property {
  id: string;
  slug: string;
  title: string;
  /** Fictional list price in naira. */
  price: number;
  /** Display suffix, e.g. "/ year" for rentals. */
  priceSuffix?: string;
  type: PropertyType;
  status: PropertyStatus;
  location: string;
  city: string;
  description: string;
  bedrooms: number;
  bathrooms: number;
  /** Floor area in square metres. */
  area: number;
  yearBuilt: number;
  /** Hero / card image. */
  image: string;
  gallery: string[];
  /** Items rendered as icons (see AmenityIcon.tsx). */
  amenities: string[];
  /** Additional descriptive features rendered as a checklist. */
  features: string[];
  paymentPlan: PaymentStage[];
  featured?: boolean;
}

/* ── Image helpers ─────────────────────────────────────────────────── */

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

/* Luxury exteriors */
const EXT = {
  villaPool: u("photo-1512917774080-9991f1c4c750"),
  duskHome: u("photo-1600596542815-ffad4c1539a9"),
  glassHouse: u("photo-1600585154340-be6161a56a0c"),
  villaNight: u("photo-1613490493576-7fde63acd811"),
  modernFront: u("photo-1580587771525-78b9dba3b914"),
  lawnHouse: u("photo-1564013799919-ab600027ffc6"),
  whiteFacade: u("photo-1570129477492-45c003edd2be"),
  brickHome: u("photo-1600566753190-17f0baa2a6c3"),
  warmNight: u("photo-1600047509807-ba8f99d2cdde"),
  poolAerial: u("photo-1560518883-ce09059eeffa"),
  modernArchi: u("photo-1523217582562-09d0def993a6"),
  poolEvening: u("photo-1600573472592-401b489a3cdc"),
  villaDay: u("photo-1613977257363-707ba9348227"),
  poolHouse: u("photo-1582268611958-ebfd161ef9cf"),
};

/* Luxury interiors */
const INT = {
  living1: u("photo-1600607687939-ce8a6c25118c"),
  living2: u("photo-1600607687644-aac4c3eac7f4"),
  lounge: u("photo-1600210492486-724fe5c67fb0"),
  hall: u("photo-1600607687920-4e2a09cf159d"),
  sofa: u("photo-1586023492125-27b2c045efd7"),
  stairLight: u("photo-1600585152220-90363fe7e115"),
  kitchen1: u("photo-1556912167-f556f1f39fdf"),
  bath1: u("photo-1600566753086-00f18fb6b3ea"),
  bath2: u("photo-1615873968403-89e068629265"),
  bath3: u("photo-1584622650111-993a426fbf0a"),
  salon: u("photo-1618221195710-dd6b41faaea6"),
  minimal: u("photo-1616486338812-3dadae4b4ace"),
  cozy: u("photo-1616594039964-ae9021a400a0"),
  apartment: u("photo-1502672260266-1c1ef2d93688"),
  livingRoom: u("photo-1493809842364-78817add7ffb"),
  bedroom1: u("photo-1567016432779-094069958ea5"),
  bedroom2: u("photo-1540518614846-7eded433c457"),
  bedroom3: u("photo-1505693416388-ac5ce068fe85"),
  loungeDark: u("photo-1522708323590-d24dbb6b0267"),
  bathSpa: u("photo-1613545325278-f24b0cae1224"),
  warmRoom: u("photo-1554995207-c18c203602cb"),
};

/* ── Payment plan helpers ──────────────────────────────────────────── */

/** Standard staged payment plan for a sale, proportional to the price. */
function salePlan(price: number): PaymentStage[] {
  return [
    {
      stage: "Reservation Fee",
      amount: price * 0.1,
      description: "Non-refundable booking fee paid to reserve the unit.",
    },
    {
      stage: "Initial Deposit",
      amount: price * 0.25,
      description: "Payable within 30 days of reservation.",
    },
    {
      stage: "Progress Payments",
      amount: price * 0.35,
      description: "Spread across construction milestones.",
    },
    {
      stage: "Balance on Handover",
      amount: price * 0.3,
      description: "Cleared upon completion and keys handover.",
    },
  ];
}

/** Typical rental structure: annual rent in advance + refundable caution. */
function rentPlan(annualRent: number): PaymentStage[] {
  return [
    {
      stage: "Annual Rent",
      amount: annualRent,
      description: "Full year's rent payable in advance.",
    },
    {
      stage: "Caution Deposit",
      amount: annualRent * 0.1,
      description: "Refundable at the end of the tenancy.",
    },
    {
      stage: "Legal & Agreement",
      amount: 250000,
      description: "Administrative and legal documentation fees.",
    },
  ];
}

/* ── Common amenity/feature phrases ─────────────────────────────────── */

const FEATURES = {
  premium: [
    "Smart home automation throughout",
    "Imported premium fittings and finishes",
    "Floor-to-ceiling double-glazed windows",
    "Designer lighting and wardrobes",
    "Distributed audio and smart climate control",
    "Energy-efficient architecture",
  ],
  outdoor: [
    "Private rooftop terrace and leisure deck",
    "Landscaped gardens with mature planting",
    "Outdoor entertaining area",
    "Secure gated perimeter",
  ],
  lifestyle: [
    "State-of-the-art fitness and wellness space",
    "Private cinema lounge",
    "Resident concierge and guest lounge",
    "Children's play and recreation area",
  ],
};

/* ── Portfolio ──────────────────────────────────────────────────────── */

export const properties: Property[] = [
  {
    id: "1",
    slug: "the-crown-residence",
    title: "The Crown Residence",
    price: 1480000000,
    type: "Penthouse",
    status: "New Launch",
    location: "Banana Island, Lagos",
    city: "Lagos",
    description:
      "A landmark sky penthouse on Banana Island with panoramic waterfront views, private lift and an entertainer's terrace. Finished to exacting international standards with Italian marble, bespoke joinery and a dedicated concierge floor.",
    bedrooms: 6,
    bathrooms: 8,
    area: 985,
    yearBuilt: 2026,
    image: EXT.villaNight,
    gallery: [EXT.villaNight, INT.living1, INT.stairLight, INT.salon, EXT.poolEvening, INT.bath2],
    amenities: [
      "Swimming Pool",
      "Private Lift",
      "Home Theatre",
      "Smart Home",
      "24/7 Security",
      "Wine Cellar",
      "Gym & Wellness",
      "Staff Quarters",
      "Backup Power",
      "Private Parking",
    ],
    features: [
      ...FEATURES.premium,
      "Front-row waterfront position with unobstructed views",
      "Private terrace with plunge pool",
      "Two floors of exclusive penthouse living",
      "Dedicated service lift and staff access",
      ...FEATURES.lifestyle,
    ],
    paymentPlan: salePlan(1480000000),
    featured: true,
  },
  {
    id: "2",
    slug: "serene-gardens-villa",
    title: "Serene Gardens Villa",
    price: 985000000,
    type: "Villa",
    status: "For Sale",
    location: "Ikoyi, Lagos",
    city: "Lagos",
    description:
      "An elegant five-bedroom family villa set within a manicured private garden on a quiet Ikoyi street. Generous entertaining rooms, a gourmet kitchen and a sun-drenched pool terrace define this timeless residence.",
    bedrooms: 5,
    bathrooms: 6,
    area: 720,
    yearBuilt: 2024,
    image: EXT.villaPool,
    gallery: [EXT.villaPool, INT.livingRoom, INT.kitchen1, INT.bath2, EXT.glassHouse, INT.bedroom2],
    amenities: [
      "Swimming Pool",
      "Landscaped Garden",
      "Smart Home",
      "24/7 Security",
      "Backup Power",
      "Borehole Water",
      "Private Parking",
      "Air Conditioning",
      "Concierge Service",
      "High-Speed Internet",
    ],
    features: [
      ...FEATURES.premium,
      "Sunlit private pool terrace",
      "Family living and formal lounge on two floors",
      "Landscaped gardens with outdoor entertaining area",
      "Staff quarters with separate access",
      ...FEATURES.outdoor,
    ],
    paymentPlan: salePlan(985000000),
    featured: true,
  },
  {
    id: "3",
    slug: "azure-lagoon-residences",
    title: "Azure Lagoon Residences",
    price: 320000000,
    type: "Apartment",
    status: "New Launch",
    location: "Victoria Island, Lagos",
    city: "Lagos",
    description:
      "Brand-new three-bedroom apartments in a boutique low-rise on Victoria Island with lagoon-facing balconies, rooftop infinity pool and wellness deck. A refined lock-and-leave lifestyle for the modern professional.",
    bedrooms: 3,
    bathrooms: 3,
    area: 210,
    yearBuilt: 2026,
    image: EXT.duskHome,
    gallery: [EXT.duskHome, INT.apartment, INT.hall, INT.kitchen1, INT.loungeDark, INT.bedroom1],
    amenities: [
      "Swimming Pool",
      "Gym & Wellness",
      "Smart Home",
      "24/7 Security",
      "Backup Power",
      "Borehole Water",
      "High-Speed Internet",
      "Concierge Service",
      "Private Parking",
      "Residents' Lounge",
    ],
    features: [
      "Rooftop infinity pool and wellness deck",
      "Lagoon-facing balcony in every unit",
      "Boutique low-rise with 14 apartments only",
      "Full smart-home pre-wiring and energy meters",
      ...FEATURES.premium,
    ],
    paymentPlan: salePlan(320000000),
    featured: true,
  },
  {
    id: "4",
    slug: "the-ivory-penthouse",
    title: "The Ivory Penthouse",
    price: 540000000,
    type: "Penthouse",
    status: "For Sale",
    location: "Asokoro, Abuja",
    city: "Abuja",
    description:
      "A serene full-floor penthouse in the heart of Asokoro with sweeping views over the city's green belt. Quiet corridors, warm natural light and a private rooftop garden make this an exceptional urban retreat.",
    bedrooms: 4,
    bathrooms: 5,
    area: 480,
    yearBuilt: 2023,
    image: EXT.warmNight,
    gallery: [EXT.warmNight, INT.salon, INT.living2, INT.bathSpa, EXT.modernArchi, INT.bedroom3],
    amenities: [
      "Private Lift",
      "Smart Home",
      "24/7 Security",
      "Backup Power",
      "Private Parking",
      "Air Conditioning",
      "High-Speed Internet",
      "Landscaped Garden",
    ],
    features: [
      "Full-floor private penthouse access",
      "Private rooftop garden with skyline views",
      ...FEATURES.premium,
      "Serene, tree-lined neighbourhood",
    ],
    paymentPlan: salePlan(540000000),
  },
  {
    id: "5",
    slug: "oakwood-estate-duplex",
    title: "Oakwood Estate Duplex",
    price: 395000000,
    type: "Duplex",
    status: "For Sale",
    location: "Lekki Phase 1, Lagos",
    city: "Lagos",
    description:
      "A spacious four-bedroom duplex in a gated community off Admiralty Way. Open-plan living, a functional family kitchen and easy access to Lekki's best schools, restaurants and beaches.",
    bedrooms: 4,
    bathrooms: 4,
    area: 380,
    yearBuilt: 2022,
    image: EXT.modernFront,
    gallery: [EXT.modernFront, INT.minimal, INT.kitchen1, INT.bedroom2, EXT.brickHome, INT.lounge],
    amenities: [
      "24/7 Security",
      "Backup Power",
      "Borehole Water",
      "Private Parking",
      "Air Conditioning",
      "High-Speed Internet",
      "Kids' Play Area",
      "Landscaped Garden",
    ],
    features: [
      "Gated community with round-the-clock security",
      "Open-plan kitchen and family living",
      "Private balcony off the master suite",
      "Excellent schools and amenities nearby",
      ...FEATURES.premium,
    ],
    paymentPlan: salePlan(395000000),
  },
  {
    id: "6",
    slug: "maison-lumiere",
    title: "Maison Lumière",
    price: 780000000,
    type: "Villa",
    status: "For Sale",
    location: "Maitama, Abuja",
    city: "Abuja",
    description:
      "A light-filled five-bedroom villa in a quiet Maitama cul-de-sac. French doors open onto a shaded terrace and private garden, while warm interiors in neutral stone and oak create effortless calm.",
    bedrooms: 5,
    bathrooms: 6,
    area: 640,
    yearBuilt: 2023,
    image: EXT.whiteFacade,
    gallery: [EXT.whiteFacade, INT.warmRoom, INT.bedroom1, INT.bath1, EXT.villaDay, INT.livingRoom],
    amenities: [
      "Swimming Pool",
      "Landscaped Garden",
      "Smart Home",
      "24/7 Security",
      "Backup Power",
      "Borehole Water",
      "Private Parking",
      "Staff Quarters",
    ],
    features: [
      "Quiet cul-de-sac position in Maitama",
      "French doors and floor-to-ceiling light",
      "Shaded terrace for year-round entertaining",
      ...FEATURES.premium,
      ...FEATURES.outdoor,
    ],
    paymentPlan: salePlan(780000000),
  },
  {
    id: "7",
    slug: "palm-grove-residence",
    title: "Palm Grove Residence",
    price: 420000000,
    type: "Detached House",
    status: "For Sale",
    location: "Magodo GRA, Lagos",
    city: "Lagos",
    description:
      "A handsome four-bedroom detached home on a generous plot in Magodo GRA. Double-height living, a separate study and a verdant private garden offer comfortable family living away from the city's pace.",
    bedrooms: 4,
    bathrooms: 4,
    area: 450,
    yearBuilt: 2021,
    image: EXT.lawnHouse,
    gallery: [EXT.lawnHouse, INT.living2, INT.kitchen1, INT.bedroom3, EXT.villaPool, INT.salon],
    amenities: [
      "Landscaped Garden",
      "24/7 Security",
      "Backup Power",
      "Borehole Water",
      "Private Parking",
      "Air Conditioning",
      "High-Speed Internet",
      "Kids' Play Area",
    ],
    features: [
      "Generous plot in a mature GRA neighbourhood",
      "Double-height entrance and formal dining",
      "Separate home office and guest study",
      ...FEATURES.premium,
    ],
    paymentPlan: salePlan(420000000),
  },
  {
    id: "8",
    slug: "harbour-view-penthouse",
    title: "Harbour View Penthouse",
    price: 18500000,
    priceSuffix: "/ year",
    type: "Penthouse",
    status: "For Rent",
    location: "Victoria Island, Lagos",
    city: "Lagos",
    description:
      "A fully furnished four-bedroom penthouse overlooking Lagos harbour. Offered on a premium annual lease with hotel-grade concierge, valet parking and access to the residents' rooftop pool.",
    bedrooms: 4,
    bathrooms: 4,
    area: 400,
    yearBuilt: 2022,
    image: EXT.poolAerial,
    gallery: [EXT.poolAerial, INT.livingRoom, INT.bedroom2, INT.bath3, INT.loungeDark, EXT.duskHome],
    amenities: [
      "Swimming Pool",
      "Gym & Wellness",
      "Smart Home",
      "24/7 Security",
      "Concierge Service",
      "High-Speed Internet",
      "Private Parking",
      "Air Conditioning",
    ],
    features: [
      "Fully furnished to a luxury standard",
      "Rooftop pool with harbour views",
      "Valet parking and concierge desk",
      "Hotel-grade housekeeping on request",
      ...FEATURES.premium,
    ],
    paymentPlan: rentPlan(18500000),
  },
  {
    id: "9",
    slug: "the-greenhouse-estate",
    title: "The Greenhouse Estate",
    price: 520000000,
    type: "Villa",
    status: "For Sale",
    location: "Oniru, Lagos",
    city: "Lagos",
    description:
      "A contemporary five-bedroom estate home in Oniru defined by glass, greenery and light. Curated gardens wrap a central courtyard pool, while the interior flows between living and leisure with quiet elegance.",
    bedrooms: 5,
    bathrooms: 5,
    area: 560,
    yearBuilt: 2024,
    image: EXT.glassHouse,
    gallery: [EXT.glassHouse, INT.stairLight, INT.salon, INT.bath1, EXT.poolEvening, INT.warmRoom],
    amenities: [
      "Swimming Pool",
      "Landscaped Garden",
      "Smart Home",
      "24/7 Security",
      "Backup Power",
      "Borehole Water",
      "Private Parking",
      "Staff Quarters",
      "Home Theatre",
    ],
    features: [
      "Courtyard pool wrapped by curated gardens",
      "Glass walls dissolve the boundary with nature",
      ...FEATURES.premium,
      ...FEATURES.outdoor,
    ],
    paymentPlan: salePlan(520000000),
  },
  {
    id: "10",
    slug: "royal-waters-residence",
    title: "Royal Waters Residence",
    price: 680000000,
    type: "Apartment",
    status: "Exclusive",
    location: "Banana Island, Lagos",
    city: "Lagos",
    description:
      "A rare three-bedroom apartment on Banana Island's exclusive waterfront. Rarely available, this residence offers direct water views, a private marina berth and access to the island's premier residents-only club.",
    bedrooms: 3,
    bathrooms: 4,
    area: 340,
    yearBuilt: 2023,
    image: EXT.poolEvening,
    gallery: [EXT.poolEvening, INT.lounge, INT.kitchen1, INT.bathSpa, EXT.villaNight, INT.bedroom1],
    amenities: [
      "Swimming Pool",
      "Gym & Wellness",
      "24/7 Security",
      "Private Lift",
      "Smart Home",
      "High-Speed Internet",
      "Private Parking",
      "Concierge Service",
      "Backup Power",
    ],
    features: [
      "Direct waterfront position with marina views",
      "Private berth available on request",
      "Residents' club and beach access",
      "Boutique building of twelve residences",
      ...FEATURES.premium,
    ],
    paymentPlan: salePlan(680000000),
  },
  {
    id: "11",
    slug: "sahara-residences",
    title: "Sahara Residences",
    price: 12000000,
    priceSuffix: "/ year",
    type: "Apartment",
    status: "For Rent",
    location: "Wuse 2, Abuja",
    city: "Abuja",
    description:
      "Smart, contemporary three-bedroom apartments in Wuse 2, minutes from the city's business and embassy districts. Bright open layouts, a compact gym and secure underground parking complete the offering.",
    bedrooms: 3,
    bathrooms: 3,
    area: 240,
    yearBuilt: 2022,
    image: EXT.modernArchi,
    gallery: [EXT.modernArchi, INT.apartment, INT.living2, INT.bedroom3, INT.kitchen1, EXT.warmNight],
    amenities: [
      "Gym & Wellness",
      "24/7 Security",
      "Backup Power",
      "High-Speed Internet",
      "Private Parking",
      "Air Conditioning",
      "Concierge Service",
    ],
    features: [
      "Prime Wuse 2 location near embassies and CBD",
      "Bright open-plan living spaces",
      "Secure underground parking",
      "On-site gym and residents' lounge",
      ...FEATURES.premium,
    ],
    paymentPlan: rentPlan(12000000),
  },
  {
    id: "12",
    slug: "meridian-villa",
    title: "Meridian Villa",
    price: 1250000000,
    type: "Villa",
    status: "For Sale",
    location: "Banana Island, Lagos",
    city: "Lagos",
    description:
      "The crowning residence on Banana Island: six bedrooms across three levels with a private cinema, spa, gym and staff wing. An architectural statement of uncompromising luxury with a dedicated private jetty.",
    bedrooms: 6,
    bathrooms: 7,
    area: 880,
    yearBuilt: 2025,
    image: EXT.villaDay,
    gallery: [EXT.villaDay, INT.salon, INT.bedroom2, INT.bathSpa, EXT.glassHouse, INT.stairLight],
    amenities: [
      "Swimming Pool",
      "Private Lift",
      "Home Theatre",
      "Gym & Wellness",
      "Smart Home",
      "24/7 Security",
      "Wine Cellar",
      "Staff Quarters",
      "Backup Power",
      "Private Parking",
    ],
    features: [
      "Three levels of bespoke living space",
      "Private cinema, spa and gym wing",
      "Private jetty and water access",
      "Staff wing with separate service entrance",
      ...FEATURES.premium,
      ...FEATURES.outdoor,
    ],
    paymentPlan: salePlan(1250000000),
    featured: true,
  },
];

/* ── Derived lookup helpers ─────────────────────────────────────────── */

export function getPropertyBySlug(slug: string): Property | undefined {
  return properties.find((p) => p.slug === slug);
}

export function getFeaturedProperties(count = 3): Property[] {
  return properties.filter((p) => p.featured).slice(0, count);
}

export function getLatestProperties(count = 4): Property[] {
  return properties.slice(-count).reverse();
}

export function getRelatedProperties(property: Property, count = 3): Property[] {
  const sameArea = properties.filter(
    (p) => p.id !== property.id && p.city === property.city
  );
  const sameType = properties.filter(
    (p) => p.id !== property.id && p.type === property.type
  );
  const related = [...sameArea, ...sameType.filter((p) => !sameArea.includes(p))];
  return related.slice(0, count);
}

export function getLocations(): string[] {
  return Array.from(new Set(properties.map((p) => p.location)));
}

export function getTypes(): PropertyType[] {
  return Array.from(new Set(properties.map((p) => p.type)));
}
