import {
  BadgeCheck,
  Building2,
  CarFront,
  Clock3,
  Gauge,
  Handshake,
  Paintbrush,
  ShieldCheck,
  Sparkles,
  SprayCan,
  Star,
  TimerReset,
  Truck,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const site = {
  name: "AutoFix OnSite",
  url: "https://www.autofixonsite.com",
  email: "info@autofixonsite.com",
  estimateEmail: "pictures@autofixonsite.com",
  phone: "(888) 990-3295",
  phoneHref: "tel:+18889903295",
  altPhone: "(714) 613-1638",
  whatsappHref: "https://wa.me/17146131638",
  address: "Orange County, California",
};

export const navItems = [
  ["Home", "/"],
  ["Paint Repair", "/paint-repair"],
  ["Scratch Repair", "/scratch-repair"],
  ["Bumper Repair", "/bumper-repair"],
  ["Dent Repair", "/dent-repair"],
  ["Gallery", "/gallery"],
  ["About", "/about"],
  ["Contact", "/contact"],
  ["Blog", "/blog"],
] as const;

export type Feature = {
  title: string;
  copy: string;
  icon: LucideIcon;
};

export const services: Feature[] = [
  {
    title: "Bumper Repair",
    copy: "Mobile bumper reshaping, filling, sanding, texture work, and color-matched refinishing.",
    icon: CarFront,
  },
  {
    title: "Scratch Repair",
    copy: "Precise repair for scuffs, key marks, clear-coat damage, and light collision blemishes.",
    icon: Sparkles,
  },
  {
    title: "Paint Repair",
    copy: "Blended refinish work using professional color matching for a factory-style finish.",
    icon: Paintbrush,
  },
  {
    title: "Paint Chip Repair",
    copy: "Targeted chip correction that protects the panel and improves close-up presentation.",
    icon: SprayCan,
  },
  {
    title: "Paintless Dent Repair",
    copy: "Non-invasive dent correction for eligible panels without unnecessary repainting.",
    icon: Wrench,
  },
];

export const painPoints: Feature[] = [
  {
    title: "Body shops cost more",
    copy: "Traditional repair centers often turn minor cosmetic damage into multi-day, high-ticket work.",
    icon: Gauge,
  },
  {
    title: "Downtime is expensive",
    copy: "Rental cars, rideshares, and schedule disruption add hidden cost to a simple repair.",
    icon: Clock3,
  },
  {
    title: "Insurance gets complicated",
    copy: "A deductible and a claim record can be worse than paying for a properly scoped repair.",
    icon: ShieldCheck,
  },
];

export const benefits: Feature[] = [
  { title: "We Come To You", copy: "Home, office, fleet yard, or the AutoFix shop.", icon: Truck },
  { title: "Fast Repairs", copy: "Many cosmetic repairs finish in hours instead of days.", icon: TimerReset },
  { title: "Factory Finish", copy: "Professional prep, texture, blending, and paint matching.", icon: BadgeCheck },
  { title: "Insurance Guidance", copy: "Clear repair recommendations before you file a claim.", icon: ShieldCheck },
  { title: "Fleet Ready", copy: "Repeatable service for commercial vehicles and lots.", icon: Building2 },
  { title: "Referral Built", copy: "Serving Southern California drivers since 1991.", icon: Handshake },
];

export const stats = [
  ["5000+", "Vehicles repaired"],
  ["4.9/5", "Average local rating"],
  ["1991", "Established"],
  ["98%", "Customer satisfaction"],
] as const;

export const testimonials = [
  {
    name: "Marissa C.",
    city: "Irvine",
    vehicle: "Tesla Model Y",
    review:
      "They came to my office, repaired a bumper scrape, and the paint match looked fantastic in daylight.",
  },
  {
    name: "Daniel R.",
    city: "Long Beach",
    vehicle: "BMW 540i",
    review:
      "Clear estimate from photos, fast scheduling, and no need to leave the car at a body shop for a week.",
  },
  {
    name: "Priya S.",
    city: "Anaheim",
    vehicle: "Lexus RX",
    review:
      "The lease return inspection saved me from guessing. The repair looked clean and professional.",
  },
];

export const galleryItems = [
  {
    title: "Bumper corner refinish",
    category: "Bumper",
    before: "Scuffed pearl bumper with transfer marks",
    after: "Repaired, blended, and polished panel",
  },
  {
    title: "Door scratch correction",
    category: "Scratch",
    before: "Long clear-coat scratches across door skin",
    after: "Wet sanded, blended, and finished",
  },
  {
    title: "Paint chip cluster",
    category: "Paint Chip",
    before: "Road-rash chips along front fascia",
    after: "Filled, matched, and sealed finish",
  },
  {
    title: "Small dent cleanup",
    category: "PDR",
    before: "Shallow parking-lot dent",
    after: "Panel restored without repainting",
  },
] as const;

export const faqs = [
  {
    question: "Do you offer mobile auto body repair in Orange County?",
    answer:
      "Yes. AutoFix OnSite dispatches mobile technicians across Orange County and select Los Angeles County and Inland Empire areas.",
  },
  {
    question: "Can I get an estimate from photos?",
    answer:
      "Yes. Send clear photos of the damaged area to pictures@autofixonsite.com for a free estimate, turnaround forecast, and repair recommendation.",
  },
  {
    question: "Is mobile bumper repair cheaper than a body shop?",
    answer:
      "For many minor bumper, scratch, chip, and cosmetic paint repairs, mobile repair is often less expensive because the process is scoped to the damaged area.",
  },
  {
    question: "Should I file an insurance claim for cosmetic damage?",
    answer:
      "Many customers choose to pay directly when the repair cost is near or below the deductible. AutoFix can help you compare practical options before you decide.",
  },
  {
    question: "Do you help with lease return repairs?",
    answer:
      "Yes. AutoFix can inspect lease-return cosmetic issues and recommend the repair path that makes the most financial sense.",
  },
];

export const serviceAreas = [
  {
    slug: "orange-county",
    name: "Orange County",
    title: "Mobile Auto Body Repair in Orange County",
    description:
      "Fast mobile bumper, scratch, chip, paint, and minor cosmetic repair across Orange County.",
    keywords: "Mobile Auto Body Repair Orange County, Bumper Repair Orange County",
    coords: { lat: 33.7175, lng: -117.8311 },
  },
  {
    slug: "los-angeles-county",
    name: "Los Angeles County",
    title: "Mobile Paint and Scratch Repair in Los Angeles County",
    description:
      "Professional mobile cosmetic auto repair for drivers, fleets, and commercial accounts in Los Angeles County.",
    keywords: "Mobile Paint Repair Near Me, Scratch Repair Los Angeles County",
    coords: { lat: 34.0522, lng: -118.2437 },
  },
  {
    slug: "inland-empire",
    name: "Inland Empire",
    title: "Mobile Auto Body Repair in the Inland Empire",
    description:
      "Convenient cosmetic repair coverage for select Inland Empire communities and fleet locations.",
    keywords: "Paintless Dent Repair California, Mobile Auto Body Repair Inland Empire",
    coords: { lat: 34.0633, lng: -117.6509 },
  },
  {
    slug: "irvine",
    name: "Irvine",
    title: "Auto Body Repair in Irvine",
    description:
      "Mobile bumper, scratch, paint chip, and lease-return repair for Irvine drivers.",
    keywords: "Auto Body Repair Irvine, Bumper Repair Irvine",
    coords: { lat: 33.6846, lng: -117.8265 },
  },
  {
    slug: "anaheim",
    name: "Anaheim",
    title: "Auto Body Repair in Anaheim",
    description:
      "On-site cosmetic repair for bumper damage, scratches, chips, and small dents in Anaheim.",
    keywords: "Auto Body Repair Anaheim, Mobile Paint Repair Anaheim",
    coords: { lat: 33.8366, lng: -117.9143 },
  },
  {
    slug: "long-beach",
    name: "Long Beach",
    title: "Auto Body Repair in Long Beach",
    description:
      "Mobile cosmetic repair for Long Beach drivers who want body-shop quality with less downtime.",
    keywords: "Auto Body Repair Long Beach, Scratch Repair Long Beach",
    coords: { lat: 33.7701, lng: -118.1937 },
  },
  {
    slug: "huntington-beach",
    name: "Huntington Beach",
    title: "Paint Chip Repair in Huntington Beach",
    description:
      "Premium mobile chip, scratch, bumper, and paint repair for Huntington Beach vehicles.",
    keywords: "Paint Chip Repair Huntington Beach, Bumper Repair Huntington Beach",
    coords: { lat: 33.6595, lng: -117.9988 },
  },
];

export const processSteps = [
  "Request Quote",
  "Vehicle Inspection",
  "Repair",
  "Quality Check",
  "Happy Customer",
] as const;

export const trustBadges = [
  "Established 1991",
  "Free photo estimates",
  "Mobile or shop repair",
  "Lifetime workmanship focus",
] as const;

export const partners = [
  "Luxury Owners",
  "Commercial Fleets",
  "Lease Returns",
  "Body Shop Alternatives",
  "Dealer-Level Finish",
] as const;

export const starIcons = Array.from({ length: 5 }, (_, index) => Star.displayName ?? `Star ${index + 1}`);
