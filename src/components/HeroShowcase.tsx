"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDownRight, ChevronRight, Sparkles } from "lucide-react";
import { GARMENT_COLLECTION } from "@/data/collection";

const HERO_FEATURED_IDS = [
  "wine-plum-indowestern",
  "ivory-floral-kurta",
  "paisley-heritage-koti-suit",
  "midnight-tonal-kurta",
];

export function HeroShowcase() {
  const featured = GARMENT_COLLECTION.filter((item) =>
    HERO_FEATURED_IDS.includes(item.id)
  );
  const [activeIdx, setActiveIdx] = useState(0);
  const [showMacro, setShowMacro] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % featured.length);
      setShowMacro(false);
    }, 4800);
    return () => clearInterval(interval);
  }, [featured.length]);

  const current = featured[activeIdx];
  const displaySrc =
    showMacro && current.detailImage ? current.detailImage : current.fullImage;

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24 atelier-grain">
      {/* Ambient dark luxury charcoal radial glow */}
      <div className="pointer-events-none absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-[#d4af37]/10 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[440px] w-[440px] rounded-full bg-[#4c2b36]/20 blur-[140px]" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left editorial typography */}
        <div className="lg:col-span-6 space-y-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#d4af37]/30 bg-[#141419]/90 px-4 py-1.5"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#d4af37]" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#e6cfa0]">
              Royal Festive &amp; Wedding Edition
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.35 }}
            className="font-serif-display text-5xl sm:text-6xl xl:text-7xl font-medium leading-[1.03] tracking-tight text-[#f5f0e6]"
          >
            Tailored Heritage for the{" "}
            <span className="italic text-gold-gradient">Modern Maharaja.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="max-w-xl text-sm sm:text-base leading-relaxed text-[#a8a196]"
          >
            Explore <strong className="text-[#f5f0e6] font-medium">Janta Garments</strong>—an
            curated collection of hand-embroidered{" "}
            <span className="text-[#e6cfa0]">Kurtas</span>, artisanal{" "}
            <span className="text-[#e6cfa0]">Koti Suits</span>, and sculpted{" "}
            <span className="text-[#e6cfa0]">Indo-Western</span> ensembles crafted
            with zardozi, shisha mirror-work, and silk jacquards.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="flex flex-wrap items-center gap-4 pt-1"
          >
            <Link
              href="/collection"
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#d4af37] to-[#b58c2f] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#09090b] shadow-[0_10px_35px_rgba(212,175,55,0.25)] transition-all hover:scale-[1.02] hover:shadow-[0_14px_42px_rgba(212,175,55,0.38)]"
            >
              Explore 9 Sets
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="#craft-story"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#131317] px-6 py-3.5 text-xs uppercase tracking-[0.2em] text-[#e6cfa0] transition-colors hover:border-[#d4af37]/60 hover:bg-[#1a1a20]"
            >
              Scroll Craft Story
              <ArrowDownRight className="h-4 w-4 text-[#d4af37]" />
            </a>
          </motion.div>

          {/* Interactive look switcher strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.8 }}
            className="pt-4 border-t border-white/10"
          >
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#8f887d] mb-3">
              Now Previewing — Set {current.setNumber}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {featured.map((item, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveIdx(idx);
                      setShowMacro(false);
                    }}
                    className={`text-left rounded-xl border px-3 py-2.5 transition-all ${
                      active
                        ? "border-[#d4af37]/70 bg-[#1a1814] text-[#f5f0e6]"
                        : "border-white/10 bg-[#111115]/70 text-[#9e978b] hover:border-white/25"
                    }`}
                  >
                    <span className="block text-[9px] uppercase tracking-[0.25em] text-[#d4af37]">
                      {item.category}
                    </span>
                    <span className="block truncate text-xs font-medium mt-0.5">
                      {item.name.split(" ").slice(0, 2).join(" ")}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Right floating animated lookbook stage */}
        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="relative w-full max-w-[460px]"
          >
            {/* Decorative floating backplate */}
            <div className="absolute -inset-3 rounded-[2rem] border border-[#d4af37]/20 bg-gradient-to-br from-[#d4af37]/10 via-transparent to-transparent -rotate-2 pointer-events-none" />

            <div className="relative overflow-hidden rounded-[1.75rem] border border-[#d4af37]/30 bg-[#141418] p-2.5 shadow-[0_28px_80px_rgba(0,0,0,0.75)]">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[1.25rem] bg-[#1b1b20]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={displaySrc}
                    src={displaySrc}
                    alt={current.name}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-cover object-top"
                  />
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-0 studio-frame-vignette" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#09090b] via-[#09090b]/60 to-transparent" />

                {/* Floating badge & macro switcher */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#09090b]/80 backdrop-blur-md border border-[#d4af37]/35 px-3.5 py-1 text-[10px] uppercase tracking-[0.25em] text-[#e6cfa0]">
                    {current.category}
                  </span>
                  {current.detailImage && (
                    <button
                      type="button"
                      onClick={() => setShowMacro((v) => !v)}
                      className="rounded-full bg-[#09090b]/85 backdrop-blur-md border border-white/20 px-3.5 py-1 text-[10px] uppercase tracking-[0.2em] text-[#f5f0e6] transition-colors hover:border-[#d4af37] hover:text-[#d4af37]"
                    >
                      {showMacro ? "View Silhouette" : "Inspect Embroidery"}
                    </button>
                  )}
                </div>

                {/* Bottom info overlay */}
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#d4af37]">
                    {current.fabric} • {current.colorway}
                  </p>
                  <h2 className="font-serif-display text-2xl sm:text-3xl font-medium text-[#f5f0e6] mt-1">
                    {current.name}
                  </h2>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
