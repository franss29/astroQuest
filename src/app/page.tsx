import TopNavBar from "@/components/TopNavBar";
import HeroSection from "@/components/HeroSection";
import TheSagaSection from "@/components/TheSagaSection";
import GameplayMechanicsSection from "@/components/GameplayMechanicsSection";
import TrailerSection from "@/components/TrailerSection";
import EducationalSection from "@/components/EducationalSection";
import GallerySection from "@/components/GallerySection";
import DownloadSection from "@/components/DownloadSection";
import SystemSpecsSection from "@/components/SystemSpecsSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* Fixed Navigation */}
      <TopNavBar />

      <main>
        {/* Sections */}
        <HeroSection />
        <TheSagaSection />
        <GameplayMechanicsSection />
        <TrailerSection />
        <EducationalSection />
        <GallerySection />
        <DownloadSection />
        <SystemSpecsSection />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
