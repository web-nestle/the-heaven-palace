import Link from "next/link";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#4B0F14] text-[#FAF4E8] border-t-2 border-[#D4AF37]"
    >
      <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <span className="text-[#D4AF37] text-[10px] font-semibold tracking-[4px] uppercase">
            EST. 1985 • HAUTE PATISSERIE
          </span>
          <h3 className="font-[family-name:var(--font-serif)] text-3xl text-[#FAF4E8] font-bold tracking-[2.5px] mt-1 mb-4">
            THE HEAVEN PALACE
          </h3>
          <p className="text-sm text-[#FAF4E8]/80 max-w-md leading-relaxed mb-6">
            Crafting heirloom celebration cakes, French entremets, and bespoke wedding tiers with single-origin couverture chocolate and 24-karat edible gold.
          </p>
          <div className="flex items-center gap-3 text-xs text-[#D4AF37] tracking-widest uppercase">
            <span>• 100% Eggless Options Available</span>
            <span>• Hand-Delivered</span>
          </div>
        </div>

        <div>
          <h4 className="font-[family-name:var(--font-serif)] text-lg text-[#D4AF37] tracking-[2px] uppercase mb-4">
            Atelier
          </h4>
          <ul className="space-y-2.5 text-sm text-[#FAF4E8]/85">
            <li>
              <Link href="/#cakes" className="hover:text-[#D4AF37] transition">
                Royal Collection
              </Link>
            </li>
            <li>
              <Link href="/#heritage" className="hover:text-[#D4AF37] transition">
                Our Craft & Heritage
              </Link>
            </li>
            <li>
              <Link href="/#bespoke" className="hover:text-[#D4AF37] transition">
                Book a Private Tasting
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-[family-name:var(--font-serif)] text-lg text-[#D4AF37] tracking-[2px] uppercase mb-4">
            Flagship Boutique
          </h4>
          <p className="text-sm text-[#FAF4E8]/85 leading-relaxed mb-3">
            Suite 14, Royal Heritage Arcade,
            <br />
            New Delhi, India
          </p>
          <p className="text-xs text-[#D4AF37] uppercase tracking-wider mb-1">
            Opening Hours
          </p>
          <p className="text-sm text-[#FAF4E8]/85">Daily: 10:00 AM – 10:00 PM</p>
        </div>
      </div>

      {/* Web Nestle Agency Promotion Bar */}
      <div className="border-t border-[#D4AF37]/25 py-5 px-6 text-center text-xs text-[#FAF4E8]/70 tracking-wider flex flex-col md:flex-row items-center justify-center gap-2">
        <span>© 2026 The Heaven Palace. Demo website by <strong className="text-[#D4AF37]">web_nestle_studio</strong>.</span>
        <a
          href="https://web-nestle-xv9n.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#FAF4E8] underline hover:text-[#D4AF37] transition font-semibold"
        >
          Want a website for your business too? Order it here →
        </a>
      </div>
    </footer>
  );
}