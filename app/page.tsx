import Hero from "@/components/sections/Hero";
import HeroPromoCards from "@/components/sections/HeroPromoCards";
import Offerings from "@/components/sections/Offerings";
import ValueComparison from "@/components/sections/ValueComparison";
import Packages from "@/components/sections/Packages";
import AppPromo from "@/components/sections/AppPromo";
import Gallery from "@/components/sections/Gallery";
import FAQ from "@/components/sections/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-transparent">
      <Hero />
      <HeroPromoCards />
      <Offerings />
      <Packages />
      <ValueComparison />
      <AppPromo />
      <Gallery />
      <FAQ />
      <Footer />
    </main>
  );
}
