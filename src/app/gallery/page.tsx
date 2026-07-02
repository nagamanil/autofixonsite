import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { FinalCta, StandardPageHero, TrustStats } from "@/components/PageShell";
import { ServiceImageGallery } from "@/components/ServiceImageGallery";
import { site } from "@/lib/data";
import { serviceImageSets } from "@/lib/service-images";

export const metadata: Metadata = {
  title: "Before and After Auto Body Repair Gallery | AutoFix OnSite",
  description:
    "View AutoFix OnSite before and after repair results for paint repair, scratch repair, bumper repair, and dent repair in Southern California.",
  keywords: ["auto body repair gallery Orange County", "before after bumper repair", "scratch repair results", "paint repair gallery"],
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "AutoFix OnSite Before and After Gallery",
    url: `${site.url}/gallery`,
    about: "Paint repair, scratch repair, bumper repair, and dent repair results.",
  };

  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <main>
        <StandardPageHero
          eyebrow="Before and after"
          title="Real Repairs. Real Results."
          copy="Explore repair transformations for paint damage, bumper scuffs, scratches, chips, and minor dents across Orange County and Southern California."
          cta="Get Similar Results for Your Vehicle"
          image={serviceImageSets["paint-repair"].hero}
        />
        <section className="py-14">
          <div className="container-shell">
            <ServiceImageGallery />
          </div>
        </section>
        <TrustStats />
        <FinalCta primary="Get Similar Results for Your Vehicle" />
      </main>
    </>
  );
}
