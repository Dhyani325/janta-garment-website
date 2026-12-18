import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { Preloader } from "@/components/Preloader";
import { Navbar } from "@/components/Navbar";
import { HeroShowcase } from "@/components/HeroShowcase";
import { CraftScrollStory } from "@/components/CraftScrollStory";
import { CraftMarquee } from "@/components/CraftMarquee";
import { HomeSummaries } from "@/components/HomeSummaries";
import { SiteFooter } from "@/components/SiteFooter";

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <Preloader />
      <Navbar />
      <main className="min-h-screen bg-[#09090b] text-[#f5f0e6]">
        <HeroShowcase />
        <CraftScrollStory />
        <HomeSummaries />
        <CraftMarquee />
      </main>
      <SiteFooter />
    </SmoothScrollProvider>
  );
}
