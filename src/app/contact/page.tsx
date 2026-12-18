"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE_CONFIG } from "@/data/siteConfig";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState("Kurta");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const whatsappDirectUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${SITE_CONFIG.brandName}! I would like to connect regarding your men's ethnic wear collection.`
  )}`;

  return (
    <SmoothScrollProvider>
      <Navbar />
      <main className="min-h-screen bg-[#09090b] text-[#f5f0e6] pt-32 pb-24 px-5 sm:px-8 atelier-grain">
        <div className="mx-auto max-w-7xl space-y-16">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl space-y-4"
          >
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-10 bg-[#d4af37]" />
              <span className="text-[11px] uppercase tracking-[0.34em] text-[#d4af37]">
                Connect With Our Atelier
              </span>
            </div>
            <h1 className="font-serif-display text-4xl sm:text-6xl font-medium text-[#f5f0e6]">
              Visit {SITE_CONFIG.brandName}
            </h1>
            <p className="text-sm sm:text-base text-[#a8a196] leading-relaxed">
              Explore our showroom location on the map, follow our daily
              collection updates on Instagram, or send a message for custom
              fittings and bridal party orders.
            </p>
          </motion.div>

          {/* Contact Cards + Instagram Card */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="rounded-2xl border border-white/10 bg-[#121217] p-6 space-y-3">
              <MapPin className="h-5 w-5 text-[#d4af37]" />
              <p className="text-xs uppercase tracking-[0.22em] text-[#e6cfa0]">
                Showroom Address
              </p>
              <p className="text-sm text-[#f5f0e6] leading-relaxed">
                {SITE_CONFIG.addressLine1}
                <br />
                {SITE_CONFIG.addressLine2}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#121217] p-6 space-y-3">
              <Phone className="h-5 w-5 text-[#d4af37]" />
              <p className="text-xs uppercase tracking-[0.22em] text-[#e6cfa0]">
                Phone &amp; WhatsApp
              </p>
              <p className="text-sm text-[#f5f0e6]">{SITE_CONFIG.phoneDisplay}</p>
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-[#d4af37] hover:underline"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Chat on WhatsApp →
              </a>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#121217] p-6 space-y-3">
              <Clock className="h-5 w-5 text-[#d4af37]" />
              <p className="text-xs uppercase tracking-[0.22em] text-[#e6cfa0]">
                Timings &amp; Email
              </p>
              <p className="text-sm text-[#f5f0e6]">{SITE_CONFIG.hours}</p>
              <p className="inline-flex items-center gap-1.5 text-xs text-[#9e978b]">
                <Mail className="h-3.5 w-3.5 text-[#d4af37]" />
                {SITE_CONFIG.email}
              </p>
            </div>

            <div className="rounded-2xl border border-[#d4af37]/35 bg-gradient-to-br from-[#1b1712] to-[#121217] p-6 space-y-3">
              <Instagram className="h-5 w-5 text-[#d4af37]" />
              <p className="text-xs uppercase tracking-[0.22em] text-[#e6cfa0]">
                Instagram Page
              </p>
              <p className="font-serif-display text-2xl text-[#f5f0e6]">
                {SITE_CONFIG.instagramHandle}
              </p>
              <p className="text-xs text-[#a8a196] leading-relaxed">
                {SITE_CONFIG.instagramBio}
              </p>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#d4af37] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#09090b]"
              >
                Follow Page
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Map + Inquiry Form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Embedded Map */}
            <div className="lg:col-span-6 flex flex-col rounded-3xl border border-[#d4af37]/25 bg-[#121217] p-3">
              <div className="flex items-center justify-between px-3 pt-2 pb-3">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-[#d4af37]">
                    Store Map
                  </p>
                  <p className="text-sm font-medium text-[#f5f0e6]">
                    {SITE_CONFIG.brandName} Location
                  </p>
                </div>
                <a
                  href={SITE_CONFIG.googleMapsDirectionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-[11px] text-[#e6cfa0] hover:border-[#d4af37]"
                >
                  Directions
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <div className="relative flex-1 min-h-[360px] w-full overflow-hidden rounded-2xl bg-[#18181f]">
                <iframe
                  title={`${SITE_CONFIG.brandName} Map`}
                  src={SITE_CONFIG.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[360px] w-full border-0 grayscale contrast-125 opacity-90"
                />
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-6 rounded-3xl border border-[#d4af37]/25 bg-[#121217] p-6 sm:p-8">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                  <CheckCircle2 className="h-12 w-12 text-[#d4af37]" />
                  <h2 className="font-serif-display text-3xl text-[#f5f0e6]">
                    Thank You, {name}
                  </h2>
                  <p className="text-sm text-[#9e978b] max-w-sm">
                    Your inquiry for <span className="text-[#e6cfa0]">{category}</span>{" "}
                    has been noted. Our showroom team will contact you at{" "}
                    <span className="text-[#f5f0e6]">{phone}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setPhone("");
                      setMessage("");
                    }}
                    className="rounded-full border border-[#d4af37]/40 px-5 py-2 text-xs uppercase tracking-[0.2em] text-[#e6cfa0]"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.26em] text-[#d4af37]">
                      Book Fitting or Ask Price
                    </p>
                    <h2 className="font-serif-display text-3xl text-[#f5f0e6] mt-1">
                      Send an Atelier Inquiry
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.2em] text-[#9e978b] mb-2">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., Rohan Verma"
                        className="w-full rounded-xl border border-white/15 bg-[#09090b] px-4 py-3 text-sm text-[#f5f0e6] placeholder:text-[#5d5850] focus:border-[#d4af37] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.2em] text-[#9e978b] mb-2">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full rounded-xl border border-white/15 bg-[#09090b] px-4 py-3 text-sm text-[#f5f0e6] placeholder:text-[#5d5850] focus:border-[#d4af37] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.2em] text-[#9e978b] mb-2">
                      Collection Category
                    </label>
                    <div className="grid grid-cols-3 gap-2.5">
                      {["Kurta", "Koti Suit", "Indo-Western"].map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setCategory(cat)}
                          className={`rounded-xl border py-2.5 text-xs uppercase tracking-[0.15em] transition-colors ${
                            category === cat
                              ? "border-[#d4af37] bg-[#d4af37] text-[#09090b] font-semibold"
                              : "border-white/15 bg-[#09090b] text-[#cfc8bc] hover:border-white/30"
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.2em] text-[#9e978b] mb-2">
                      Message / Event Date
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your preferred set number, size, or wedding date..."
                      className="w-full rounded-xl border border-white/15 bg-[#09090b] px-4 py-3 text-sm text-[#f5f0e6] placeholder:text-[#5d5850] focus:border-[#d4af37] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#d4af37] to-[#b58c2f] py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#09090b]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Submit Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </SmoothScrollProvider>
  );
}
