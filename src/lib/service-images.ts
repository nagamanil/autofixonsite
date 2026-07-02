export type ServiceImage = {
  src: string;
  alt: string;
  caption: string;
  category: "Paint Repair" | "Scratch Repair" | "Bumper Repair" | "Dent Repair" | "Gallery";
  kind?: "Before & After" | "Process" | "Portfolio";
};

export const serviceImageSets = {
  "paint-repair": {
    hero: {
      src: "/images/services/paint-repair-hero.webp",
      alt: "Professional auto paint repair in Orange County",
      caption: "Paint color matching and finish review for Orange County drivers.",
      category: "Paint Repair",
    },
    images: [
      {
        src: "/images/services/paint-color-matching.webp",
        alt: "Professional paint color matching for car paint repair in Orange County",
        caption: "Paint color matching for OEM-style refinishing.",
        category: "Paint Repair",
      },
      {
        src: "/images/services/paint-spraying.webp",
        alt: "Precision automotive paint spraying in Southern California",
        caption: "Controlled paint spraying for blended repair work.",
        category: "Paint Repair",
      },
      {
        src: "/images/services/paint-chip-repair.webp",
        alt: "Paint chip repair close up in Irvine California",
        caption: "Close-up paint chip repair before damage spreads.",
        category: "Paint Repair",
      },
      {
        src: "/images/services/paint-polishing.webp",
        alt: "Paint polishing process for auto paint repair in Los Angeles County",
        caption: "Final polishing for a cleaner, factory-like finish.",
        category: "Paint Repair",
      },
      {
        src: "/images/services/paint-before-after.webp",
        alt: "Auto paint repair before and after results in Southern California",
        caption: "Before and after paint repair transformation.",
        category: "Paint Repair",
        kind: "Before & After",
      },
    ],
  },
  "scratch-repair": {
    hero: {
      src: "/images/services/scratch-repair-hero.webp",
      alt: "Mobile scratch repair service in Irvine California",
      caption: "Scratch inspection and repair planning for local drivers.",
      category: "Scratch Repair",
    },
    images: [
      {
        src: "/images/services/scratch-removal.webp",
        alt: "Surface scratch removal and polishing in Orange County",
        caption: "Surface scratch removal and polishing.",
        category: "Scratch Repair",
      },
      {
        src: "/images/services/deep-scratch-repair.webp",
        alt: "Deep scratch repair in a professional auto body workshop",
        caption: "Deeper scratch repair with professional prep.",
        category: "Scratch Repair",
      },
      {
        src: "/images/services/scratch-before-after.webp",
        alt: "Car scratch repair before and after results in Southern California",
        caption: "Before and after scratch repair result.",
        category: "Scratch Repair",
        kind: "Before & After",
      },
    ],
  },
  "bumper-repair": {
    hero: {
      src: "/images/services/bumper-repair-hero.webp",
      alt: "Bumper repair service in Orange County California",
      caption: "Front bumper restoration for mobile and shop repair customers.",
      category: "Bumper Repair",
    },
    images: [
      {
        src: "/images/services/bumper-crack-repair.webp",
        alt: "Bumper crack repair in Orange County California",
        caption: "Plastic bumper crack repair and refinishing.",
        category: "Bumper Repair",
      },
      {
        src: "/images/services/bumper-scuff-repair.webp",
        alt: "Mobile bumper scuff repair in Anaheim California",
        caption: "Mobile bumper scuff correction for local service areas.",
        category: "Bumper Repair",
      },
      {
        src: "/images/services/bumper-painting.webp",
        alt: "Bumper paint repair in Long Beach California",
        caption: "Bumper painting and blended finish work.",
        category: "Bumper Repair",
      },
      {
        src: "/images/services/bumper-before-after.webp",
        alt: "Before and after bumper repair results in Southern California",
        caption: "Before and after bumper repair transformation.",
        category: "Bumper Repair",
        kind: "Before & After",
      },
    ],
  },
  "dent-repair": {
    hero: {
      src: "/images/services/dent-repair-hero.webp",
      alt: "Paintless dent repair technician in Southern California",
      caption: "Paintless dent repair for clean, factory-like results.",
      category: "Dent Repair",
    },
    images: [
      {
        src: "/images/services/pdr-repair.webp",
        alt: "Paintless dent repair service in Orange County",
        caption: "PDR repair for eligible minor dents.",
        category: "Dent Repair",
      },
      {
        src: "/images/services/door-ding-repair.webp",
        alt: "Door ding repair in Irvine California",
        caption: "Door ding repair with careful panel inspection.",
        category: "Dent Repair",
      },
      {
        src: "/images/services/dent-inspection.webp",
        alt: "Dent inspection for mobile dent repair near me",
        caption: "Dent inspection before repair recommendations.",
        category: "Dent Repair",
      },
      {
        src: "/images/services/dent-before-after.webp",
        alt: "Paintless dent repair before and after results in California",
        caption: "Before and after dent repair result.",
        category: "Dent Repair",
        kind: "Before & After",
      },
    ],
  },
} as const satisfies Record<string, { hero: ServiceImage; images: readonly ServiceImage[] }>;

export const beforeAfterImages: ServiceImage[] = [
  serviceImageSets["paint-repair"].images.find((image) => "kind" in image && image.kind === "Before & After")!,
  serviceImageSets["scratch-repair"].images.find((image) => "kind" in image && image.kind === "Before & After")!,
  serviceImageSets["bumper-repair"].images.find((image) => "kind" in image && image.kind === "Before & After")!,
  serviceImageSets["dent-repair"].images.find((image) => "kind" in image && image.kind === "Before & After")!,
  {
    src: "/images/services/gallery-before-after-showcase.webp",
    alt: "Before and after auto body repair showcase from AutoFix OnSite",
    caption: "Before and after repair showcase for visible cosmetic damage.",
    category: "Gallery",
    kind: "Before & After",
  },
];

export const galleryImages: ServiceImage[] = [
  ...serviceImageSets["paint-repair"].images,
  ...serviceImageSets["scratch-repair"].images,
  ...serviceImageSets["bumper-repair"].images,
  ...serviceImageSets["dent-repair"].images,
  beforeAfterImages[4],
  {
    src: "/images/services/gallery-workshop.webp",
    alt: "Premium auto body repair workshop in Southern California",
    caption: "Clean workshop environment for premium cosmetic repairs.",
    category: "Gallery",
  },
  {
    src: "/images/services/gallery-mobile-van.webp",
    alt: "AutoFix OnSite mobile auto body repair service van",
    caption: "Mobile service availability across Orange County and nearby areas.",
    category: "Gallery",
  },
  {
    src: "/images/services/gallery-customer-delivery.webp",
    alt: "Customer vehicle delivery after auto body repair",
    caption: "Finished vehicle delivery after quality review.",
    category: "Gallery",
  },
  {
    src: "/images/services/gallery-fleet-repair.webp",
    alt: "Fleet vehicle repair in Los Angeles County",
    caption: "Fleet and commercial vehicle cosmetic repair support.",
    category: "Gallery",
  },
  {
    src: "/images/services/gallery-luxury-repair.webp",
    alt: "Luxury vehicle repair portfolio in Southern California",
    caption: "Luxury vehicle repair portfolio and detail finish.",
    category: "Gallery",
  },
];
