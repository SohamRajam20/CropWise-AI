import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import CropRecommendationForm from "@/components/CropRecommendationForm";
import CropResults from "@/components/CropResults";
import WeatherWidget from "@/components/WeatherWidget";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <CropRecommendationForm />
        <CropResults />
        <WeatherWidget />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
