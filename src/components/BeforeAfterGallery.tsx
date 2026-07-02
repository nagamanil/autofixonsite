"use client";

import { useMemo, useState } from "react";
import { Maximize2, X } from "lucide-react";
import { galleryItems } from "@/lib/data";

const categories = ["All", ...Array.from(new Set(galleryItems.map((item) => item.category)))];

export function BeforeAfterGallery() {
  const [active, setActive] = useState("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const items = useMemo(
    () => galleryItems.filter((item) => active === "All" || item.category === active),
    [active],
  );

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActive(category)}
            className={`rounded-full border px-4 py-2 text-sm font-bold transition ${
              active === category
                ? "border-blue-600 bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                : "border-slate-200 bg-white text-slate-700 hover:border-blue-300"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {items.map((item, index) => (
          <article key={item.title} className="group mesh-card overflow-hidden">
            <div className="grid min-h-[270px] grid-cols-2">
              <div className="relative overflow-hidden bg-[linear-gradient(135deg,#334155,#0f172a)] p-5 text-white">
                <div className="absolute inset-0 opacity-45 [background-image:repeating-linear-gradient(135deg,rgba(255,255,255,0.14)_0_1px,transparent_1px_16px)]" />
                <div className="relative z-10">
                  <span className="rounded-full bg-white/14 px-3 py-1 text-xs font-black uppercase tracking-[0.15em]">
                    Before
                  </span>
                  <p className="mt-20 text-lg font-black leading-tight">{item.before}</p>
                </div>
              </div>
              <div className="relative overflow-hidden bg-[radial-gradient(circle_at_30%_25%,#ecfeff,transparent_10rem),linear-gradient(135deg,#ffffff,#dbeafe)] p-5">
                <div className="absolute -right-8 top-10 h-32 w-32 rounded-full border-[18px] border-red-400/18 transition group-hover:scale-125" />
                <div className="relative z-10">
                  <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-black uppercase tracking-[0.15em] text-white">
                    After
                  </span>
                  <p className="mt-20 text-lg font-black leading-tight text-slate-950">{item.after}</p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between gap-3 p-5">
              <div>
                <h3 className="text-lg font-black text-slate-950">{item.title}</h3>
                <p className="text-sm font-semibold text-slate-500">{item.category} repair</p>
              </div>
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-slate-900 transition hover:border-blue-300 hover:text-blue-700"
                aria-label={`Open ${item.title} lightbox`}
              >
                <Maximize2 size={18} />
              </button>
            </div>
          </article>
        ))}
      </div>

      {openIndex !== null ? (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-slate-950/80 p-4 backdrop-blur" role="dialog" aria-modal="true">
          <div className="max-w-3xl overflow-hidden rounded-[8px] bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 p-4">
              <strong>{items[openIndex]?.title}</strong>
              <button
                type="button"
                onClick={() => setOpenIndex(null)}
                className="grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-slate-800"
                aria-label="Close lightbox"
              >
                <X size={18} />
              </button>
            </div>
            <div className="grid md:grid-cols-2">
              <div className="bg-slate-900 p-8 text-white">
                <p className="text-xs font-black uppercase tracking-[0.18em] text-slate-300">Before</p>
                <p className="mt-28 text-2xl font-black">{items[openIndex]?.before}</p>
              </div>
              <div className="bg-blue-50 p-8 text-slate-950">
                <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-700">After</p>
                <p className="mt-28 text-2xl font-black">{items[openIndex]?.after}</p>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
