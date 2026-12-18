import type { Metadata } from "next";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { Navbar } from "@/components/Navbar";
import { LookbookGrid } from "@/components/LookbookGrid";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Collection | Janta Garments — Kurta, Koti Suit & Indo-Western",
  description:
    "Browse all 9 signature men's ethnic wear sets from Janta Garments—hand-embroidered Kurtas, Koti Suits, and Indo-Western ensembles.",
};

export default function CollectionPage() {
  return (
    <SmoothScrollProvider>
      <Navbar />
      <main className="min-h-screen bg-[#0b0b0e] text-[#f5f0e6] pt-24">
        <LookbookGrid />
      </main>
      <SiteFooter />
    </SmoothScrollProvider>
  );
}
