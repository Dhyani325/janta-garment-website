"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Calendar, Clock, Quote, ChevronDown } from "lucide-react";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import { BRAND_STORY, BLOG_POSTS } from "@/data/blog";

export default function BlogPage() {
  const [expandedSlug, setExpandedSlug] = useState<string | null>(
    BLOG_POSTS[0]?.slug ?? null
  );

  return (
    <SmoothScrollProvider>
      <Navbar />
      <main className="min-h-screen bg-[#09090b] text-[#f5f0e6] pt-32 pb-24 px-5 sm:px-8 atelier-grain">
        <div className="mx-auto max-w-6xl space-y-20">
          {/* Page Header & Brand Story Hero */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-10 bg-[#d4af37]" />
                <span className="text-[11px] uppercase tracking-[0.34em] text-[#d4af37]">
                  {BRAND_STORY.eyebrow}
                </span>
              </div>

              <h1 className="font-serif-display text-4xl sm:text-6xl font-medium leading-[1.06] text-[#f5f0e6]">
                {BRAND_STORY.headline}
              </h1>

              <p className="text-base sm:text-lg text-[#e6cfa0] leading-relaxed">
                {BRAND_STORY.lead}
              </p>

              <div className="space-y-4 text-sm sm:text-base text-[#a8a196] leading-relaxed">
                {BRAND_STORY.storyParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="lg:col-span-5"
            >
              <div className="rounded-3xl border border-[#d4af37]/30 bg-[#131318] p-3 shadow-[0_24px_70px_rgba(0,0,0,0.7)]">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                  <img
                    src={BRAND_STORY.heroImage}
                    alt="Janta Garments Craft Story"
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 flex items-start gap-3">
                    <Quote className="h-5 w-5 text-[#d4af37] shrink-0 mt-1" />
                    <p className="font-serif-display italic text-xl text-[#f5f0e6]">
                      {BRAND_STORY.quote}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </section>

          {/* Editorial Blog Posts */}
          <section className="space-y-10 pt-10 border-t border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.32em] text-[#d4af37] mb-2">
                  Atelier Journal
                </p>
                <h2 className="font-serif-display text-3xl sm:text-5xl font-medium text-[#f5f0e6]">
                  Stories, Craft &amp; Styling Notes
                </h2>
              </div>
              <span className="inline-flex items-center gap-2 text-xs text-[#9e978b]">
                <BookOpen className="h-4 w-4 text-[#d4af37]" />
                {BLOG_POSTS.length} Featured Stories
              </span>
            </div>

            <div className="grid grid-cols-1 gap-7">
              {BLOG_POSTS.map((post, idx) => {
                const isOpen = expandedSlug === post.slug;
                return (
                  <motion.article
                    key={post.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    className="overflow-hidden rounded-3xl border border-white/10 bg-[#121217] transition-colors hover:border-[#d4af37]/40"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-12">
                      <div className="md:col-span-4 relative aspect-[4/3] md:aspect-auto bg-[#18181f]">
                        <img
                          src={post.coverImage}
                          alt={post.title}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="md:col-span-8 p-6 sm:p-8 flex flex-col justify-between space-y-4">
                        <div className="space-y-3">
                          <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-[#d4af37]">
                            <span>{post.category}</span>
                            <span className="text-white/25">•</span>
                            <span className="inline-flex items-center gap-1 text-[#9e978b]">
                              <Calendar className="h-3.5 w-3.5" />
                              {post.date}
                            </span>
                            <span className="text-white/25">•</span>
                            <span className="inline-flex items-center gap-1 text-[#9e978b]">
                              <Clock className="h-3.5 w-3.5" />
                              {post.readTime}
                            </span>
                          </div>

                          <h3 className="font-serif-display text-2xl sm:text-3xl font-medium text-[#f5f0e6]">
                            {post.title}
                          </h3>

                          <p className="text-sm text-[#a8a196] leading-relaxed">
                            {post.excerpt}
                          </p>

                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.35 }}
                                className="space-y-3 pt-2 text-sm text-[#cfc8bc] leading-relaxed overflow-hidden"
                              >
                                {post.paragraphs.map((p, pIdx) => (
                                  <p key={pIdx}>{p}</p>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>

                        <div className="pt-2">
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedSlug(isOpen ? null : post.slug)
                            }
                            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#e6cfa0] hover:text-[#d4af37]"
                          >
                            {isOpen ? "Collapse Story" : "Read Full Article"}
                            <ChevronDown
                              className={`h-4 w-4 transition-transform ${
                                isOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </SmoothScrollProvider>
  );
}
