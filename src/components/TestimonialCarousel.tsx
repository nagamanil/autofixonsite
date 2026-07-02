"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { testimonials } from "@/lib/data";

export function TestimonialCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setActive((value) => (value + 1) % testimonials.length), 4200);
    return () => window.clearInterval(timer);
  }, []);

  const current = testimonials[active];

  return (
    <div className="mesh-card p-6">
      <div className="flex gap-1 text-amber-500" aria-label="Five star review">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star key={index} size={20} fill="currentColor" />
        ))}
      </div>
      <blockquote className="mt-5 text-2xl font-black leading-snug text-slate-950">&ldquo;{current.review}&rdquo;</blockquote>
      <div className="mt-6 flex items-center gap-4">
        <div className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-red-500 to-blue-600 text-lg font-black text-white">
          {current.name.slice(0, 1)}
        </div>
        <div>
          <div className="font-black text-slate-950">{current.name}</div>
          <div className="text-sm font-semibold text-slate-500">
            {current.city} - {current.vehicle}
          </div>
        </div>
      </div>
      <div className="mt-6 flex gap-2">
        {testimonials.map((testimonial, index) => (
          <button
            key={testimonial.name}
            type="button"
            onClick={() => setActive(index)}
            className={`h-2.5 rounded-full transition ${active === index ? "w-9 bg-blue-600" : "w-2.5 bg-slate-300"}`}
            aria-label={`Show review from ${testimonial.name}`}
          />
        ))}
      </div>
    </div>
  );
}
