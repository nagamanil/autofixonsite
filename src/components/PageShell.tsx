import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, MessageCircle, Phone, Search, Star } from "lucide-react";
import { Header } from "@/components/Header";
import { LeadForm } from "@/components/LeadForm";
import { ServiceImageGallery } from "@/components/ServiceImageGallery";
import { blogPosts, localSeoLine, servicePages, type FaqItem, type ServicePageContent } from "@/lib/page-content";
import { site, stats } from "@/lib/data";
import { serviceImageSets, type ServiceImage } from "@/lib/service-images";

export function StandardPageHero({
  eyebrow,
  title,
  copy,
  cta,
  image,
}: {
  eyebrow: string;
  title: string;
  copy: string;
  cta: string;
  image?: ServiceImage;
}) {
  return (
    <section className="relative overflow-hidden pb-16 pt-28 sm:pt-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_82%_18%,rgba(6,182,212,0.18),transparent_22rem),radial-gradient(circle_at_12%_28%,rgba(207,63,52,0.12),transparent_18rem)]" />
      <div className="container-shell grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <span className="section-kicker">{eyebrow}</span>
          <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight text-slate-950 sm:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">{copy}</p>
          <p className="mt-4 font-semibold leading-7 text-slate-700">{localSeoLine}</p>
          <GlobalCtas primary={cta} />
        </div>
        <div className="mesh-card overflow-hidden p-3">
          <div className="relative min-h-[330px] overflow-hidden rounded-[8px] bg-slate-950">
            {image ? (
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            ) : null}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/76 via-slate-950/12 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <div className="text-sm font-black uppercase tracking-[0.18em] text-cyan-100">Free photo estimates</div>
              <div className="mt-3 text-3xl font-black">{image?.caption ?? "Dealer-level cosmetic repair since 1991."}</div>
              <div className="mt-5 grid gap-2 text-sm font-bold text-blue-50 sm:grid-cols-2">
                {["Mobile service", "Shop option", "Orange County based", "Fleet support"].map((item) => (
                  <span key={item} className="flex items-center gap-2">
                    <CheckCircle2 size={17} />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServiceLandingPage({ page }: { page: ServicePageContent }) {
  const imageKey = page.slug as keyof typeof serviceImageSets;
  const images = serviceImageSets[imageKey];

  return (
    <>
      <Header />
      <PageJsonLd page={page} />
      <main>
        <StandardPageHero eyebrow={page.eyebrow} title={page.h1} copy={page.intro} cta={page.cta} image={images?.hero} />
        <section className="py-14">
          <div className="container-shell grid gap-8 lg:grid-cols-[0.82fr_1.18fr]">
            <div>
              <span className="section-kicker">Service focus</span>
              <h2 className="mt-5 text-4xl font-black text-slate-950">{page.focus}</h2>
              <p className="mt-5 leading-8 text-slate-600">{localSeoLine}</p>
            </div>
            <div className="grid gap-5">
              {page.sections.map((section) => (
                <div key={section} className="mesh-card p-6 text-lg leading-8 text-slate-700">
                  {section}
                </div>
              ))}
            </div>
          </div>
        </section>
        {images ? <ServiceImageStory images={images.images} serviceName={page.navLabel} /> : null}
        <Benefits items={page.benefits} />
        {page.process ? <Process steps={page.process} /> : null}
        {page.serviceCards ? <ServiceCards cards={page.serviceCards} /> : null}
        <GalleryPreview />
        <InternalLinks current={page.slug} />
        <FaqSection faqs={page.faqs} />
        <FinalCta primary={page.cta} />
      </main>
    </>
  );
}

export function Benefits({ items }: { items: ServicePageContent["benefits"] }) {
  return (
    <section className="py-14">
      <div className="container-shell">
        <span className="section-kicker">Benefits</span>
        <h2 className="mt-5 text-4xl font-black text-slate-950">Built for quality, speed, and convenience.</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {items.map(({ title, copy, icon: Icon }) => (
            <article key={title} className="mesh-card p-6">
              <div className="grid h-12 w-12 place-items-center rounded-[8px] bg-gradient-to-br from-red-500 to-blue-600 text-white">
                <Icon size={22} />
              </div>
              <h3 className="mt-5 text-xl font-black text-slate-950">{title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process({ steps }: { steps: string[] }) {
  return (
    <section className="py-14">
      <div className="container-shell">
        <span className="section-kicker">Process</span>
        <h2 className="mt-5 text-4xl font-black text-slate-950">A clear repair path from estimate to final check.</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-5">
          {steps.map((step, index) => (
            <div key={step} className="mesh-card p-5">
              <div className="text-3xl font-black text-blue-100">0{index + 1}</div>
              <h3 className="mt-3 font-black text-slate-950">{step}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServiceCards({ cards }: { cards: Array<{ title: string; copy: string }> }) {
  return (
    <section className="py-14">
      <div className="container-shell">
        <span className="section-kicker">Repair options</span>
        <div className="mt-8 grid gap-5 md:grid-cols-4">
          {cards.map((card) => (
            <article key={card.title} className="mesh-card p-6">
              <h3 className="text-xl font-black text-slate-950">{card.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{card.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GalleryPreview() {
  return (
    <section className="bg-white/58 py-14">
      <div className="container-shell">
        <span className="section-kicker">Before and after</span>
        <h2 className="mt-5 text-4xl font-black text-slate-950">See the kind of finish customers expect.</h2>
        <div className="mt-8">
          <ServiceImageGallery />
        </div>
      </div>
    </section>
  );
}

export function ServiceImageStory({ images, serviceName }: { images: readonly ServiceImage[]; serviceName: string }) {
  return (
    <section className="py-14">
      <div className="container-shell">
        <span className="section-kicker">Repair quality</span>
        <h2 className="mt-5 max-w-4xl text-4xl font-black text-slate-950">
          Professional {serviceName.toLowerCase()} results with careful prep, repair, and finish work.
        </h2>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
          See the work quality customers expect from AutoFix OnSite across Orange County, Los Angeles County, Irvine, Anaheim, Long Beach, Huntington Beach, and the Inland Empire.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {images.slice(0, 5).map((image, index) => (
            <article key={image.src} className={`mesh-card group overflow-hidden ${index === 0 ? "md:col-span-2" : ""}`}>
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={index === 0 ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
                  className="object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-black uppercase tracking-[0.14em] text-blue-700">
                  {image.category}
                </span>
              </div>
              <div className="p-5">
                <h3 className="text-xl font-black text-slate-950">{image.caption}</h3>
                <p className="mt-2 leading-7 text-slate-600">
                  Built around accurate estimates, professional repair standards, and convenient local service.
                </p>
              </div>
            </article>
          ))}
        </div>
        <GlobalCtas />
      </div>
    </section>
  );
}

export function InternalLinks({ current }: { current?: string }) {
  return (
    <section className="py-10">
      <div className="container-shell">
        <div className="mesh-card p-6">
          <h2 className="text-2xl font-black text-slate-950">Explore related AutoFix services</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {servicePages
              .filter((page) => page.slug !== current)
              .map((page) => (
                <Link key={page.slug} href={`/${page.slug}`} className="premium-button button-secondary">
                  {page.navLabel}
                </Link>
              ))}
            <Link href="/gallery" className="premium-button button-secondary">View Gallery</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FaqSection({ faqs }: { faqs: FaqItem[] }) {
  return (
    <section className="py-14">
      <div className="container-shell grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
        <div>
          <span className="section-kicker">FAQ</span>
          <h2 className="mt-5 text-4xl font-black text-slate-950">Common questions before booking.</h2>
        </div>
        <div className="grid gap-3">
          {faqs.map((faq) => (
            <div key={faq.question} className="mesh-card p-5">
              <h3 className="text-lg font-black text-slate-950">{faq.question}</h3>
              <p className="mt-3 leading-7 text-slate-600">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TrustStats() {
  return (
    <section className="py-14">
      <div className="container-shell grid gap-5 md:grid-cols-4">
        {stats.map(([value, label]) => (
          <div key={label} className="mesh-card p-6">
            <div className="text-4xl font-black text-slate-950">{value}</div>
            <div className="mt-2 text-sm font-bold uppercase tracking-[0.14em] text-slate-500">{label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function GlobalCtas({ primary = "Book Free Estimate" }: { primary?: string }) {
  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <Link className="premium-button button-primary" href="/contact">
        {primary}
        <ArrowRight size={18} />
      </Link>
      <a className="premium-button button-secondary" href={site.phoneHref}>
        <Phone size={18} />
        Call Now
      </a>
      <a className="premium-button button-secondary" href={site.whatsappHref}>
        <MessageCircle size={18} />
        WhatsApp Us
      </a>
      <Link className="premium-button button-secondary" href="/gallery">
        View Gallery
      </Link>
    </div>
  );
}

export function FinalCta({ primary = "Book Free Estimate" }: { primary?: string }) {
  return (
    <section className="py-16">
      <div className="container-shell rounded-[8px] bg-slate-950 p-8 text-white shadow-2xl md:p-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <div className="text-sm font-black uppercase tracking-[0.18em] text-cyan-100">Ready for a free estimate?</div>
            <h2 className="mt-3 text-4xl font-black">Get your vehicle looking brand new again.</h2>
            <p className="mt-3 text-slate-300">Send photos, call, or message AutoFix OnSite for a practical repair recommendation.</p>
          </div>
          <GlobalCtas primary={primary} />
        </div>
      </div>
    </section>
  );
}

export function BlogGrid() {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {blogPosts.map((post) => (
        <article key={post.title} className="mesh-card overflow-hidden">
          <div className="h-44 bg-[radial-gradient(circle_at_30%_30%,rgba(6,182,212,0.25),transparent_12rem),linear-gradient(135deg,#0f172a,#1d4ed8)] p-5 text-white">
            <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-black uppercase tracking-[0.15em]">{post.category}</span>
          </div>
          <div className="p-6">
            <div className="flex flex-wrap gap-2 text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
              <span>{post.date}</span>
              <span>{post.readTime}</span>
            </div>
            <h2 className="mt-3 text-2xl font-black text-slate-950">{post.title}</h2>
            <p className="mt-3 leading-7 text-slate-600">{post.excerpt}</p>
            <div className="mt-5 flex items-center justify-between gap-3">
              <span className="text-sm font-bold text-slate-500">By {post.author}</span>
              <Link href={post.href} className="font-black text-blue-700">Read guide</Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export function BlogSearchBar() {
  return (
    <div className="mesh-card flex items-center gap-3 p-4">
      <Search className="text-blue-700" />
      <input className="min-h-12 flex-1 bg-transparent font-semibold outline-none" placeholder="Search repair tips, guides, and services" aria-label="Search blog posts" />
    </div>
  );
}

export function ContactDetails() {
  return (
    <div className="grid gap-4">
      {[
        ["Phone", site.phone],
        ["Text / WhatsApp", "(714) 613-1638"],
        ["Email", site.email],
        ["Photo estimates", site.estimateEmail],
        ["Business hours", "Mon-Sat: 8:00 AM - 6:00 PM"],
        ["Location", "Orange County, California"],
      ].map(([label, value]) => (
        <div key={label} className="mesh-card p-5">
          <div className="text-sm font-black uppercase tracking-[0.14em] text-blue-700">{label}</div>
          <div className="mt-2 text-xl font-black text-slate-950">{value}</div>
        </div>
      ))}
    </div>
  );
}

export function ContactEstimateForm() {
  return (
    <div className="grid gap-5">
      <LeadForm />
      <div className="mesh-card p-5 text-sm leading-7 text-slate-600">
        For upload damage photos, attach them to the estimate email that opens after form submission, or email photos directly to{" "}
        <a className="font-black text-blue-700" href={`mailto:${site.estimateEmail}`}>{site.estimateEmail}</a>. Preferred service type can be included in the message.
      </div>
    </div>
  );
}

export function PageJsonLd({ page }: { page: ServicePageContent }) {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AutoRepair",
        name: site.name,
        url: site.url,
        telephone: site.phone,
        email: site.email,
        areaServed: ["Orange County", "Los Angeles County", "Irvine", "Anaheim", "Long Beach", "Huntington Beach", "Inland Empire"],
        aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "5000" },
      },
      {
        "@type": "Service",
        name: page.navLabel,
        description: page.metaDescription,
        provider: { "@type": "AutoRepair", name: site.name, url: site.url },
        areaServed: "Southern California",
      },
      {
        "@type": "FAQPage",
        mainEntity: page.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: page.navLabel, item: `${site.url}/${page.slug}` },
        ],
      },
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export function BlogJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": blogPosts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      author: { "@type": "Organization", name: post.author },
      publisher: { "@type": "Organization", name: site.name },
      datePublished: "2026-07-02",
      mainEntityOfPage: `${site.url}/blog`,
    })),
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export function Stars() {
  return (
    <div className="flex gap-1 text-amber-500" aria-label="Five star customer rating">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star key={index} size={18} fill="currentColor" />
      ))}
    </div>
  );
}
