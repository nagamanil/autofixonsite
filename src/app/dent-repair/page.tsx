import type { Metadata } from "next";
import { ServiceLandingPage } from "@/components/PageShell";
import { servicePages } from "@/lib/page-content";

const page = servicePages.find((item) => item.slug === "dent-repair")!;

export const metadata: Metadata = {
  title: page.metaTitle,
  description: page.metaDescription,
  keywords: page.keywords,
  alternates: { canonical: "/dent-repair" },
};

export default function DentRepairPage() {
  return <ServiceLandingPage page={page} />;
}
