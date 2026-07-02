import type { Metadata } from "next";
import { ServiceLandingPage } from "@/components/PageShell";
import { servicePages } from "@/lib/page-content";

const page = servicePages.find((item) => item.slug === "paint-repair")!;

export const metadata: Metadata = {
  title: page.metaTitle,
  description: page.metaDescription,
  keywords: page.keywords,
  alternates: { canonical: "/paint-repair" },
};

export default function PaintRepairPage() {
  return <ServiceLandingPage page={page} />;
}
