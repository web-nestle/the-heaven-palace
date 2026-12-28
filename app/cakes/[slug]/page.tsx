"use client";

import { useState, Suspense } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { CAKES_CATALOG } from "../../data/cakes";

const WEIGHT_MULTIPLIERS = [
  { label: "1 kg", factor: 1, guests: "10–12 Guests" },
  { label: "2 kg", factor: 1.9, guests: "20–24 Guests" },
  { label: "3 kg (2-Tier)", factor: 2.8, guests: "30–35 Guests" },
];

function CakeDetailContent() {
  const params = useParams();
  const slug = typeof params?.slug === "string" ? params.slug : "";

  const cake = CAKES_CATALOG.find((item) => item.slug === slug) || CAKES_CATALOG[0];

  const [selectedWeight, setSelectedWeight] = useState(WEIGHT_MULTIPLIERS[0]);
  const [dietary, setDietary] = useState<"Eggless" | "Classic">("Eggless");
  const [plaqueMessage, setPlaqueMessage] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [reserved, setReserved] = useState(false);

  const finalPrice = Math.round(cake.priceINR * selectedWeight.factor);
  const relatedCakes = CAKES_CATALOG.filter((item) => item.slug !== cake.slug).slice(0, 3);

  const handleReserve = (e: React.FormEvent) => {
    e.preventDefault();
    setReserved(true);
  };

  return (
    <main className="bg-[#FAF4E8] min-h-screen text-[#3B2F2A]">
      <div className="max-w-6xl mx-auto px-5 pt-8 pb-4">
        <div className="flex items-center gap-2 text-xs uppercase tracking-[2px] text-[#560D0E]/70">
          <Link href="/" className="hover:text-[#560D0E] transition">Home</Link>
          <span>/</span>
          <Link href="/#cakes" className="hover:text-[#560D0E] transition">{cake.category}</Link>
          <span>/</span>
          <span className="text-[#560D0E] font-semibold">{cake.name}</span>
        </div>
      </div>

      <section className="max-w-6xl mx-auto px-5 py-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-6">
          <div className="relative rounded-2xl overflow-hidden border-2 border-[#D4AF37]/60 shadow-2xl bg-white">
            {cake.badge && (
              <span className="absolute top-5 left-5 z-10 bg-[#560D0E] text-[#FAF4E8] border border-[#D4AF37] px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-[2px]">
                {cake.badge}
              </span>
            )}
            <img src={cake.image} alt={cake.name} className="w-full h-[420px] md:h-[520px] object-cover" />
          </div>

          <div className="mt-6 bg-white/80 border border-[#D4AF37]/40 rounded-xl p-5">
            <span className="block text-[11px] font-semibold uppercase tracking-[2.5px] text-[#B38B22] mb-2">
              Master Chef&apos;s Tasting Notes
            </span>
            <div className="flex flex-wrap gap-2">
              {cake.tastingNotes.map((note) => (
                <span key={note} className="bg-[#F6DFE3]/70 text-[#560D0E] border border-[#D4AF37]/40 px-3.5 py-1 rounded-full text-xs font-medium">
                  ✦ {note}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 bg-white border border-[#D4AF37]/50 rounded-2xl p-7 md:p-10 shadow-lg">
          <span className="text-[#B38B22] text-xs font-semibold tracking-[3px] uppercase">{cake.category}</span>
          <h1 className="font-[family-name:var(--font-serif)] text-4xl md:text-5xl font-bold text-[#560D0E] mt-1 mb-2">
            {cake.name}
          </h1>
          <p className="text-sm text-[#560D0E]/80 italic mb-5">{cake.subtitle}</p>

          <div className="flex items-baseline gap-3 pb-6 mb-6 border-b border-[#D4AF37]/30">
            <span className="font-[family-name:var(--font-serif)] text-3xl md:text-4xl font-bold text-[#560D0E]">
              ₹{finalPrice.toLocaleString("en-IN")}
            </span>
            <span className="text-xs text-[#3B2F2A]/70 uppercase tracking-wider">
              ({selectedWeight.label} • {selectedWeight.guests})
            </span>
          </div>

          <p className="text-sm md:text-base text-[#3B2F2A]/90 leading-relaxed mb-7">
            {cake.description}
          </p>

          <form onSubmit={handleReserve} className="space-y-6">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[2px] text-[#560D0E] mb-2.5">
                Select Size & Weight
              </label>
              <div className="grid grid-cols-3 gap-3">
                {WEIGHT_MULTIPLIERS.map((w) => {
                  const active = selectedWeight.label === w.label;
                  return (
                    <button
                      type="button"
                      key={w.label}
                      onClick={() => { setSelectedWeight(w); setReserved(false); }}
                      className={`py-2.5 px-3 rounded-xl border text-xs font-semibold uppercase tracking-wider transition ${
                        active
                          ? "bg-[#560D0E] text-[#FAF4E8] border-[#D4AF37] shadow-md"
                          : "bg-[#FAF4E8] text-[#560D0E] border-[#D4AF37]/40 hover:border-[#D4AF37]"
                      }`}
                    >
                      {w.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[2px] text-[#560D0E] mb-2.5">
                Preparation Preference
              </label>
              <div className="grid grid-cols-2 gap-3">
                {(["Eggless", "Classic"] as const).map((option) => (
                  <button
                    type="button"
                    key={option}
                    onClick={() => { setDietary(option); setReserved(false); }}
                    className={`py-2.5 px-4 rounded-xl border text-xs font-semibold uppercase tracking-wider transition ${
                      dietary === option
                        ? "bg-[#560D0E] text-[#FAF4E8] border-[#D4AF37] shadow-md"
                        : "bg-[#FAF4E8] text-[#560D0E] border-[#D4AF37]/40 hover:border-[#D4AF37]"
                    }`}
                  >
                    {option === "Eggless" ? "100% Eggless" : "Classic Patisserie"}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[2px] text-[#560D0E] mb-2">
                  Gold-Lettered Plaque
                </label>
                <input
                  type="text"
                  placeholder="e.g., Happy Anniversary"
                  value={plaqueMessage}
                  onChange={(e) => setPlaqueMessage(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF4E8] border border-[#D4AF37]/50 text-sm focus:outline-none focus:border-[#560D0E]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[2px] text-[#560D0E] mb-2">
                  Celebration Date
                </label>
                <input
                  type="date"
                  required
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF4E8] border border-[#D4AF37]/50 text-sm focus:outline-none focus:border-[#560D0E]"
                />
              </div>
            </div>

            {reserved ? (
              <div className="p-4 rounded-xl bg-[#560D0E] text-[#FAF4E8] border border-[#D4AF37] text-center">
                <p className="font-[family-name:var(--font-serif)] text-xl text-[#D4AF37]">
                  Bespoke Request Received
                </p>
                <p className="text-xs text-[#FAF4E8]/90 mt-1">
                  Our pastry concierge will confirm your {selectedWeight.label} ({dietary}) {cake.name} shortly.
                </p>
              </div>
            ) : (
              <button
                type="submit"
                className="w-full bg-[#560D0E] text-[#FAF4E8] hover:bg-[#4B0F14] border border-[#D4AF37] py-4 rounded-full text-xs font-semibold uppercase tracking-[2.5px] transition shadow-lg cursor-pointer"
              >
                Reserve Creation • ₹{finalPrice.toLocaleString("en-IN")}
              </button>
            )}

            <div className="flex items-center justify-between text-[11px] text-[#3B2F2A]/70 pt-2">
              <span>⏱ {cake.leadTime}</span>
              <span>✦ Handcrafted Fresh to Order</span>
            </div>
          </form>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 py-20 border-t border-[#D4AF37]/30 mt-12">
        <div className="text-center mb-12">
          <span className="text-[#B38B22] text-xs font-semibold tracking-[3px] uppercase">CURATED FOR YOU</span>
          <h2 className="font-[family-name:var(--font-serif)] text-3xl md:text-4xl font-semibold text-[#560D0E] mt-1">
            More From The Royal Atelier
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {relatedCakes.map((item) => (
            <Link
              key={item.slug}
              href={`/cakes/${item.slug}`}
              className="group bg-white border border-[#D4AF37]/50 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 hover:-translate-y-1"
            >
              <div className="h-56 overflow-hidden">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              </div>
              <div className="p-6 text-center">
                <h3 className="font-[family-name:var(--font-serif)] text-2xl font-semibold text-[#560D0E]">
                  {item.name}
                </h3>
                <p className="text-xs text-[#B38B22] font-semibold uppercase tracking-wider mt-1">
                  From ₹{item.priceINR.toLocaleString("en-IN")}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

export default function CakeDetailPage() {
  return (
    <>
      <Navbar />
      <Suspense fallback={<div className="min-h-screen bg-[#FAF4E8] flex items-center justify-center text-[#560D0E]">Loading Atelier...</div>}>
        <CakeDetailContent />
      </Suspense>
      <Footer />
    </>
  );
}
