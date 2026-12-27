"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "./components/Navbar";
import LoadingScreen from "./components/LoadingScreen";
import Reveal from "./components/Reveal";
import Footer from "./components/Footer";
import { CAKES_CATALOG } from "./data/cakes";

const CATEGORIES = [
  "All Creations",
  "Signature Tiers",
  "French Entremets",
  "Wedding & Bespoke",
] as const;

const CELEBRATION_GALLERY = [
  {
    title: "Royal Wedding Tiers",
    category: "Wedding Cakes",
    image: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Gilded Birthday Creations",
    category: "Birthday Cakes",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Anniversary Truffle Confections",
    category: "Anniversary Cakes",
    image: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Engagement Floral Sculptures",
    category: "Engagement Cakes",
    image: "https://images.unsplash.com/photo-1519340333755-56e9c1d04579?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Corporate Gala Masterpieces",
    category: "Corporate Celebrations",
    image: "https://images.unsplash.com/photo-1562440499-64c9a111f713?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Bespoke Sugar Art",
    category: "Custom Creations",
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80",
  },
];

const ORDERING_STEPS = [
  {
    step: "01",
    title: "Share Your Vision",
    description: "Tell us about your celebration, guest count, and design preferences through our concierge form or boutique consultation.",
  },
  {
    step: "02",
    title: "Choose Your Flavours",
    description: "Select from our single-origin Belgian chocolates, pistachio rose creams, and Madagascan vanilla infusions.",
  },
  {
    step: "03",
    title: "Finalise Your Design",
    description: "Review your custom blueprint, gold leaf specifications, and plaque lettering with our master pastry designers.",
  },
  {
    step: "04",
    title: "Request Your Creation",
    description: "Your cake is handcrafted fresh to order and delivered via our white-glove chilled transport service.",
  },
];

const FAQS = [
  {
    q: "How far in advance should I place an order?",
    a: "We recommend reserving signature collection cakes at least 24 to 48 hours in advance. Multi-tier wedding and bespoke celebration cakes require 72 hours to 7 days notice to ensure meticulous craftsmanship.",
  },
  {
    q: "Can I customise my cake design?",
    a: "Yes. Every creation is handcrafted to order. You can request specific weight tiers, custom gold-lettered chocolate plaques, and bespoke sugar floristry during the reservation process.",
  },
  {
    q: "Are eggless options available?",
    a: "Absolutely. All our signature confections and bespoke tiers can be crafted in 100% eggless formulations without compromising on texture or rich flavor.",
  },
  {
    q: "Can I request specific flavours or dietary adjustments?",
    a: "Our atelier works with premium couverture chocolates, fresh fruit reductions, and nut praline crunches. Please mention any specific flavor preferences or dietary requirements in your consultation request.",
  },
  {
    q: "How does the cake consultation process work?",
    a: "You can schedule a private consultation online or visit our flagship boutique to discuss your celebration concept, explore tasting notes, and review custom structural designs.",
  },
  {
    q: "Can I request a custom celebration cake?",
    a: "Yes, our master confectioners specialize in bringing unique conceptual designs to life for weddings, galas, and milestone anniversaries.",
  },
];

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>("All Creations");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Form State & Safe Date Initialization
  const [todayDate, setTodayDate] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    occasionType: "Multi-Tier Wedding Cake",
    eventDate: "",
    notes: "",
  });
  const [tastingSubmitted, setTastingSubmitted] = useState(false);

  useEffect(() => {
    setTodayDate(new Date().toISOString().split("T")[0]);
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.eventDate) return;
    setTastingSubmitted(true);
  };

  const filteredCakes =
    activeCategory === "All Creations"
      ? CAKES_CATALOG
      : CAKES_CATALOG.filter((cake) => cake.category === activeCategory);

  return (
    <>
      <LoadingScreen />
      <Navbar />
      <main className="bg-[#FAF4E8] text-[#3B2F2A] overflow-x-hidden">
        
        {/* 1. HERO SECTION WITH VIDEO BACKGROUND & SCROLL INDICATOR */}
        <section className="relative w-full h-[88vh] md:h-[92vh] flex items-center justify-center overflow-hidden border-b border-[#D4AF37]/60">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover scale-105 filter brightness-75 contrast-110"
          >
            <source src="/hero.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          <div className="absolute inset-0 bg-gradient-to-r from-[#560D0E]/85 via-[#560D0E]/65 to-[#3B2F2A]/75 mix-blend-multiply" />
          <div className="absolute inset-0 bg-black/25" />

          <div className="relative z-10 max-w-4xl mx-auto px-5 text-center flex flex-col items-center">
            <span className="text-[#D4AF37] text-xs font-semibold tracking-[4px] uppercase mb-4 px-4 py-1.5 rounded-full border border-[#D4AF37]/50 bg-[#560D0E]/50">
              EST. 1985 • HAUTE PATISSERIE
            </span>
            <h1 className="font-[family-name:var(--font-serif)] text-4xl sm:text-6xl md:text-7xl font-bold text-[#FAF4E8] leading-[1.12] mb-6 drop-shadow-md">
              Where Every Celebration Becomes Timeless.
            </h1>
            <p className="text-[#FAF4E8]/90 text-sm sm:text-base md:text-lg max-w-2xl mx-auto mb-10 font-light leading-relaxed">
              Handcrafted royal tier cakes, French entremets, and bespoke wedding confections baked with heirloom recipes and 24-karat gilded perfection.
            </p>

            <div className="flex flex-wrap justify-center gap-5">
              <Link
                className="bg-[#FAF4E8] text-[#560D0E] hover:bg-[#D4AF37] hover:text-[#560D0E] border border-[#D4AF37] px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[2px] transition duration-300 shadow-xl"
                href="#cakes"
              >
                Explore Collection
              </Link>
              <Link
                className="bg-[#560D0E]/60 text-[#FAF4E8] hover:bg-[#560D0E] border border-[#D4AF37] px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[2px] transition duration-300"
                href="#bespoke"
              >
                Book a Tasting
              </Link>
            </div>
          </div>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2 text-[#D4AF37]/80 animate-bounce">
            <span className="text-[10px] uppercase tracking-[3px] font-medium">Scroll</span>
            <div className="w-4 h-7 rounded-full border border-[#D4AF37]/60 flex items-start justify-center p-1">
              <div className="w-1 h-2 bg-[#D4AF37] rounded-full animate-pulse" />
            </div>
          </div>
        </section>

        {/* LUXURY PILLARS STRIP */}
        <section className="bg-[#560D0E] text-[#FAF4E8] border-b border-[#D4AF37]/50 py-5 px-4">
          <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center md:justify-between gap-4 text-[11px] md:text-xs uppercase tracking-[2.5px] text-[#D4AF37]">
            <span>✦ Single-Origin Belgian Couverture</span>
            <span>✦ 24K Edible Gold Gilding</span>
            <span>✦ 100% Eggless Craft Available</span>
            <span>✦ White-Glove Chilled Delivery</span>
          </div>
        </section>

        {/* 2. SIGNATURE CREATIONS & INTERACTIVE FILTER */}
        <section id="cakes" className="max-w-6xl mx-auto py-24 px-5">
          <Reveal>
            <div className="text-center mb-12">
              <span className="text-[#B38B22] text-xs font-semibold tracking-[3px] uppercase">
                ROYAL COLLECTION
              </span>
              <h2 className="font-[family-name:var(--font-serif)] text-4xl md:text-5xl font-semibold text-[#560D0E] mt-2">
                Signature Confections
              </h2>
              <div className="w-16 h-0.5 bg-[#D4AF37] mx-auto mt-4"></div>
            </div>

            <div className="flex flex-wrap justify-center gap-3 mb-14">
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-[1.8px] border transition duration-300 cursor-pointer ${
                      isActive
                        ? "bg-[#560D0E] text-[#FAF4E8] border-[#D4AF37] shadow-md"
                        : "bg-white text-[#560D0E] border-[#D4AF37]/40 hover:border-[#D4AF37]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCakes.map((cake, index) => (
              <Reveal key={cake.slug} delay={index * 80}>
                <div className="group bg-white border border-[#D4AF37]/50 rounded-2xl overflow-hidden relative shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col h-full">
                  {cake.badge && (
                    <span className="absolute top-4 right-4 z-10 bg-[#560D0E] text-[#FAF4E8] border border-[#D4AF37] px-3.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-[1.5px] shadow">
                      {cake.badge}
                    </span>
                  )}

                  <Link href={`/cakes/${cake.slug}`} className="block h-68 overflow-hidden relative">
                    <img
                      src={cake.image}
                      alt={cake.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute bottom-3 left-3 bg-[#FAF4E8]/95 text-[#560D0E] border border-[#D4AF37]/60 px-3 py-1 rounded-full text-xs font-bold">
                      From ₹{cake.priceINR.toLocaleString("en-IN")}
                    </div>
                  </Link>

                  <div className="p-6 text-center flex flex-col flex-grow justify-between">
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-[2px] text-[#B38B22]">
                        {cake.category}
                      </span>
                      <Link href={`/cakes/${cake.slug}`}>
                        <h3 className="font-[family-name:var(--font-serif)] text-2xl font-bold text-[#560D0E] mt-1 mb-2 group-hover:text-[#B38B22] transition">
                          {cake.name}
                        </h3>
                      </Link>
                      <p className="text-sm text-[#3B2F2A]/85 mb-5 leading-relaxed line-clamp-2">
                        {cake.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#D4AF37]/25 flex items-center justify-center gap-3">
                      <Link
                        className="w-full bg-[#F6DFE3] text-[#560D0E] hover:bg-[#560D0E] hover:text-[#FAF4E8] border border-[#D4AF37]/70 py-2.5 rounded-full text-xs font-semibold uppercase tracking-[1.5px] transition"
                        href={`/cakes/${cake.slug}`}
                      >
                        Customize & Reserve
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 3. CELEBRATION GALLERY */}
        <section className="bg-white py-24 px-5 border-y border-[#D4AF37]/30">
          <div className="max-w-6xl mx-auto">
            <Reveal>
              <div className="text-center mb-16">
                <span className="text-[#B38B22] text-xs font-semibold tracking-[3px] uppercase">
                  ATELIER INSPIRATION
                </span>
                <h2 className="font-[family-name:var(--font-serif)] text-4xl md:text-5xl font-semibold text-[#560D0E] mt-2">
                  Celebration Gallery
                </h2>
                <div className="w-16 h-0.5 bg-[#D4AF37] mx-auto mt-4"></div>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {CELEBRATION_GALLERY.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 70}>
                  <div className="group relative h-80 rounded-2xl overflow-hidden border border-[#D4AF37]/40 shadow-md">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#560D0E]/90 via-[#560D0E]/30 to-transparent opacity-85 group-hover:opacity-95 transition" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-center text-[#FAF4E8]">
                      <span className="text-[10px] font-semibold tracking-[2px] uppercase text-[#D4AF37] block mb-1">
                        {item.category}
                      </span>
                      <h3 className="font-[family-name:var(--font-serif)] text-xl font-bold tracking-wide">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 4. HOW IT WORKS */}
        <section className="max-w-6xl mx-auto py-24 px-5">
          <Reveal>
            <div className="text-center mb-16">
              <span className="text-[#B38B22] text-xs font-semibold tracking-[3px] uppercase">
                SEAMLESS COMMISSIONING
              </span>
              <h2 className="font-[family-name:var(--font-serif)] text-4xl md:text-5xl font-semibold text-[#560D0E] mt-2">
                How It Works
              </h2>
              <div className="w-16 h-0.5 bg-[#D4AF37] mx-auto mt-4"></div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {ORDERING_STEPS.map((stepItem, idx) => (
              <Reveal key={stepItem.step} delay={idx * 100}>
                <div className="bg-white border border-[#D4AF37]/50 rounded-2xl p-8 text-center shadow-sm h-full flex flex-col justify-between relative">
                  <span className="absolute top-4 right-5 font-[family-name:var(--font-serif)] text-3xl font-bold text-[#D4AF37]/30">
                    {stepItem.step}
                  </span>
                  <div>
                    <h3 className="font-[family-name:var(--font-serif)] text-xl font-bold text-[#560D0E] mb-3 mt-4">
                      {stepItem.title}
                    </h3>
                    <p className="text-sm text-[#3B2F2A]/85 leading-relaxed">
                      {stepItem.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 5. PACKAGING & PRESENTATION */}
        <section className="bg-[#560D0E] text-[#FAF4E8] py-24 px-5 border-y border-[#D4AF37]">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden border-2 border-[#D4AF37] shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1549488344-cbb6c34cf08b?auto=format&fit=crop&w=900&q=80"
                  alt="Luxury Packaging & Presentation"
                  className="w-full h-[400px] object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={150} className="lg:col-span-6">
              <span className="text-[#D4AF37] text-xs font-semibold tracking-[3px] uppercase">
                EXQUISITE UNBOXING
              </span>
              <h2 className="font-[family-name:var(--font-serif)] text-4xl md:text-5xl font-bold text-[#D4AF37] mt-2 mb-5 leading-tight">
                Museum-Grade Presentation
              </h2>
              <p className="text-sm md:text-base text-[#FAF4E8]/90 leading-relaxed mb-6">
                Every creation from The Heaven Palace is encased in our signature rigid archival presentation box, secured with satin ribbon seals and temperature-stabilized compartments to ensure absolute structural and aesthetic perfection upon arrival.
              </p>
              <div className="flex items-center gap-3 text-xs text-[#D4AF37] tracking-widest uppercase">
                <span>✦ Secure Rigid Box</span>
                <span>✦ Chilled Transport</span>
                <span>✦ Gold Foil Certificate</span>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 6. HERITAGE SECTION */}
        <section id="heritage" className="bg-[#F6DFE3]/70 py-24 px-5 border-y border-[#D4AF37]/40">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden border-2 border-[#D4AF37] shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80"
                  alt="Master Pastry Chef Crafting"
                  className="w-full h-[420px] object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={150} className="lg:col-span-6">
              <span className="text-[#B38B22] text-xs font-semibold tracking-[3px] uppercase">
                THE HEAVEN PALACE PROMISE
              </span>
              <h2 className="font-[family-name:var(--font-serif)] text-4xl md:text-5xl font-bold text-[#560D0E] mt-2 mb-5 leading-tight">
                Four Decades of Royal Confectionery Art
              </h2>
              <p className="text-sm md:text-base text-[#3B2F2A]/90 leading-relaxed mb-6">
                Since 1985, our master confectioners have blended classic Parisian patisserie discipline with rich, aromatic Indian botanicals—from Kashmiri saffron to Damascus rose and single-origin Belgian couverture.
              </p>

              <div className="grid grid-cols-3 gap-4 py-5 border-y border-[#D4AF37]/40 mb-8 text-center">
                <div>
                  <span className="block font-[family-name:var(--font-serif)] text-3xl font-bold text-[#560D0E]">
                    40+
                  </span>
                  <span className="text-[11px] uppercase tracking-wider text-[#3B2F2A]/80">
                    Years Heritage
                  </span>
                </div>
                <div>
                  <span className="block font-[family-name:var(--font-serif)] text-3xl font-bold text-[#560D0E]">
                    24K
                  </span>
                  <span className="text-[11px] uppercase tracking-wider text-[#3B2F2A]/80">
                    Edible Gold Leaf
                  </span>
                </div>
                <div>
                  <span className="block font-[family-name:var(--font-serif)] text-3xl font-bold text-[#560D0E]">
                    100%
                  </span>
                  <span className="text-[11px] uppercase tracking-wider text-[#3B2F2A]/80">
                    Made to Order
                  </span>
                </div>
              </div>

              <Link
                href="#bespoke"
                className="inline-block bg-[#560D0E] text-[#FAF4E8] hover:bg-[#4B0F14] border border-[#D4AF37] px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[2px] transition shadow-md"
              >
                Schedule Private Consultation
              </Link>
            </Reveal>
          </div>
        </section>

        {/* 7. TESTIMONIALS */}
        <section className="max-w-6xl mx-auto py-24 px-5">
          <Reveal>
            <div className="text-center mb-14">
              <span className="text-[#B38B22] text-xs font-semibold tracking-[3px] uppercase">
                PATRON NOTES
              </span>
              <h2 className="font-[family-name:var(--font-serif)] text-4xl font-semibold text-[#560D0E] mt-2">
                Cherished Across Celebrations
              </h2>
              <div className="w-16 h-0.5 bg-[#D4AF37] mx-auto mt-4"></div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote:
                  "The Ivory Pearl three-tier cake was the centerpiece of our reception. Every guest asked where it was crafted—pure artistry.",
                author: "Ananya & Vikram Singhania",
                occasion: "Wedding Reception",
              },
              {
                quote:
                  "Their Rosewater Pistachio Crown is unmatched. Delicate, not overly sweet, and delivered in museum-grade packaging.",
                author: "Meera Kapoor",
                occasion: "Milestone Anniversary",
              },
              {
                quote:
                  "We ordered the 100% eggless Imperial Velvet—nobody could believe it was eggless. Rich Belgian chocolate perfection.",
                author: "Rohan Malhotra",
                occasion: "Private Gala",
              },
            ].map((review, idx) => (
              <Reveal key={review.author} delay={idx * 100}>
                <div className="bg-white border border-[#D4AF37]/50 rounded-2xl p-8 text-center shadow-sm h-full flex flex-col justify-between">
                  <div>
                    <span className="text-[#D4AF37] text-lg tracking-widest">★★★★★</span>
                    <p className="font-[family-name:var(--font-serif)] italic text-lg text-[#3B2F2A] mt-4 mb-6 leading-relaxed">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[2px] text-[#560D0E]">
                      {review.author}
                    </p>
                    <p className="text-[11px] text-[#B38B22] uppercase tracking-wider mt-0.5">
                      {review.occasion}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 8. FAQs */}
        <section className="bg-white py-24 px-5 border-y border-[#D4AF37]/30">
          <div className="max-w-4xl mx-auto">
            <Reveal>
              <div className="text-center mb-16">
                <span className="text-[#B38B22] text-xs font-semibold tracking-[3px] uppercase">
                  HELPDESK & GUIDANCE
                </span>
                <h2 className="font-[family-name:var(--font-serif)] text-4xl md:text-5xl font-semibold text-[#560D0E] mt-2">
                  Frequently Asked Questions
                </h2>
                <div className="w-16 h-0.5 bg-[#D4AF37] mx-auto mt-4"></div>
              </div>
            </Reveal>

            <div className="space-y-4">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <Reveal key={faq.q} delay={idx * 40}>
                    <div className="border border-[#D4AF37]/50 rounded-2xl overflow-hidden bg-[#FAF4E8]/50">
                      <button
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full text-left px-6 py-4 flex items-center justify-between font-[family-name:var(--font-serif)] text-lg font-semibold text-[#560D0E] focus:outline-none"
                      >
                        <span>{faq.q}</span>
                        <span className="text-[#D4AF37] text-xl font-bold ml-4">
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-5 text-sm text-[#3B2F2A]/90 leading-relaxed border-t border-[#D4AF37]/20 pt-3">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 9. BESPOKE CONSULTATION FORM */}
        <section id="bespoke" className="py-24 px-5">
          <Reveal>
            <div className="max-w-4xl mx-auto bg-[#560D0E] text-[#FAF4E8] p-8 md:p-14 rounded-3xl border-2 border-[#D4AF37] shadow-2xl">
              <div className="text-center mb-8">
                <span className="text-[#D4AF37] text-xs font-semibold tracking-[3.5px] uppercase">
                  PRIVATE ATELIER EXPERIENCE
                </span>
                <h2 className="font-[family-name:var(--font-serif)] text-3xl md:text-5xl text-[#FAF4E8] mt-2 mb-3">
                  Commission a Bespoke Tier or Tasting
                </h2>
                <p className="text-sm text-[#FAF4E8]/85 max-w-xl mx-auto">
                  Planning a wedding, engagement, or luxury soirée? Reserve a private tasting box or speak directly with our head pastry designer.
                </p>
              </div>

              {tastingSubmitted ? (
                <div className="bg-[#4B0F14] border border-[#D4AF37] rounded-2xl p-8 text-center">
                  <span className="text-3xl text-[#D4AF37]">✦</span>
                  <h3 className="font-[family-name:var(--font-serif)] text-2xl text-[#D4AF37] mt-2">
                    Consultation Request Logged
                  </h3>
                  <p className="text-sm text-[#FAF4E8]/90 mt-2">
                    Thank you, {formData.name}. Our Head Concierge will reach out via WhatsApp/Phone to finalize your tasting flight. (Integration pending backend configuration).
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[1.5px] text-[#D4AF37] mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Vikram Singhania"
                      className="w-full px-4 py-3.5 rounded-xl bg-[#4B0F14] border border-[#D4AF37]/50 text-sm text-[#FAF4E8] placeholder-[#FAF4E8]/40 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[1.5px] text-[#D4AF37] mb-2">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98110 XXXXX"
                      className="w-full px-4 py-3.5 rounded-xl bg-[#4B0F14] border border-[#D4AF37]/50 text-sm text-[#FAF4E8] placeholder-[#FAF4E8]/40 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[1.5px] text-[#D4AF37] mb-2">
                      Occasion / Commission Type *
                    </label>
                    <select
                      value={formData.occasionType}
                      onChange={(e) => setFormData({ ...formData, occasionType: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#4B0F14] border border-[#D4AF37]/50 text-sm text-[#FAF4E8] focus:outline-none focus:border-[#D4AF37]"
                    >
                      <option value="Multi-Tier Wedding Cake">Multi-Tier Wedding Cake</option>
                      <option value="Private Tasting Box">Private Tasting Box (6 Flavors)</option>
                      <option value="Milestone Birthday">Milestone Birthday Celebration</option>
                      <option value="Anniversary Gala">Anniversary Gala</option>
                      <option value="Custom Bespoke Creation">Custom Bespoke Creation</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[1.5px] text-[#D4AF37] mb-2">
                      Celebration Date *
                    </label>
                    <input
                      type="date"
                      required
                      min={todayDate}
                      value={formData.eventDate}
                      onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#4B0F14] border border-[#D4AF37]/50 text-sm text-[#FAF4E8] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold uppercase tracking-[1.5px] text-[#D4AF37] mb-2">
                      Additional Vision & Notes (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder="Share color palette, guest count, or dietary preferences..."
                      className="w-full px-4 py-3.5 rounded-xl bg-[#4B0F14] border border-[#D4AF37]/50 text-sm text-[#FAF4E8] placeholder-[#FAF4E8]/40 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div className="md:col-span-2 mt-2 text-center">
                    <button
                      type="submit"
                      className="bg-[#FAF4E8] text-[#560D0E] hover:bg-[#D4AF37] border border-[#D4AF37] px-10 py-3.5 rounded-full text-xs font-bold uppercase tracking-[2px] transition shadow-lg cursor-pointer"
                    >
                      Request Private Tasting
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </section>

        {/* 10. CONTACT / VISIT SECTION */}
        <section className="bg-white py-20 px-5 border-t border-[#D4AF37]/40">
          <div className="max-w-6xl mx-auto text-center">
            <Reveal>
              <span className="text-[#B38B22] text-xs font-semibold tracking-[3px] uppercase">
                BOUTIQUE CONCIERGE
              </span>
              <h2 className="font-[family-name:var(--font-serif)] text-3xl md:text-4xl font-semibold text-[#560D0E] mt-2 mb-6">
                Visit Our Flagship Atelier
              </h2>
              <div className="w-16 h-0.5 bg-[#D4AF37] mx-auto mb-10"></div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-sm text-[#3B2F2A]/90">
              <div className="p-6 bg-[#FAF4E8]/60 rounded-2xl border border-[#D4AF37]/40">
                <span className="block text-xs font-bold uppercase tracking-widest text-[#560D0E] mb-2">Address</span>
                <p>Suite 14, Royal Heritage Arcade,<br />New Delhi, India [Placeholder]</p>
              </div>
              <div className="p-6 bg-[#FAF4E8]/60 rounded-2xl border border-[#D4AF37]/40">
                <span className="block text-xs font-bold uppercase tracking-widest text-[#560D0E] mb-2">Direct Phone</span>
                <p>+91 98110 00000 [Placeholder]<br />Mon – Sun: 10 AM – 10 PM</p>
              </div>
              <div className="p-6 bg-[#FAF4E8]/60 rounded-2xl border border-[#D4AF37]/40">
                <span className="block text-xs font-bold uppercase tracking-widest text-[#560D0E] mb-2">WhatsApp Concierge</span>
                <p>+91 98111 00000 [Placeholder]<br />Instant Design Consults</p>
              </div>
              <div className="p-6 bg-[#FAF4E8]/60 rounded-2xl border border-[#D4AF37]/40">
                <span className="block text-xs font-bold uppercase tracking-widest text-[#560D0E] mb-2">Social Atelier</span>
                <p>@TheHeavenPalace [Placeholder]<br />Instagram & Pinterest</p>
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
