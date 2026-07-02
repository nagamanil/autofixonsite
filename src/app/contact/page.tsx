import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { ContactRepairForm } from "@/components/ContactRepairForm";
import { ContactDetails, FinalCta, StandardPageHero } from "@/components/PageShell";
import { ServiceAreaMap } from "@/components/ServiceAreaMap";
import { site } from "@/lib/data";
import { serviceImageSets } from "@/lib/service-images";

export const metadata: Metadata = {
  title: "Request Free Auto Body Repair Estimate | AutoFix OnSite",
  description:
    "Request a free AutoFix OnSite estimate for mobile or shop auto body repair in Orange County, Los Angeles County, Irvine, Anaheim, Long Beach, Huntington Beach, and the Inland Empire.",
  keywords: ["free auto body repair estimate", "mobile auto body repair contact", "Orange County bumper repair estimate"],
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Request Your Free Auto Body Repair Estimate",
    url: `${site.url}/contact`,
  };

  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <main>
        <StandardPageHero
          eyebrow="Free estimate"
          title="Request Your Free Auto Body Repair Estimate"
          copy="Send photos, tell us what happened, and get practical guidance for mobile service or a shop visit."
          cta="Book Free Estimate"
          image={serviceImageSets["scratch-repair"].hero}
        />
        <section className="py-14">
          <div className="container-shell grid gap-8 lg:grid-cols-[1.12fr_0.88fr]">
            <ContactRepairForm />
            <ContactDetails />
          </div>
        </section>
        <section className="py-14">
          <div className="container-shell">
            <span className="section-kicker">Service areas and map</span>
            <h2 className="mt-5 text-4xl font-black text-slate-950">Fast response across Southern California service areas.</h2>
            <div className="mt-8">
              <ServiceAreaMap />
            </div>
          </div>
        </section>
        <FinalCta primary="Book Free Estimate" />
      </main>
    </>
  );
}
