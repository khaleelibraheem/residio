import DiscoverSection from "@/components/DiscoverSection";
import FulfilSection from "@/components/FulfilSection";
import FeaturedSection from "@/components/FulfilSection";
import HeroSection from "@/components/HeroSection";

export default function Home() {
  return (
    <div className="font-sans">
      <HeroSection />
      <div className="px-3 max-w-7xl mx-auto py-10">
        <DiscoverSection />
        <FulfilSection />
      </div>
    </div>
  );
}
