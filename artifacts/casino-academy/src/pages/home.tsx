import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import GamesSection from "@/components/GamesSection";
import StrategySection from "@/components/StrategySection";
import PlatformsSection from "@/components/PlatformsSection";
import TelegramSection from "@/components/TelegramSection";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";
import { useEffect } from "react";

export default function Home() {
  // Add smooth scroll behavior for anchor links
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');
      
      if (!anchor) return;
      
      const href = anchor.getAttribute('href');
      if (href?.startsWith('#') && href.length > 1) {
        e.preventDefault();
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <Hero />
      <GamesSection />
      <StrategySection />
      <PlatformsSection />
      <TelegramSection />
      <AboutSection />
      <Footer />
    </main>
  );
}
