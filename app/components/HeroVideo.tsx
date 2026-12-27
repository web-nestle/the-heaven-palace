"use client";

import Link from "next/link";

export default function HeroVideo() {
  return (
    <section className="relative w-full h-[85vh] md:h-[90vh] flex items-center justify-center overflow-hidden border-b border-[#D4AF37]/50">
      {/* Your Local Background Video from public/hero.mp4 */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover scale-105 filter brightness-75 contrast-110"
      >
        <source src="/hero.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Luxury Dark Burgundy & Gold Gradient Tint Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#560D0E]/90 via-[#560D0E]/75 to-[#3B2F2A]/80 mix-blend-multiply" />
      <div className="absolute inset-0 bg-black/30" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-5 text-center flex flex-col items-center">
        <span className="text-[#D4AF37] text-xs font-semibold tracking-[4px] uppercase mb-4 px-4 py-1 rounded-full border border-[#D4AF37]/40 bg-[#560D0E]/40 backdrop-blur-sm">
          EST. 1985 • ARTISANAL PATISSERIE
        </span>

        <h1 className="font-[family-name:var(--font-serif)] text-4xl sm:text-6xl md:text-7xl font-bold text-[#FAF4E8] leading-[1.15] mb-6 drop-shadow-md">
          Where Every Celebration Becomes Timeless.
        </h1>

        <p className="text-[#FAF4E8]/90 text-sm sm:text-base md:text-lg max-w-2xl mx-auto mb-10 font-light leading-relaxed">
          Handcrafted royal tier cakes, French entremets, and bespoke confections baked with heirloom recipes and gilded perfection.
        </p>

        <div className="flex flex-wrap justify-center gap-5">
          <Link
            href="#cakes"
            className="bg-[#FAF4E8] text-[#560D0E] hover:bg-[#D4AF37] hover:text-[#560D0E] border border-[#D4AF37] px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[2px] transition duration-300 shadow-xl"
          >
            Explore Creations
          </Link>
          <Link
            href="#heritage"
            className="bg-transparent text-[#FAF4E8] hover:bg-[#FAF4E8]/10 border border-[#D4AF37] px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[2px] transition duration-300 backdrop-blur-sm"
          >
            Book a Tasting
          </Link>
        </div>
      </div>
    </section>
  );
}