import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { BlogGrid, BlogJsonLd, BlogSearchBar, FinalCta, StandardPageHero } from "@/components/PageShell";
import { serviceImageSets } from "@/lib/service-images";

export const metadata: Metadata = {
  title: "Auto Body Repair Tips & Guides | AutoFix OnSite Blog",
  description:
    "Read AutoFix OnSite guides about bumper repair cost, paint repair, paintless dent repair, scratch repair, and mobile auto body repair in Southern California.",
  keywords: ["auto body repair tips", "bumper repair cost Orange County", "paint repair guide", "mobile auto body repair blog"],
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <Header />
      <BlogJsonLd />
      <main>
        <StandardPageHero
          eyebrow="Repair guides"
          title="Auto Body Repair Tips & Guides"
          copy="Helpful repair guides for Orange County and Southern California drivers comparing paint repair, bumper repair, scratch removal, PDR, and mobile service."
          cta="Ask AutoFix for Advice"
          image={serviceImageSets["dent-repair"].hero}
        />
        <section className="py-14">
          <div className="container-shell grid gap-8">
            <BlogSearchBar />
            <div className="flex flex-wrap gap-3">
              {["Paint Repair", "Scratch Repair", "Bumper Repair", "Dent Repair", "Mobile Repair"].map((category) => (
                <span key={category} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-black text-slate-600 shadow-sm">
                  {category}
                </span>
              ))}
            </div>
            <div>
              <span className="section-kicker">Featured and recent posts</span>
              <div className="mt-8">
                <BlogGrid />
              </div>
            </div>
            <div className="mesh-card p-6">
              <h2 className="text-2xl font-black text-slate-950">Need a repair recommendation now?</h2>
              <p className="mt-3 text-slate-600">Send photos for a free estimate or explore the service pages connected to each guide.</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link className="premium-button button-primary" href="/contact">Request Estimate</Link>
                <Link className="premium-button button-secondary" href="/paint-repair">Paint Repair</Link>
                <Link className="premium-button button-secondary" href="/bumper-repair">Bumper Repair</Link>
              </div>
            </div>
          </div>
        </section>
        <FinalCta primary="Ask AutoFix for Advice" />
      </main>
    </>
  );
}
