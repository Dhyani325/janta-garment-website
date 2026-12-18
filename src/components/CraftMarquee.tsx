"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Crown, Scissors, Sparkles } from "lucide-react";

const MARQUEE_ITEMS = [
  "Zardozi Peacock Threadwork",
  "Shisha Mirror Velvet",
  "Botanical Jacquard Bandhgala",
  "Kalamkari Paisley Koti",
  "Tonal Chikankari Silk",
  "Chanderi Zari Shimmer",
  "Bespoke Wedding Tailoring",
];

const OCCASIONS = [
  {
    icon: Crown,
    title: "Wedding & Baraat",
    subtitle: "Statement Kurtas & Bandhgalas",
    description:
      "Heirloom ivory zardozi, royal plum Indo-Westerns, and floral silk jacquards designed to stand out in ceremonial photography.",
    featuredSets: "Sets 01, 02 & 06",
  },
  {
    icon: Sparkles,
    title: "Sangeet & Cocktail",
    subtitle: "Mirror-Work & Midnight Shimmer",
    description:
      "Deep peacock teal shisha kurtas and midnight charcoal tonal embroidery crafted to catch evening light on the dance floor.",
    featuredSets: "Sets 04, 07 & 08",
  },
  {
    icon: Scissors,
    title: "Festive & Pooja",
    subtitle: "Layered Koti Suits & Silk Prints",
    description:
      "Breathable raw silk kurtas paired with handcrafted Kalamkari and geometric Koti waistcoats for effortless all-day poise.",
    featuredSets: "Sets 03, 05 & 09",
  },
];

export function CraftMarquee() {
  return (
    <>
      {/* Infinite Craftsmanship Marquee */}
      <div className="border-y border-[#d4af37]/20 bg-[#0f0f13] py-5 overflow-hidden">
        <div className="animate-marquee flex items-center gap-10">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={idx} className="flex items-center gap-10 shrink-0">
              <span className="font-serif-display text-xl sm:text-2xl tracking-[0.08em] text-[#e6cfa0]">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rotate-45 bg-[#d4af37]" />
            </div>
          ))}
        </div>
      </div>

      {/* Occasion Curation Grid */}
      <section id="occasions" className="py-24 px-5 sm:px-8 bg-[#09090b]">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-[11px] uppercase tracking-[0.34em] text-[#d4af37] mb-3">
                Curated For Every Celebration
              </p>
              <h2 className="font-serif-display text-4xl sm:text-5xl font-medium text-[#f5f0e6]">
                Dressed by Occasion
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#9e978b] leading-relaxed">
              Every silhouette at Janta Garments balances breathable inner comfort
              with rich surface artistry tailored for Indian festivities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {OCCASIONS.map((occ, idx) => {
              const Icon = occ.icon;
              return (
                <motion.div
                  key={occ.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: idx * 0.1 }}
                  className="group relative rounded-2xl border border-white/10 bg-[#121216] p-7 transition-all duration-300 hover:border-[#d4af37]/45 hover:-translate-y-1"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-[#d4af37]/30 bg-[#191815] text-[#d4af37] transition-colors group-hover:bg-[#d4af37] group-hover:text-[#09090b]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[#d4af37]">
                    {occ.subtitle}
                  </p>
                  <h3 className="font-serif-display text-3xl font-medium text-[#f5f0e6] mt-1 mb-3">
                    {occ.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#9e978b] mb-6">
                    {occ.description}
                  </p>
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-[#e6cfa0]">
                    <span>{occ.featuredSets}</span>
                    <Link
                      href="/collection"
                      className="uppercase tracking-[0.2em] text-[10px] text-[#d4af37] hover:underline"
                    >
                      View Looks →
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
