import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Benefits, FinalCta, StandardPageHero, TrustStats } from "@/components/PageShell";
import { benefits, site } from "@/lib/data";
import { serviceImageSets } from "@/lib/service-images";

export const metadata: Metadata = {
  title: "Trusted Auto Body Repair Experts in Southern California",
  description:
    "Learn about AutoFix OnSite, Orange County-based mobile and shop auto body repair experts serving Southern California since 1991.",
  keywords: ["AutoFix OnSite about", "Orange County auto body repair experts", "mobile auto body repair Southern California"],
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: site.name,
    foundingDate: "1991",
    url: site.url,
    areaServed: ["Orange County", "Los Angeles County", "Inland Empire"],
  };

  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <main>
        <StandardPageHero
          eyebrow="About AutoFix OnSite"
          title="Trusted Auto Body Repair Experts in Southern California"
          copy="Since 1991, AutoFix OnSite has helped drivers, fleets, lease returns, and commercial accounts restore cosmetic vehicle damage with premium repair quality."
          cta="Schedule Your Free Estimate"
          image={serviceImageSets["bumper-repair"].hero}
        />
        <section className="py-14">
          <div className="container-shell grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <span className="section-kicker">Company story</span>
              <h2 className="mt-5 text-4xl font-black text-slate-950">Built on dealership-level standards, focused on public customers.</h2>
            </div>
            <div className="grid gap-5 text-lg leading-8 text-slate-700">
              <p className="mesh-card p-6">
                AutoFix OnSite began by consulting with specialty car-prep companies and serving dealership inventory that needed precise textures, colors, bumpers, paint, and interior cosmetic restoration.
              </p>
              <p className="mesh-card p-6">
                Today, the company brings that same practical expertise directly to individual car owners, luxury vehicle owners, commercial fleets, lease returns, and dealership partners across Orange County and nearby Southern California markets.
              </p>
            </div>
          </div>
        </section>
        <Benefits items={benefits} />
        <TrustStats />
        <FinalCta primary="Schedule Your Free Estimate" />
      </main>
    </>
  );
}
