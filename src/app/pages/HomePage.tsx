import { HeroSection } from "../components/HeroSection";
import { ExploreSection } from "../components/ExploreSection";
import { AboutSection } from "../components/AboutSection";
import { AccommodationSection } from "../components/AccommodationSection";
import { ArchitectureSection } from "../components/MonumentSection";
import { DiningSection } from "../components/DiningSection";
import { ExperiencesSection } from "../components/ExperiencesSection";
import { GallerySlider } from "../components/GallerySlider";

export function HomePage() {
  return (
    <>
      <HeroSection />
      <ExploreSection />
      <AboutSection />
      <AccommodationSection />
      <ArchitectureSection />
      <DiningSection />
      <ExperiencesSection />
      <GallerySlider />
    </>
  );
}
