"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems, site } from "@/lib/data";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/88 shadow-[0_16px_44px_rgba(15,23,42,0.08)] backdrop-blur-2xl" : "bg-white/0"
      }`}
    >
      <div className="container-shell flex h-22 items-center justify-between gap-4">
        <Link
          href="/"
          className="group flex min-w-[156px] items-center rounded-full border border-white/70 bg-white/72 px-4 py-2 shadow-[0_12px_36px_rgba(15,23,42,0.08)] backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-white"
          aria-label="AutoFix OnSite home"
        >
          <Image
            src="/images/autofixtransparent.png"
            alt="AutoFix OnSite"
            width={176}
            height={70}
            priority
            className="h-10 w-auto object-contain transition group-hover:scale-[1.02] sm:h-11"
          />
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-white/70 bg-white/60 p-1 text-[13px] font-bold text-slate-700 shadow-[0_12px_34px_rgba(15,23,42,0.07)] backdrop-blur-xl lg:flex">
          {navItems.map(([label, href]) => (
            <Link
              key={label}
              href={href}
              className={`relative whitespace-nowrap rounded-full px-2.5 py-2 transition hover:bg-white hover:text-blue-700 ${
                pathname === href ? "bg-white text-blue-700 shadow-sm" : ""
              }`}
            >
              {label}
              {pathname === href ? <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-red-500 to-blue-600" /> : null}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <a className="header-button header-button-secondary" href={site.phoneHref}>
            <Phone size={17} />
            Call Now
          </a>
          <Link className="header-button header-button-primary" href="/contact">
            Book Free Estimate
          </Link>
        </div>

        <button
          type="button"
          className="grid h-12 w-12 place-items-center rounded-full border border-white/80 bg-white/88 text-slate-900 shadow-[0_12px_30px_rgba(15,23,42,0.1)] backdrop-blur-xl lg:hidden"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-slate-200 bg-white/96 px-4 pb-5 shadow-xl backdrop-blur-xl lg:hidden">
          <nav className="mx-auto grid max-w-md gap-1 py-3 text-sm font-semibold text-slate-800">
            {navItems.map(([label, href]) => (
              <Link
                key={label}
                href={href}
                className={`rounded-md px-3 py-3 hover:bg-slate-100 ${pathname === href ? "bg-blue-50 text-blue-700" : ""}`}
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="mx-auto grid max-w-md gap-2 sm:grid-cols-2">
            <a className="header-button header-button-secondary" href={site.phoneHref}>
              Call Now
            </a>
            <Link className="header-button header-button-primary" href="/contact" onClick={() => setOpen(false)}>
              Book Free Estimate
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
