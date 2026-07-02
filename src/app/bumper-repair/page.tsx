import type { Metadata } from "next";
import { ServiceLandingPage } from "@/components/PageShell";
import { servicePages } from "@/lib/page-content";

const page = servicePages.find((item) => item.slug === "bumper-repair")!;

export const metadata: Metadata = {
  title: page.metaTitle,
  description: page.metaDescription,
  keywords: page.keywords,
  alternates: { canonical: "/bumper-repair" },
};

export default function BumperRepairPage() {
  return <ServiceLandingPage page={page} />;
}
