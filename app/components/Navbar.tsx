"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["cakes", "heritage", "bespoke"];
      const scrollPos = window.scrollY + 250;

      if (window.scrollY < 300) {
        setActiveSection("home");
        return;
      }

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-[#560D0E] border-b border-[#D4AF37]/80 shadow-xl">
      <div className="w-full pl-4 pr-5 md:pl-8 md:pr-10 py-3 flex items-center justify-between">
        
        {/* Emblem Icon + Editorial Brand Typography (Target for Preloader) */}
        <Link
          id="navbar-brand-target"
          href="/"
          onClick={() => setActiveSection("home")}
          className="group flex items-center gap-3.5 md:gap-4 select-none"
        >
          {/* Square Logo Icon */}
          <div className="relative flex items-center justify-center shrink-0">
            <Image
              src="/emblem.png"
              alt="The Heaven Palace Emblem"
              width={52}
              height={52}
              priority
              unoptimized
              className="h-11 w-11 md:h-13 md:w-13 object-contain rounded-lg border border-[#D4AF37]/50 p-0.5 group-hover:border-[#D4AF37] transition duration-300"
            />
          </div>

          {/* Subtle Vertical Gold Divider */}
          <span className="h-9 md:h-11 w-[1px] bg-gradient-to-b from-transparent via-[#D4AF37]/60 to-transparent"></span>

          {/* Stacked Luxury Brand Name */}
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2 w-full justify-center mb-0.5">
              <span className="h-[1px] w-6 md:w-9 bg-gradient-to-r from-transparent to-[#D4AF37]"></span>
              <span className="font-[family-name:var(--font-serif)] text-[9px] md:text-[11px] font-semibold tracking-[4.5px] text-[#D4AF37] uppercase">
                THE
              </span>
              <span className="h-[1px] w-6 md:w-9 bg-gradient-to-l from-transparent to-[#D4AF37]"></span>
            </div>

            <span className="font-[family-name:var(--font-serif)] text-xl md:text-[26px] font-bold tracking-[3px] leading-none bg-gradient-to-b from-[#FFFDF9] via-[#FAF4E8] to-[#D4AF37] bg-clip-text text-transparent group-hover:from-[#D4AF37] group-hover:to-[#FAF4E8] transition-all duration-500">
              HEAVEN PALACE
            </span>

            <div className="flex items-center gap-2 w-full justify-center mt-1">
              <span className="h-[0.5px] w-10 md:w-14 bg-gradient-to-r from-transparent to-[#D4AF37]/70"></span>
              <span className="w-1.5 h-1.5 rotate-45 bg-[#D4AF37]"></span>
              <span className="h-[0.5px] w-10 md:w-14 bg-gradient-to-l from-transparent to-[#D4AF37]/70"></span>
            </div>
          </div>
        </Link>

        {/* Desktop Nav Links with Scroll Spy Highlight */}
        <nav className="hidden md:flex items-center gap-9 text-xs uppercase tracking-[2px]">
          <Link
            href="/"
            onClick={() => setActiveSection("home")}
            className={`transition duration-300 pb-1 border-b-2 ${
              activeSection === "home"
                ? "text-[#D4AF37] font-bold border-[#D4AF37]"
                : "text-[#FAF4E8] border-transparent hover:text-[#D4AF37] hover:border-[#D4AF37]"
            }`}
          >
            Home
          </Link>
          <Link
            href="/#cakes"
            onClick={() => setActiveSection("cakes")}
            className={`transition duration-300 pb-1 border-b-2 ${
              activeSection === "cakes"
                ? "text-[#D4AF37] font-bold border-[#D4AF37]"
                : "text-[#FAF4E8] border-transparent hover:text-[#D4AF37] hover:border-[#D4AF37]"
            }`}
          >
            Our Cakes
          </Link>
          <Link
            href="/#heritage"
            onClick={() => setActiveSection("heritage")}
            className={`transition duration-300 pb-1 border-b-2 ${
              activeSection === "heritage"
                ? "text-[#D4AF37] font-bold border-[#D4AF37]"
                : "text-[#FAF4E8] border-transparent hover:text-[#D4AF37] hover:border-[#D4AF37]"
            }`}
          >
            Our Heritage
          </Link>
          <Link
            href="/#bespoke"
            onClick={() => setActiveSection("bespoke")}
            className={`transition duration-300 pb-1 border-b-2 ${
              activeSection === "bespoke"
                ? "text-[#D4AF37] font-bold border-[#D4AF37]"
                : "text-[#FAF4E8] border-transparent hover:text-[#D4AF37] hover:border-[#D4AF37]"
            }`}
          >
            Tasting & Bespoke
          </Link>
        </nav>

        {/* Cream CTA Button */}
        <div className="hidden md:block">
          <Link
            className="bg-[#FAF4E8] text-[#560D0E] hover:bg-[#D4AF37] hover:text-[#560D0E] border border-[#D4AF37] px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-[1.5px] transition duration-300 shadow-sm"
            href="#bespoke"
          >
            Order Bespoke
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-[#FAF4E8] hover:text-[#D4AF37] focus:outline-none text-2xl"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#560D0E] border-t border-[#D4AF37]/40 px-6 py-5 flex flex-col gap-4">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="text-[#D4AF37] text-sm uppercase tracking-widest"
          >
            Home
          </Link>
          <Link
            href="#cakes"
            onClick={() => setMobileMenuOpen(false)}
            className="text-[#FAF4E8] text-sm uppercase tracking-widest"
          >
            Our Cakes
          </Link>
          <Link
            href="#heritage"
            onClick={() => setMobileMenuOpen(false)}
            className="text-[#FAF4E8] text-sm uppercase tracking-widest"
          >
            Our Heritage
          </Link>
          <Link
            href="#bespoke"
            onClick={() => setMobileMenuOpen(false)}
            className="text-[#FAF4E8] text-sm uppercase tracking-widest"
          >
            Tasting & Bespoke
          </Link>
          <Link
            href="#bespoke"
            onClick={() => setMobileMenuOpen(false)}
            className="bg-[#FAF4E8] text-[#560D0E] text-center py-2.5 rounded-full text-xs font-semibold uppercase tracking-widest mt-2"
          >
            Order Bespoke
          </Link>
        </div>
      )}
    </header>
  );
}