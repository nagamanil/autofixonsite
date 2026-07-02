import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Camera, CheckCircle2, Phone } from "lucide-react";
import { Header } from "@/components/Header";
import { LeadForm } from "@/components/LeadForm";
import { services, serviceAreas, site } from "@/lib/data";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return serviceAreas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const area = serviceAreas.find((item) => item.slug === slug);

  if (!area) {
    return {};
  }

  return {
    title: area.title,
    description: area.description,
    keywords: area.keywords,
    alternates: {
      canonical: `${site.url}/service-areas/${area.slug}`,
    },
    openGraph: {
      title: area.title,
      description: area.description,
      url: `${site.url}/service-areas/${area.slug}`,
    },
  };
}

export default async function ServiceAreaPage({ params }: Props) {
  const { slug } = await params;
  const area = serviceAreas.find((item) => item.slug === slug);

  if (!area) {
    notFound();
  }

  const json = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: area.title,
    provider: {
      "@type": "AutoBodyShop",
      name: site.name,
      telephone: site.phone,
      url: site.url,
    },
    areaServed: area.name,
    description: area.description,
  };

  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }} />
      <main className="pt-28">
        <section className="pb-16 pt-8">
          <div className="container-shell grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <Link href="/#service-areas" className="inline-flex items-center gap-2 text-sm font-black text-blue-700">
                <ArrowLeft size={16} />
                Back to service areas
              </Link>
              <h1 className="mt-6 text-5xl font-black leading-tight tracking-tight text-slate-950">{area.title}</h1>
              <p className="mt-5 text-lg leading-8 text-slate-600">{area.description}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a className="premium-button button-primary" href={site.phoneHref}>
                  <Phone size={18} />
                  Call {site.phone}
                </a>
                <a className="premium-button button-secondary" href={`mailto:${site.estimateEmail}`}>
                  <Camera size={18} />
                  Email Photos
                </a>
              </div>
              <div className="mt-8 grid gap-3">
                {services.slice(0, 4).map((service) => (
                  <div key={service.title} className="flex items-start gap-3 rounded-[8px] border border-slate-200 bg-white p-4">
                    <CheckCircle2 className="mt-1 text-blue-600" size={18} />
                    <div>
                      <h2 className="font-black text-slate-950">{service.title} in {area.name}</h2>
                      <p className="text-sm leading-6 text-slate-600">{service.copy}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <LeadForm />
          </div>
        </section>
      </main>
    </>
  );
}
