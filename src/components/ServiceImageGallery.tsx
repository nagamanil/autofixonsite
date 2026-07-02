"use client";

import Image from "next/image";
import { Maximize2, X } from "lucide-react";
import { useMemo, useState } from "react";
import { galleryImages, type ServiceImage } from "@/lib/service-images";

const categories = ["All", "Before & After", "Paint Repair", "Scratch Repair", "Bumper Repair", "Dent Repair"] as const;

export function ServiceImageGallery({
  images = galleryImages,
  defaultCategory = "All",
}: {
  images?: readonly ServiceImage[];
  defaultCategory?: (typeof categories)[number];
}) {
  const [active, setActive] = useState<(typeof categories)[number]>(defaultCategory);
  const [openImage, setOpenImage] = useState<ServiceImage | null>(null);

  const visibleImages = useMemo(
    () =>
      images.filter((image) => {
        if (active === "All") return true;
        if (active === "Before & After") return image.kind === "Before & After";
        return image.category === active;
      }),
    [active, images],
  );

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActive(category)}
            className={`rounded-full border px-4 py-2 text-sm font-black transition ${
              active === category
                ? "border-blue-600 bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-700"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {visibleImages.map((image, index) => (
          <article key={`${image.src}-${index}`} className="mesh-card group mb-5 break-inside-avoid overflow-hidden">
            <button type="button" className="block w-full text-left" onClick={() => setOpenImage(image)}>
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/0 to-transparent opacity-90" />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-black uppercase tracking-[0.14em] text-blue-700 shadow">
                  {image.kind ?? image.category}
                </span>
                <span className="absolute bottom-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-slate-950 shadow">
                  <Maximize2 size={18} />
                </span>
              </div>
              <div className="p-5">
                <p className="font-bold leading-7 text-slate-700">{image.caption}</p>
                <p className="mt-2 text-sm font-semibold text-slate-500">Orange County, Los Angeles County, Irvine, Anaheim, Long Beach, Huntington Beach, and Inland Empire.</p>
              </div>
            </button>
          </article>
        ))}
      </div>

      {openImage ? (
        <div className="fixed inset-0 z-[80] grid place-items-center bg-slate-950/82 p-4 backdrop-blur" role="dialog" aria-modal="true">
          <div className="w-full max-w-4xl overflow-hidden rounded-[8px] bg-white shadow-2xl">
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 p-4">
              <div>
                <div className="text-xs font-black uppercase tracking-[0.16em] text-blue-700">{openImage.category}</div>
                <h3 className="text-xl font-black text-slate-950">{openImage.caption}</h3>
              </div>
              <button
                type="button"
                onClick={() => setOpenImage(null)}
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-800"
                aria-label="Close image preview"
              >
                <X size={18} />
              </button>
            </div>
            <div className="relative aspect-[16/10] bg-slate-950">
              <Image src={openImage.src} alt={openImage.alt} fill sizes="90vw" className="object-contain" />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
