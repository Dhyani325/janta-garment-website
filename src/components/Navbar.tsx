"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, X, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Collection", href: "/collection" },
  { label: "Blog & Story", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-[#09090b]/90 backdrop-blur-xl border-b border-[#d4af37]/15 py-3.5"
          : "bg-gradient-to-b from-[#09090b]/90 to-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d4af37]/40 bg-[#131318] font-serif-display text-lg font-semibold tracking-wider text-[#e6cfa0] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#d4af37]">
            JG
          </span>
          <div>
            <span className="block font-serif-display text-xl sm:text-2xl tracking-[0.14em] text-[#f5f0e6]">
              {SITE_CONFIG.brandName}
            </span>
            <span className="block text-[9px] uppercase tracking-[0.34em] text-[#d4af37]/80">
              {SITE_CONFIG.tagline}
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-xs uppercase tracking-[0.22em] transition-colors py-1 ${
                  isActive
                    ? "text-[#e6cfa0] font-medium"
                    : "text-[#cfc8bc] hover:text-[#e6cfa0]"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="navActiveUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#d4af37]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/collection"
            className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/45 bg-[#16161c] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#e6cfa0] transition-all hover:border-[#d4af37] hover:bg-[#d4af37] hover:text-[#09090b]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            9 Signature Sets
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle Menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#141418] text-[#f5f0e6]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Scroll progress gold hairline */}
      <motion.div
        style={{ scaleX }}
        className="absolute bottom-0 left-0 right-0 h-[1.5px] origin-left bg-gradient-to-r from-[#8f7438] via-[#d4af37] to-[#f3e3b8]"
      />

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden border-t border-white/10 bg-[#0d0d11]/95 backdrop-blur-xl px-6 py-6 space-y-4"
        >
          {NAV_LINKS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block text-sm uppercase tracking-[0.22em] py-1 ${
                  isActive ? "text-[#d4af37] font-semibold" : "text-[#e6cfa0]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </motion.div>
      )}
    </header>
  );
}
