"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Eye,
  ZoomIn,
  X,
  Check,
  Sparkles,
  MessageCircle,
  Layers,
} from "lucide-react";
import {
  GARMENT_COLLECTION,
  type GarmentCategory,
  type GarmentSet,
} from "@/data/collection";
import { SITE_CONFIG } from "@/data/siteConfig";

const FILTERS: Array<"All" | GarmentCategory> = [
  "All",
  "Kurta",
  "Koti Suit",
  "Indo-Western",
];

const SIZES = ["38 / S", "40 / M", "42 / L", "44 / XL", "46 / XXL", "Bespoke"];

export function LookbookGrid() {
  const [selectedFilter, setSelectedFilter] = useState<
    "All" | GarmentCategory
  >("All");
  const [detailModeMap, setDetailModeMap] = useState<Record<string, boolean>>(
    {}
  );
  const [activeModalItem, setActiveModalItem] = useState<GarmentSet | null>(
    null
  );
  const [modalImageMode, setModalImageMode] = useState<"full" | "detail">(
    "full"
  );
  const [selectedSize, setSelectedSize] = useState<string>("40 / M");
  const [zoomed, setZoomed] = useState(false);

  const filteredItems =
    selectedFilter === "All"
      ? GARMENT_COLLECTION
      : GARMENT_COLLECTION.filter((item) => item.category === selectedFilter);

  const toggleCardDetail = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setDetailModeMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const openQuickView = (item: GarmentSet) => {
    setActiveModalItem(item);
    setModalImageMode("full");
    setZoomed(false);
  };

  const whatsappUrl = activeModalItem
    ? `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
        `Hello ${SITE_CONFIG.brandName}! I'm interested in Set ${activeModalItem.setNumber}: ${activeModalItem.name} (${activeModalItem.category}, Size: ${selectedSize}). Please share pricing & availability.`
      )}`
    : "#";

  return (
    <section
      id="collection"
      className="relative py-24 px-5 sm:px-8 bg-[#0b0b0e] atelier-grain"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header & Category Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[1px] w-10 bg-[#d4af37]" />
              <span className="text-[11px] uppercase tracking-[0.34em] text-[#d4af37]">
                The Complete 9-Set Lookbook
              </span>
            </div>
            <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[#f5f0e6]">
              Signature Menswear Archive
            </h2>
            <p className="mt-3 max-w-xl text-sm text-[#9e978b]">
              Toggle <span className="text-[#e6cfa0]">Macro Weave</span> on
              embroidered pieces to inspect fabric and zardozi detail up close,
              or select any look for full specifications.
            </p>
          </div>

          {/* Animated filter tabs */}
          <div className="flex flex-wrap items-center gap-2 rounded-full border border-white/10 bg-[#131318] p-1.5 w-fit">
            {FILTERS.map((filter) => {
              const isActive = selectedFilter === filter;
              const count =
                filter === "All"
                  ? GARMENT_COLLECTION.length
                  : GARMENT_COLLECTION.filter((g) => g.category === filter)
                      .length;

              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setSelectedFilter(filter)}
                  className={`relative rounded-full px-4 py-2 text-xs uppercase tracking-[0.18em] transition-colors ${
                    isActive
                      ? "text-[#09090b] font-semibold"
                      : "text-[#b6afa4] hover:text-[#f5f0e6]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeFilterPill"
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#e6cfa0] to-[#d4af37]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {filter}
                    <span
                      className={`text-[10px] ${
                        isActive ? "text-[#09090b]/75" : "text-[#d4af37]"
                      }`}
                    >
                      ({count})
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Lookbook Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          <AnimatePresence>
            {filteredItems.map((item, idx) => {
              const isDetail = Boolean(detailModeMap[item.id] && item.detailImage);
              const imgSrc =
                isDetail && item.detailImage ? item.detailImage : item.fullImage;

              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, delay: idx * 0.04 }}
                  onClick={() => openQuickView(item)}
                  className="group cursor-pointer rounded-2xl border border-white/10 bg-[#121217] p-3 transition-all duration-300 hover:border-[#d4af37]/50 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#191920]">
                    <img
                      src={imgSrc}
                      alt={item.name}
                      loading="lazy"
                      className={`h-full w-full object-cover transition-transform duration-700 ${
                        isDetail
                          ? "object-center scale-105 group-hover:scale-110"
                          : "object-top group-hover:scale-105"
                      }`}
                    />
                    <div className="pointer-events-none absolute inset-0 studio-frame-vignette" />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#09090b]/90 via-[#09090b]/35 to-transparent" />

                    {/* Top badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#09090b]/80 backdrop-blur-md border border-[#d4af37]/35 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[#e6cfa0]">
                        Set {item.setNumber} • {item.category}
                      </span>

                      {item.detailImage && (
                        <button
                          type="button"
                          onClick={(e) => toggleCardDetail(item.id, e)}
                          className={`inline-flex items-center gap-1 rounded-full backdrop-blur-md border px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] transition-colors ${
                            isDetail
                              ? "bg-[#d4af37] border-[#d4af37] text-[#09090b] font-semibold"
                              : "bg-[#09090b]/80 border-white/20 text-[#f5f0e6] hover:border-[#d4af37]"
                          }`}
                        >
                          <ZoomIn className="h-3 w-3" />
                          {isDetail ? "Full Look" : "Macro Weave"}
                        </button>
                      )}
                    </div>

                    {/* Bottom quick view prompt */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                      <span className="text-[10px] uppercase tracking-[0.22em] text-[#e6cfa0]">
                        {item.fabric}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#09090b]/80 border border-white/15 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#f5f0e6] opacity-90 group-hover:border-[#d4af37] group-hover:text-[#d4af37] transition-colors">
                        <Eye className="h-3 w-3" />
                        Inspect
                      </span>
                    </div>
                  </div>

                  {/* Card Footer Copy */}
                  <div className="px-2 pt-4 pb-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-serif-display text-2xl font-medium text-[#f5f0e6] group-hover:text-[#e6cfa0] transition-colors">
                          {item.name}
                        </h3>
                        <p className="text-xs text-[#9e978b] mt-0.5">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-[#b6afa4]">
                      <span>{item.colorway}</span>
                      <span className="text-[#d4af37] font-medium">
                        {item.detailImage ? "2 Photos" : "Studio Look"}
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Couture Quick-View Modal */}
      <AnimatePresence>
        {activeModalItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModalItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-[#d4af37]/30 bg-[#111115] shadow-[0_30px_90px_rgba(0,0,0,0.9)] grid grid-cols-1 md:grid-cols-12"
            >
              <button
                type="button"
                aria-label="Close quick view"
                onClick={() => setActiveModalItem(null)}
                className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#09090b]/85 text-[#f5f0e6] hover:border-[#d4af37] hover:text-[#d4af37]"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Image stage */}
              <div className="md:col-span-6 relative bg-[#17171d] flex flex-col">
                <div
                  onClick={() => setZoomed((z) => !z)}
                  className="relative aspect-[3/4] w-full overflow-hidden cursor-zoom-in"
                >
                  <img
                    src={
                      modalImageMode === "detail" &&
                      activeModalItem.detailImage
                        ? activeModalItem.detailImage
                        : activeModalItem.fullImage
                    }
                    alt={activeModalItem.name}
                    className={`h-full w-full object-cover transition-transform duration-500 ${
                      zoomed ? "scale-150 cursor-zoom-out" : "scale-100"
                    }`}
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-[#09090b]/80 border border-white/15 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#e6cfa0]">
                    {zoomed ? "Click to reset zoom" : "Click photo to zoom"}
                  </span>
                </div>

                {activeModalItem.detailImage && (
                  <div className="grid grid-cols-2 gap-2 p-3 bg-[#0e0e12] border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => {
                        setModalImageMode("full");
                        setZoomed(false);
                      }}
                      className={`rounded-lg py-2 text-[11px] uppercase tracking-[0.18em] border transition-colors ${
                        modalImageMode === "full"
                          ? "border-[#d4af37] bg-[#1d1a14] text-[#e6cfa0]"
                          : "border-white/10 text-[#9e978b] hover:text-[#f5f0e6]"
                      }`}
                    >
                      Full Silhouette
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setModalImageMode("detail");
                        setZoomed(false);
                      }}
                      className={`rounded-lg py-2 text-[11px] uppercase tracking-[0.18em] border transition-colors ${
                        modalImageMode === "detail"
                          ? "border-[#d4af37] bg-[#1d1a14] text-[#e6cfa0]"
                          : "border-white/10 text-[#9e978b] hover:text-[#f5f0e6]"
                      }`}
                    >
                      Macro Embroidery
                    </button>
                  </div>
                )}
              </div>

              {/* Specifications & Action */}
              <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-[#d4af37]">
                    <Layers className="h-3.5 w-3.5" />
                    <span>
                      Set {activeModalItem.setNumber} •{" "}
                      {activeModalItem.category}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif-display text-3xl sm:text-4xl font-medium text-[#f5f0e6]">
                      {activeModalItem.name}
                    </h3>
                    <p className="text-xs text-[#d4af37] mt-1">
                      {activeModalItem.occasion}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-[#a8a196]">
                    {activeModalItem.description}
                  </p>

                  <div className="grid grid-cols-2 gap-3 rounded-xl border border-white/10 bg-[#16161c] p-3.5 text-xs">
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.2em] text-[#8f887d]">
                        Fabric
                      </span>
                      <span className="text-[#f5f0e6] font-medium">
                        {activeModalItem.fabric}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.2em] text-[#8f887d]">
                        Craftsmanship
                      </span>
                      <span className="text-[#f5f0e6] font-medium">
                        {activeModalItem.craft}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-1.5">
                    {activeModalItem.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-2 text-xs text-[#cfc8bc]"
                      >
                        <Check className="h-3.5 w-3.5 text-[#d4af37] shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.24em] text-[#9e978b] mb-2">
                      Select Chest Size / Tailoring
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {SIZES.map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={`rounded-lg border px-3 py-1.5 text-xs transition-colors ${
                            selectedSize === size
                              ? "border-[#d4af37] bg-[#d4af37] text-[#09090b] font-semibold"
                              : "border-white/15 bg-[#16161b] text-[#cfc8bc] hover:border-white/30"
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#d4af37] to-[#b58c2f] px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#09090b] hover:opacity-95"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Enquire on WhatsApp
                  </a>
                  <Link
                    href="/contact"
                    onClick={() => setActiveModalItem(null)}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#d4af37]/40 px-5 py-3 text-xs uppercase tracking-[0.18em] text-[#e6cfa0] hover:bg-[#1a1813]"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Book Trial
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
