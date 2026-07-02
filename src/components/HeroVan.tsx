"use client";

export function HeroVan() {
  return (
    <div className="absolute inset-0 -z-20 overflow-hidden bg-slate-950">
      <video
        className="absolute inset-0 h-full w-full scale-[1.04] object-cover object-[66%_center] opacity-95"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="AutoFix OnSite mobile repair van animation"
      >
        <source src="/videos/AI_Website_Animation_van.mp4" type="video/mp4" />
      </video>

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(248,250,252,0.99)_0%,rgba(248,250,252,0.95)_38%,rgba(248,250,252,0.68)_62%,rgba(248,250,252,0.22)_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.84),transparent_23rem),radial-gradient(circle_at_82%_20%,rgba(6,182,212,0.2),transparent_24rem),linear-gradient(180deg,rgba(255,255,255,0.36)_0%,rgba(239,246,255,0.96)_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-white/18 sm:bg-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-slate-50 to-transparent" />
      <div className="pointer-events-none absolute right-0 top-24 h-28 w-2/3 speed-trail rounded-full bg-gradient-to-l from-cyan-300/0 via-cyan-200/24 to-blue-500/0 blur-xl" />
      <div className="pointer-events-none absolute right-16 top-40 h-16 w-1/2 speed-trail rounded-full bg-gradient-to-l from-white/0 via-white/16 to-cyan-400/0 blur-lg" />

      <div className="pointer-events-none absolute inset-0 opacity-55">
        {Array.from({ length: 18 }).map((_, index) => (
          <span
            key={index}
            className="absolute h-1 w-1 rounded-full bg-cyan-100/70"
            style={{
              left: `${8 + ((index * 13) % 82)}%`,
              top: `${14 + ((index * 19) % 68)}%`,
              boxShadow: "0 0 16px rgba(125, 211, 252, 0.95)",
            }}
          />
        ))}
      </div>
    </div>
  );
}
