import HeroSection from "./components/HeroSection";
import Search from "./components/Search";
import NewsletterSection from "./components/Newsletter";
import FeaturesSection from "./components/Features";
import CarFeaturesSection from "./components/CarFeatures"

export default function Home() {
  return (
    <main>
      <HeroSection />
      <Search />
      <FeaturesSection />
      <CarFeaturesSection />
      <NewsletterSection />
    </main>
  );
}