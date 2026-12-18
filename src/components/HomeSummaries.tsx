"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Instagram,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { GARMENT_COLLECTION } from "@/data/collection";
import { BRAND_STORY, BLOG_POSTS } from "@/data/blog";
import { SITE_CONFIG } from "@/data/siteConfig";

const PREVIEW_IDS = [
  "ivory-floral-kurta",
  "paisley-heritage-koti-suit",
  "wine-plum-indowestern",
];

export function HomeSummaries() {
  const highlights = GARMENT_COLLECTION.filter((item) =>
    PREVIEW_IDS.includes(item.id)
  );

  return (
    <div className="bg-[#09090b]">
      {/* 1. COLLECTION SUMMARY */}
      <section className="py-24 px-5 sm:px-8 border-b border-white/10 atelier-grain">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="h-[1px] w-10 bg-[#d4af37]" />
                <span className="text-[11px] uppercase tracking-[0.34em] text-[#d4af37]">
                  01 • The Collection
                </span>
              </div>
              <h2 className="font-serif-display text-4xl sm:text-5xl font-medium text-[#f5f0e6]">
                Kurta, Koti Suit &amp; Indo-Western
              </h2>
            </div>

            <Link
              href="/collection"
              className="group inline-flex items-center gap-2.5 rounded-full border border-[#d4af37]/45 bg-[#141418] px-6 py-3 text-xs uppercase tracking-[0.2em] text-[#e6cfa0] transition-all hover:bg-[#d4af37] hover:text-[#09090b] w-fit"
            >
              View All 9 Sets (15 Photos)
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {highlights.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
              >
                <Link
                  href="/collection"
                  className="group block rounded-2xl border border-white/10 bg-[#121217] p-3 transition-all duration-300 hover:border-[#d4af37]/50 hover:-translate-y-1"
                >
                  <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-[#18181f]">
                    <img
                      src={item.fullImage}
                      alt={item.name}
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 studio-frame-vignette" />
                    <span className="absolute top-3 left-3 rounded-full bg-[#09090b]/80 border border-[#d4af37]/35 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[#e6cfa0]">
                      {item.category}
                    </span>
                  </div>
                  <div className="px-2 pt-4 pb-2">
                    <h3 className="font-serif-display text-2xl text-[#f5f0e6] group-hover:text-[#e6cfa0] transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#9e978b] mt-1">
                      {item.subtitle}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. BRAND STORY & BLOG SUMMARY */}
      <section className="py-24 px-5 sm:px-8 border-b border-white/10 bg-[#0c0c10]">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-10 bg-[#d4af37]" />
              <span className="text-[11px] uppercase tracking-[0.34em] text-[#d4af37]">
                02 • Our Story &amp; Journal
              </span>
            </div>

            <h2 className="font-serif-display text-4xl sm:text-5xl font-medium text-[#f5f0e6] leading-tight">
              {BRAND_STORY.headline}
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-[#a8a196]">
              {BRAND_STORY.lead}
            </p>

            <div className="space-y-3 pt-2">
              {BLOG_POSTS.slice(0, 2).map((post) => (
                <Link
                  key={post.slug}
                  href="/blog"
                  className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#131318] p-4 transition-colors hover:border-[#d4af37]/45"
                >
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.22em] text-[#d4af37]">
                      {post.category} • {post.readTime}
                    </span>
                    <p className="text-sm font-medium text-[#f5f0e6] mt-0.5">
                      {post.title}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#d4af37] shrink-0" />
                </Link>
              ))}
            </div>

            <Link
              href="/blog"
              className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#d4af37] to-[#b58c2f] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#09090b] transition-transform hover:scale-[1.02]"
            >
              <BookOpen className="h-4 w-4" />
              Read Full Story &amp; Blog
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-3xl border border-[#d4af37]/30 bg-[#141418] p-3">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <img
                  src={BRAND_STORY.heroImage}
                  alt="Janta Garments Zardozi Craftsmanship"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090b]/85 via-transparent to-transparent" />
                <blockquote className="absolute bottom-5 left-5 right-5 font-serif-display italic text-xl sm:text-2xl text-[#f5f0e6]">
                  &ldquo;{BRAND_STORY.quote}&rdquo;
                </blockquote>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. CONTACT, MAP & INSTAGRAM SUMMARY */}
      <section className="py-24 px-5 sm:px-8 bg-[#09090b]">
        <div className="mx-auto max-w-7xl rounded-3xl border border-[#d4af37]/25 bg-gradient-to-br from-[#131318] via-[#101014] to-[#0a0a0d] p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/30 bg-[#18181f] px-3.5 py-1 text-[10px] uppercase tracking-[0.26em] text-[#e6cfa0]">
                <Sparkles className="h-3.5 w-3.5 text-[#d4af37]" />
                03 • Showroom, Map &amp; Social
              </div>
              <h2 className="font-serif-display text-4xl sm:text-5xl font-medium text-[#f5f0e6]">
                Visit Our Atelier or Connect Online
              </h2>
              <p className="text-sm text-[#9e978b] max-w-xl leading-relaxed">
                Find turn-by-turn directions to {SITE_CONFIG.brandName}, follow
                our latest reels on Instagram ({SITE_CONFIG.instagramHandle}),
                or message us directly for custom sizing and store timings.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#d4af37] to-[#b58c2f] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#09090b]"
                >
                  Open Contact &amp; Map
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#16161c] px-6 py-3.5 text-xs uppercase tracking-[0.18em] text-[#e6cfa0] hover:border-[#d4af37]"
                >
                  <Instagram className="h-4 w-4 text-[#d4af37]" />
                  {SITE_CONFIG.instagramHandle}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <div className="rounded-2xl border border-white/10 bg-[#14141a] p-4 flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#d4af37] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-[#f5f0e6]">
                    Showroom Location
                  </p>
                  <p className="text-xs text-[#9e978b] mt-1">
                    {SITE_CONFIG.addressLine1}, {SITE_CONFIG.addressLine2}
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#14141a] p-4 flex items-start gap-3">
                <Phone className="h-5 w-5 text-[#d4af37] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-[#f5f0e6]">
                    Direct Phone &amp; WhatsApp
                  </p>
                  <p className="text-xs text-[#9e978b] mt-1">
                    {SITE_CONFIG.phoneDisplay} • {SITE_CONFIG.hours}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
