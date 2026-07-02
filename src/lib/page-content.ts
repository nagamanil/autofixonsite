import { CarFront, CircleDollarSign, Clock3, Paintbrush, ShieldCheck, Sparkles, SprayCan } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type FaqItem = {
  question: string;
  answer: string;
};

export type ServicePageContent = {
  slug: string;
  navLabel: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  h1: string;
  eyebrow: string;
  intro: string;
  cta: string;
  focus: string;
  sections: string[];
  benefits: Array<{ title: string; copy: string; icon: LucideIcon }>;
  process?: string[];
  serviceCards?: Array<{ title: string; copy: string }>;
  faqs: FaqItem[];
};

export const localSeoLine =
  "Serving Orange County, Los Angeles County, Irvine, Anaheim, Long Beach, Huntington Beach, the Inland Empire, and nearby Southern California communities.";

export const servicePages: ServicePageContent[] = [
  {
    slug: "paint-repair",
    navLabel: "Paint Repair",
    metaTitle: "Auto Paint Repair Orange County | AutoFix OnSite",
    metaDescription:
      "Professional auto paint repair in Orange County for chips, fading, scuffs, scratches, and minor paint damage. Mobile and shop service available.",
    keywords: ["auto paint repair Orange County", "mobile paint repair near me", "car paint repair California", "paint chip repair Irvine"],
    h1: "Professional Auto Paint Repair in Orange County",
    eyebrow: "Paint matching and spot refinishing",
    intro:
      "AutoFix OnSite restores paint chips, scuffs, fading, scratches, and minor paint damage with careful color matching, spot repair, blending, and refinishing.",
    cta: "Book Paint Repair Estimate",
    focus: "Professional automotive paint repair for chips, scratches, fading, scuffs, and minor paint damage.",
    sections: [
      "Our paint repair process starts with a close inspection of the panel, paint code, damage depth, edge condition, and surrounding finish.",
      "We use professional prep, texture correction, blending, and polishing to deliver an OEM-quality finish without turning every small repair into a full repaint.",
    ],
    benefits: [
      { title: "Factory-like finish", copy: "Blending and polishing designed to restore a clean panel appearance.", icon: Sparkles },
      { title: "Color matching", copy: "Paint code review and experienced matching for Southern California sun exposure.", icon: Paintbrush },
      { title: "Fast turnaround", copy: "Many paint repairs are completed far faster than traditional body shop schedules.", icon: Clock3 },
      { title: "Mobile or shop", copy: "Repair at your home, office, fleet location, or AutoFix shop.", icon: CarFront },
    ],
    faqs: [
      { question: "How much does auto paint repair cost?", answer: "Cost depends on panel size, damage depth, paint type, and blending needs. Send photos for a free estimate." },
      { question: "Can you match my vehicle color?", answer: "Yes. AutoFix uses professional color matching and blending practices to closely match factory finishes." },
      { question: "How long does paint repair take?", answer: "Many minor paint repairs can be completed in hours once the estimate and service window are confirmed." },
    ],
  },
  {
    slug: "scratch-repair",
    navLabel: "Scratch Repair",
    metaTitle: "Car Scratch Repair Near You | Orange County AutoFix OnSite",
    metaDescription:
      "Mobile scratch repair and car scratch removal for Orange County, Irvine, Anaheim, Long Beach, and Los Angeles County drivers.",
    keywords: ["scratch repair Orange County", "mobile scratch repair", "car scratch removal Irvine", "auto scratch repair Los Angeles County"],
    h1: "Expert Car Scratch Repair Near You",
    eyebrow: "Clear coat, scuff, and deep scratch repair",
    intro:
      "From surface scuffs to deeper scratches and paint touch-up needs, AutoFix OnSite repairs visible damage before it spreads or hurts resale value.",
    cta: "Fix My Scratch Today",
    focus: "Car scratch removal and professional scratch repair.",
    sections: [
      "We identify whether the scratch is clear coat, base coat, transfer, or deeper damage so the repair process is properly scoped.",
      "Repairs may include cleaning, sanding, filling, paint touch-up, blending, polishing, and final quality review.",
    ],
    benefits: [
      { title: "Restore appearance", copy: "Reduce the visual impact of scratches and scuffs.", icon: Sparkles },
      { title: "Prevent rust", copy: "Address exposed paint damage before moisture causes bigger issues.", icon: ShieldCheck },
      { title: "Preserve resale value", copy: "A cleaner exterior helps private sale, trade-in, and lease return presentation.", icon: CircleDollarSign },
      { title: "Convenient repair", copy: "Mobile scratch repair across key Southern California service areas.", icon: CarFront },
    ],
    process: ["Inspect", "Prep", "Repair", "Polish", "Quality Check"],
    faqs: [
      { question: "Can all scratches be removed?", answer: "Some scratches can be polished out, while deeper scratches may need touch-up, blending, or refinishing." },
      { question: "Is mobile scratch repair available in Irvine?", answer: "Yes. AutoFix serves Irvine and nearby Orange County communities with mobile repair options." },
      { question: "Will scratch repair help my lease return?", answer: "Often, yes. Repairing visible scratches before return can reduce inspection concerns." },
    ],
  },
  {
    slug: "bumper-repair",
    navLabel: "Bumper Repair",
    metaTitle: "Bumper Repair Orange County | Mobile Bumper Repair",
    metaDescription:
      "Fast bumper repair at your location or ours for scuffs, dents, cracks, scratches, and bumper paint damage in Orange County and nearby areas.",
    keywords: ["bumper repair Orange County", "mobile bumper repair", "bumper scratch repair Anaheim", "bumper paint repair Long Beach"],
    h1: "Fast Bumper Repair at Your Location or Ours",
    eyebrow: "Scuffs, cracks, dents, and bumper paint",
    intro:
      "AutoFix OnSite repairs plastic bumpers with scuffs, scratches, dents, cracks, texture issues, and paint damage without automatically replacing the whole bumper.",
    cta: "Get Bumper Repair Quote",
    focus: "Mobile and in-shop bumper repair for cracks, dents, scuffs, scratches, and paint damage.",
    sections: [
      "Bumper damage is often repairable with reshaping, sanding, filling, priming, texture correction, blending, and paint refinishing.",
      "Our approach helps Orange County and Los Angeles County drivers save time, avoid unnecessary replacement, and restore a clean exterior finish.",
    ],
    benefits: [
      { title: "Avoid replacement", copy: "Many bumper issues can be repaired instead of replaced.", icon: ShieldCheck },
      { title: "Save time", copy: "Mobile and shop options reduce vehicle downtime.", icon: Clock3 },
      { title: "Affordable repairs", copy: "Scoped repair can cost less than body shop replacement paths.", icon: CircleDollarSign },
      { title: "Clean paint finish", copy: "Bumper paint repair and blending improve close-up presentation.", icon: SprayCan },
    ],
    serviceCards: [
      { title: "Bumper scuffs", copy: "Transfer marks, scrapes, and cosmetic scuff repair." },
      { title: "Bumper dents", copy: "Minor reshaping and cosmetic correction where repairable." },
      { title: "Bumper cracks", copy: "Plastic repair, prep, and refinishing for eligible cracks." },
      { title: "Paint damage", copy: "Primer, paint, blend, and polish for bumper finishes." },
    ],
    faqs: [
      { question: "Can a cracked bumper be repaired?", answer: "Many bumper cracks can be repaired, but severe structural damage may require replacement." },
      { question: "Do you offer bumper scratch repair in Anaheim?", answer: "Yes. AutoFix provides bumper scratch and paint repair in Anaheim and nearby communities." },
      { question: "Is bumper repair available in Long Beach?", answer: "Yes. Mobile bumper repair is available in Long Beach service areas when scheduling allows." },
    ],
  },
  {
    slug: "dent-repair",
    navLabel: "Dent Repair",
    metaTitle: "Paintless Dent Repair Orange County | PDR California",
    metaDescription:
      "Paintless dent repair for door dings, minor dents, hail damage, and crease dents in Orange County, Irvine, and Southern California.",
    keywords: ["paintless dent repair Orange County", "PDR California", "dent repair Irvine", "mobile dent repair near me"],
    h1: "Paintless Dent Repair for Clean, Factory-Like Results",
    eyebrow: "PDR and minor dent removal",
    intro:
      "AutoFix OnSite offers paintless dent repair and minor dent removal for eligible door dings, small dents, hail damage, and crease dents while preserving original paint.",
    cta: "Book Dent Repair Estimate",
    focus: "Paintless Dent Repair and minor dent removal.",
    sections: [
      "PDR uses controlled access and panel manipulation to reduce dents without repainting when the paint surface is intact.",
      "For dents that need paint or bodywork, AutoFix can recommend the right path so you do not overpay for the wrong process.",
    ],
    benefits: [
      { title: "No repainting", copy: "PDR preserves factory paint when damage qualifies.", icon: Paintbrush },
      { title: "Original finish", copy: "Keep the panel finish intact whenever possible.", icon: ShieldCheck },
      { title: "Faster repair", copy: "Eligible dents can often be resolved quickly.", icon: Clock3 },
      { title: "Cost-effective", copy: "PDR can be a strong value compared with paint and bodywork.", icon: CircleDollarSign },
    ],
    process: ["Photo Review", "Panel Access", "Dent Mapping", "PDR Repair", "Final Inspection"],
    faqs: [
      { question: "What dents qualify for PDR?", answer: "PDR works best when paint is intact and the panel can be accessed and gently reshaped." },
      { question: "Can you fix door dings in Irvine?", answer: "Yes. AutoFix serves Irvine and nearby Orange County communities for dent repair estimates." },
      { question: "Does PDR damage paint?", answer: "Proper PDR is designed to preserve original paint on eligible dents." },
    ],
  },
];

export const blogPosts = [
  {
    title: "How Much Does Bumper Repair Cost in Orange County?",
    category: "Bumper Repair",
    readTime: "5 min read",
    author: "AutoFix OnSite",
    date: "July 2, 2026",
    href: "/bumper-repair",
    excerpt: "What affects bumper repair pricing, when replacement is avoidable, and how photo estimates help drivers plan.",
  },
  {
    title: "Paint Repair vs Full Repaint: What Do You Need?",
    category: "Paint Repair",
    readTime: "6 min read",
    author: "AutoFix OnSite",
    date: "July 2, 2026",
    href: "/paint-repair",
    excerpt: "How spot repair, blending, and refinishing compare with repainting an entire panel or vehicle.",
  },
  {
    title: "When Should You Choose Paintless Dent Repair?",
    category: "Dent Repair",
    readTime: "4 min read",
    author: "AutoFix OnSite",
    date: "July 2, 2026",
    href: "/dent-repair",
    excerpt: "The ideal conditions for PDR, what damage disqualifies it, and why original paint matters.",
  },
  {
    title: "How to Fix Car Scratches Before They Get Worse",
    category: "Scratch Repair",
    readTime: "5 min read",
    author: "AutoFix OnSite",
    date: "July 2, 2026",
    href: "/scratch-repair",
    excerpt: "Why depth matters, when polishing works, and when scratch repair needs touch-up or refinishing.",
  },
  {
    title: "Mobile Auto Body Repair vs Body Shop: Which Is Better?",
    category: "Repair Guide",
    readTime: "7 min read",
    author: "AutoFix OnSite",
    date: "July 2, 2026",
    href: "/contact",
    excerpt: "Compare convenience, downtime, repair scope, and cost before choosing a repair path.",
  },
];
