"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { faqs } from "@/lib/data";

export function FaqAccordion() {
  const [open, setOpen] = useState(0);

  return (
    <div className="grid gap-3">
      {faqs.map((faq, index) => (
        <div key={faq.question} className="mesh-card overflow-hidden">
          <button
            type="button"
            className="flex w-full items-center justify-between gap-5 p-5 text-left"
            aria-expanded={open === index}
            onClick={() => setOpen(open === index ? -1 : index)}
          >
            <span className="text-lg font-black text-slate-950">{faq.question}</span>
            <ChevronDown className={`shrink-0 transition ${open === index ? "rotate-180" : ""}`} />
          </button>
          {open === index ? <p className="border-t border-slate-100 px-5 pb-5 pt-4 text-slate-600">{faq.answer}</p> : null}
        </div>
      ))}
    </div>
  );
}
