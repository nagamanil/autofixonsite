import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Header } from "@/components/Header";
import { HeroVan } from "@/components/HeroVan";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { FaqAccordion } from "@/components/FaqAccordion";
import { LeadForm } from "@/components/LeadForm";
import { ServiceImageGallery } from "@/components/ServiceImageGallery";
import { ServiceAreaMap } from "@/components/ServiceAreaMap";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import {
  benefits,
  painPoints,
  partners,
  processSteps,
  services,
  site,
  stats,
  trustBadges,
} from "@/lib/data";
import { beforeAfterImages, serviceImageSets } from "@/lib/service-images";
import { servicePages } from "@/lib/page-content";

export default function Home() {
  return (
    <>
      <Header />
      <JsonLd />
      <main id="home">
        <section className="relative isolate min-h-screen overflow-hidden pb-20 pt-28 sm:pt-32">
          <HeroVan />
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_82%_18%,rgba(6,182,212,0.18),transparent_22rem),radial-gradient(circle_at_10%_20%,rgba(207,63,52,0.14),transparent_18rem)]" />
          <div className="container-shell relative z-10 grid min-h-[calc(100vh-8rem)] items-center">
            <div className="max-w-3xl py-10">
              <span className="section-kicker">
                <Sparkles size={16} />
                Southern California cosmetic repair
              </span>
              <h1 className="mt-6 max-w-3xl text-4xl font-black leading-[1.05] tracking-tight text-slate-950 drop-shadow-sm sm:text-6xl lg:text-7xl">
                Mobile auto body repair that brings the body shop finish to you.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700">
                AutoFix OnSite repairs bumpers, scratches, paint chips, dents, and minor cosmetic damage across Orange County, Los Angeles County, and select Inland Empire areas.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link className="premium-button button-primary" href="/#contact">
                  Book Free Estimate
                  <ArrowRight size={18} />
                </Link>
                <a className="premium-button button-secondary" href={site.phoneHref}>
                  <Phone size={18} />
                  {site.phone}
                </a>
              </div>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {trustBadges.map((badge) => (
                  <div key={badge} className="flex items-center gap-2 text-sm font-bold text-slate-700">
                    <CheckCircle2 size={18} className="text-blue-600" />
                    {badge}
                  </div>
                ))}
              </div>
              <div className="mt-8 flex items-center gap-4">
                <Image src="/images/autofixtransparent.png" alt="AutoFix OnSite established 1991" width={210} height={84} className="h-auto w-44" priority />
                <div className="border-l border-slate-200 pl-4">
                  <div className="font-black text-slate-950">4.9/5 local rating</div>
                  <div className="text-sm text-slate-500">Trusted by private owners, fleets, and lease returns.</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white/52 py-16" aria-labelledby="pain-title">
          <div className="container-shell">
            <SectionIntro kicker="Why drivers call us" title="Minor damage should not create a major week." copy="AutoFix OnSite is built around the common pain points that make traditional cosmetic repair feel harder than it needs to be." />
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {painPoints.map((item) => (
                <FeatureCard key={item.title} {...item} />
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="py-16">
          <div className="container-shell grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="mesh-card p-6">
              <span className="section-kicker">Since 1991</span>
              <h2 className="mt-5 text-4xl font-black tracking-tight text-slate-950">Dealer-level cosmetic restoration, now for the public.</h2>
              <p className="mt-5 leading-8 text-slate-600">
                AutoFix OnSite began by supporting specialty car-prep companies and dealerships that needed texture, color, bumper, paint, and interior cosmetic repairs performed to exacting standards. Today, the same practical expertise is available directly to drivers who want a better value than high dealer pricing.
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {["Mobile convenience", "Professional technicians", "OEM-quality paint process", "Fast turnaround"].map((title, index) => (
                <div key={title} className="mesh-card p-6">
                  <div className="text-sm font-black uppercase tracking-[0.15em] text-red-500">0{index + 1}</div>
                  <h3 className="mt-3 text-2xl font-black text-slate-950">{title}</h3>
                  <p className="mt-2 text-slate-600">A practical repair experience designed to reduce downtime while preserving a polished vehicle finish.</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="bg-white/58 py-16">
          <div className="container-shell">
            <SectionIntro kicker="Services" title="Precision cosmetic repair for the damage people notice first." copy="Focused repair options for bumpers, scratches, paint damage, chips, and minor dents." />
            <HomepageServiceCards />
          </div>
        </section>

        <section className="py-16">
          <div className="container-shell">
            <div className="mb-8 text-center">
              <span className="section-kicker">Proof</span>
              <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-black tracking-tight text-slate-950">Decades of cosmetic repair experience, presented with clear local proof.</h2>
            </div>
            <div className="grid gap-5 md:grid-cols-4">
              {stats.map(([value, label]) => (
                <AnimatedCounter key={label} value={value} label={label} />
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {partners.map((partner) => (
                <span key={partner} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-black text-slate-600 shadow-sm">
                  {partner}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="gallery" className="bg-white/58 py-16">
          <div className="container-shell">
            <SectionIntro kicker="Before and after" title="Visible repair transformations from the AutoFix image folders." copy="Real service imagery now highlights paint, scratch, bumper, and dent repair results with lightbox previews." />
            <div className="mt-10">
              <ServiceImageGallery images={beforeAfterImages} defaultCategory="Before & After" />
            </div>
          </div>
        </section>

        <section id="reviews" className="py-16">
          <div className="container-shell grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <span className="section-kicker">Reviews</span>
              <h2 className="mt-5 text-4xl font-black tracking-tight text-slate-950">Local drivers choose less downtime and a cleaner finish.</h2>
              <p className="mt-4 text-lg leading-8 text-slate-600">The testimonial system supports customer photo initials, city, vehicle, rating, auto-play, and manual controls.</p>
            </div>
            <TestimonialCarousel />
          </div>
        </section>

        <section className="bg-white/52 py-16">
          <div className="container-shell">
            <SectionIntro kicker="Process" title="From photo estimate to finished vehicle in five clear steps." copy="Simple, predictable, and easy to understand before the repair begins." />
            <div className="mt-10 grid gap-4 md:grid-cols-5">
              {processSteps.map((step, index) => (
                <div key={step} className="mesh-card relative p-5">
                  <div className="text-4xl font-black text-blue-100">0{index + 1}</div>
                  <h3 className="mt-3 text-xl font-black text-slate-950">{step}</h3>
                  {index < processSteps.length - 1 ? <ArrowRight className="absolute -right-5 top-1/2 hidden text-blue-400 md:block" /> : null}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container-shell">
            <SectionIntro kicker="Benefits" title="The repair experience should feel as polished as the result." copy="Conversion-focused proof points for private owners, commercial fleets, and lease returns." />
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {benefits.map((item) => (
                <FeatureCard key={item.title} {...item} />
              ))}
            </div>
          </div>
        </section>

        <section id="service-areas" className="bg-white/58 py-16">
          <div className="container-shell">
            <SectionIntro kicker="Service areas" title="Mobile repair coverage across Orange County, LA County, and the Inland Empire." copy="Book convenient cosmetic repair near home, work, fleet yards, and dealership lots throughout Southern California." />
            <div className="mt-10">
              <ServiceAreaMap />
            </div>
          </div>
        </section>

        <section id="fleet" className="py-16">
          <div className="container-shell grid gap-8 rounded-[8px] bg-slate-950 p-6 text-white shadow-2xl md:p-10 lg:grid-cols-[1fr_0.9fr]">
            <div>
              <span className="section-kicker border-white/15 bg-white/10 text-cyan-100">Fleet and dealership programs</span>
              <h2 className="mt-5 text-4xl font-black tracking-tight">Commercial cosmetic repair without bottlenecking your operation.</h2>
              <p className="mt-4 leading-8 text-slate-300">AutoFix supports fleet maintenance, dealership repairs, commercial accounts, bulk repair planning, and fast turnaround for inventory or route vehicles.</p>
            </div>
            <div className="grid gap-3">
              {["Fleet maintenance", "Dealership reconditioning", "Commercial account scheduling", "Bulk repair value", "Fast turnaround"].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-[8px] border border-white/10 bg-white/8 p-4 font-bold">
                  <ShieldCheck className="text-cyan-200" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="py-16">
          <div className="container-shell grid gap-8 lg:grid-cols-[0.78fr_1.22fr]">
            <div>
              <span className="section-kicker">FAQ</span>
              <h2 className="mt-5 text-4xl font-black tracking-tight text-slate-950">Clear answers before you book a repair.</h2>
              <p className="mt-4 leading-8 text-slate-600">Know what to send, where we serve, and when mobile repair makes more sense than a traditional body shop.</p>
            </div>
            <FaqAccordion />
          </div>
        </section>

        <section id="contact" className="bg-white/58 py-16">
          <div className="container-shell grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <span className="section-kicker">Free estimate</span>
              <h2 className="mt-5 text-5xl font-black tracking-tight text-slate-950">Get your vehicle looking brand new again.</h2>
              <p className="mt-5 text-lg leading-8 text-slate-600">Send photos for a fast estimate, call now, or start a WhatsApp conversation with AutoFix OnSite.</p>
              <div className="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                <a className="premium-button button-primary" href={site.phoneHref}>
                  <Phone size={18} />
                  Call Now
                </a>
                <a className="premium-button button-secondary" href={site.whatsappHref}>
                  <MessageCircle size={18} />
                  WhatsApp
                </a>
                <a className="premium-button button-secondary" href={`mailto:${site.email}`}>
                  <Camera size={18} />
                  Email Photos
                </a>
              </div>
            </div>
            <LeadForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function SectionIntro({ kicker, title, copy }: { kicker: string; title: string; copy: string }) {
  return (
    <div className="max-w-3xl">
      <span className="section-kicker">{kicker}</span>
      <h2 className="mt-5 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">{title}</h2>
      <p className="mt-4 text-lg leading-8 text-slate-600">{copy}</p>
    </div>
  );
}

function FeatureCard({ title, copy, icon: Icon, compact = false }: { title: string; copy: string; icon: React.ElementType; compact?: boolean }) {
  return (
    <article className="mesh-card group p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-2xl">
      <div className="grid h-12 w-12 place-items-center rounded-[8px] bg-gradient-to-br from-red-500 to-blue-600 text-white transition group-hover:rotate-3 group-hover:scale-105">
        <Icon size={22} />
      </div>
      <h3 className={`mt-5 font-black text-slate-950 ${compact ? "text-xl" : "text-2xl"}`}>{title}</h3>
      <p className="mt-3 leading-7 text-slate-600">{copy}</p>
    </article>
  );
}

function HomepageServiceCards() {
  const cards = [
    {
      page: servicePages.find((item) => item.slug === "paint-repair")!,
      icon: services.find((service) => service.title === "Paint Repair")!.icon,
      image: serviceImageSets["paint-repair"].hero,
    },
    {
      page: servicePages.find((item) => item.slug === "scratch-repair")!,
      icon: services.find((service) => service.title === "Scratch Repair")!.icon,
      image: serviceImageSets["scratch-repair"].hero,
    },
    {
      page: servicePages.find((item) => item.slug === "bumper-repair")!,
      icon: services.find((service) => service.title === "Bumper Repair")!.icon,
      image: serviceImageSets["bumper-repair"].hero,
    },
    {
      page: servicePages.find((item) => item.slug === "dent-repair")!,
      icon: services.find((service) => service.title === "Paintless Dent Repair")!.icon,
      image: serviceImageSets["dent-repair"].hero,
    },
  ];

  return (
    <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
      {cards.map(({ page, icon: Icon, image }) => (
        <article key={page.slug} className="mesh-card group overflow-hidden transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-2xl">
          <Link href={`/${page.slug}`} className="block">
            <div className="relative aspect-[5/4] overflow-hidden">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/72 via-slate-950/0 to-transparent" />
              <div className="absolute bottom-4 left-4 grid h-12 w-12 place-items-center rounded-[8px] bg-gradient-to-br from-red-500 to-blue-600 text-white shadow-lg">
                <Icon size={22} />
              </div>
            </div>
            <div className="p-5">
              <h3 className="text-2xl font-black text-slate-950">{page.navLabel}</h3>
              <p className="mt-3 leading-7 text-slate-600">{page.intro}</p>
              <span className="mt-5 inline-flex font-black text-blue-700">Learn More -&gt;</span>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-12">
      <div className="container-shell grid gap-8 md:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr]">
        <div>
          <Image src="/images/autofixtransparent.png" alt="AutoFix OnSite" width={220} height={88} className="h-auto w-52" />
          <p className="mt-4 max-w-md leading-7 text-slate-600">Premium mobile auto body and cosmetic repair for Orange County, Los Angeles County, and select Inland Empire customers.</p>
        </div>
        <FooterColumn title="Company" links={["Home", "About", "Reviews", "FAQ"]} />
        <FooterColumn title="Services" links={["Bumper Repair", "Scratch Repair", "Paint Repair", "Paint Chip Repair", "PDR"]} />
        <div>
          <h3 className="font-black text-slate-950">Contact</h3>
          <div className="mt-4 grid gap-3 text-sm font-semibold text-slate-600">
            <a href={site.phoneHref}>{site.phone}</a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={`mailto:${site.estimateEmail}`}>{site.estimateEmail}</a>
            <span className="flex items-center gap-2"><MapPin size={16} /> Orange County, CA</span>
            <span>Mon-Sat: 8:00 AM - 6:00 PM</span>
            <span>Privacy Policy - Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h3 className="font-black text-slate-950">{title}</h3>
      <div className="mt-4 grid gap-3 text-sm font-semibold text-slate-600">
        {links.map((link) => (
          <a key={link} href={`/#${link.toLowerCase().replaceAll(" ", "-")}`} className="hover:text-blue-700">
            {link}
          </a>
        ))}
      </div>
    </div>
  );
}

function JsonLd() {
  const json = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AutoBodyShop",
        "@id": `${site.url}/#business`,
        name: site.name,
        url: site.url,
        telephone: site.phone,
        email: site.email,
        image: `${site.url}/images/autofixtransparent.png`,
        areaServed: ["Orange County", "Los Angeles County", "Inland Empire"],
        foundingDate: "1991",
        aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "5000" },
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Do you offer mobile auto body repair in Orange County?",
            acceptedAnswer: { "@type": "Answer", text: "Yes. AutoFix OnSite dispatches mobile technicians across Orange County and nearby Southern California areas." },
          },
          {
            "@type": "Question",
            name: "Can I get an estimate from photos?",
            acceptedAnswer: { "@type": "Answer", text: "Yes. Send photos to pictures@autofixonsite.com for a free estimate and repair recommendation." },
          },
        ],
      },
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }} />;
}
