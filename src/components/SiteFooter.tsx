import Link from "next/link";
import { Instagram, MapPin, Phone, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#d4af37]/20 bg-[#070709] pt-16 pb-10 px-5 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-block">
              <span className="font-serif-display text-3xl tracking-[0.14em] text-gold-gradient">
                {SITE_CONFIG.brandName}
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#9e978b]">
              Bespoke men&apos;s ethnic couture in dark luxury tailoring—Kurtas,
              Koti Suits, and Indo-Western ensembles crafted for weddings and
              festive celebrations.
            </p>
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/35 bg-[#121216] px-4 py-2 text-xs text-[#e6cfa0] hover:border-[#d4af37] transition-colors"
            >
              <Instagram className="h-3.5 w-3.5 text-[#d4af37]" />
              {SITE_CONFIG.instagramHandle}
            </a>
          </div>

          {/* Pages */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#d4af37]">
              Explore
            </p>
            <ul className="space-y-2.5 text-sm text-[#cfc8bc]">
              <li>
                <Link href="/" className="hover:text-[#e6cfa0] transition-colors">
                  Home Summary
                </Link>
              </li>
              <li>
                <Link
                  href="/collection"
                  className="hover:text-[#e6cfa0] transition-colors"
                >
                  Full 9-Set Collection
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="hover:text-[#e6cfa0] transition-colors"
                >
                  Our Story &amp; Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-[#e6cfa0] transition-colors"
                >
                  Contact &amp; Map
                </Link>
              </li>
            </ul>
          </div>

          {/* Showroom */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#d4af37]">
              Atelier &amp; Contact
            </p>
            <div className="space-y-2.5 text-sm text-[#9e978b]">
              <p className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#d4af37] shrink-0 mt-0.5" />
                <span>
                  {SITE_CONFIG.addressLine1}, {SITE_CONFIG.addressLine2}
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#d4af37] shrink-0" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#d4af37] shrink-0" />
                <span>{SITE_CONFIG.email}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7c756a]">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="text-[#e6cfa0]">{SITE_CONFIG.brandName}</span>.
            All Rights Reserved.
          </p>
          <p className="uppercase tracking-[0.26em] text-[10px] text-[#8f7438]">
            {SITE_CONFIG.subTagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
