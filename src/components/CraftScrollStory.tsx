"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import { CRAFT_STORY_CHAPTERS } from "@/data/collection";

gsap.registerPlugin(ScrollTrigger);

export function CraftScrollStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.35,
        onUpdate: (self) => {
          const p = self.progress;
          setProgress(p);
          const idx = Math.min(
            CRAFT_STORY_CHAPTERS.length - 1,
            Math.floor(p * CRAFT_STORY_CHAPTERS.length)
          );
          setActiveIndex(idx);
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const current = CRAFT_STORY_CHAPTERS[activeIndex];
  const localScale = 1 + ((progress * 4) % 1) * 0.08;

  const scrollToChapter = (index: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const scrollable = el.offsetHeight - window.innerHeight;
    const target =
      docTop +
      (scrollable * (index + 0.15)) / CRAFT_STORY_CHAPTERS.length;
    window.scrollTo({ top: target, behavior: "smooth" });
  };

  return (
    <section
      id="craft-story"
      ref={containerRef}
      className="relative h-[320vh] bg-[#09090b]"
    >
      <div className="sticky top-0 flex h-screen w-full items-center overflow-hidden border-y border-white/10 bg-[#0b0b0e] pt-16">
        {/* Subtle dark charcoal radial lighting */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(212,175,55,0.10),transparent_55%)]" />

        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
          {/* Left Narrative + Interactive Chapter Rail */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-10 bg-[#d4af37]" />
              <span className="text-[11px] uppercase tracking-[0.34em] text-[#d4af37]">
                Scroll Craft Story
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-4"
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/30 bg-[#15151a] px-3.5 py-1 text-[10px] uppercase tracking-[0.26em] text-[#e6cfa0]">
                  <span>Chapter {current.step}</span>
                  <span className="text-[#d4af37]">•</span>
                  <span>{current.accent}</span>
                </div>

                <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.06] text-[#f5f0e6]">
                  {current.title}
                </h2>

                <p className="max-w-xl text-sm sm:text-base leading-relaxed text-[#a8a196]">
                  {current.description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Progress bar + clickable chapter pills */}
            <div className="pt-2 space-y-4">
              <div className="h-[2px] w-full max-w-md rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#8f7438] via-[#d4af37] to-[#f3e3b8] transition-all duration-150"
                  style={{ width: `${Math.max(8, progress * 100)}%` }}
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 max-w-xl">
                {CRAFT_STORY_CHAPTERS.map((chap, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={chap.id}
                      type="button"
                      onClick={() => scrollToChapter(idx)}
                      className={`rounded-xl border px-3 py-2.5 text-left transition-all ${
                        isActive
                          ? "border-[#d4af37] bg-[#181612] text-[#f5f0e6]"
                          : "border-white/10 bg-[#111115] text-[#8f887d] hover:border-white/25"
                      }`}
                    >
                      <span className="block text-[9px] uppercase tracking-[0.25em] text-[#d4af37]">
                        {chap.step}
                      </span>
                      <span className="block text-[11px] font-medium truncate mt-0.5">
                        {chap.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Scroll-Scrubbed Visual Stage */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[440px]">
              <div className="relative overflow-hidden rounded-[1.75rem] border border-[#d4af37]/30 bg-[#141418] p-2.5 shadow-[0_25px_75px_rgba(0,0,0,0.8)]">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[1.25rem] bg-[#18181d]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.image}
                      initial={{ opacity: 0, scale: 1.08 }}
                      animate={{ opacity: 1, scale: localScale }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full w-full"
                    >
                      <img
                        src={current.image}
                        alt={current.title}
                        className="h-full w-full object-cover object-center"
                      />
                    </motion.div>
                  </AnimatePresence>

                  <div className="pointer-events-none absolute inset-0 studio-frame-vignette" />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#09090b] via-[#09090b]/55 to-transparent" />

                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.26em] text-[#d4af37]">
                        {current.step} / 04
                      </p>
                      <p className="text-xs sm:text-sm font-medium text-[#f5f0e6] mt-0.5">
                        {current.caption}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
