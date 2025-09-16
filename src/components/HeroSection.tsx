import { Button } from "@/components/ui/button";
import { Sprout, TrendingUp, Shield } from "lucide-react";
import heroImage from "@/assets/hero-farming.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 hero-gradient opacity-90"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <Sprout className="w-8 h-8 text-white" />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            AI-Powered Crop
            <span className="block harvest-gradient bg-clip-text text-transparent">
              Recommendation System
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto">
            Empowering farmers across Jharkhand with data-driven agricultural insights. 
            Get personalized crop recommendations based on soil conditions, weather patterns, and market trends.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button variant="harvest" size="lg" className="text-lg px-8 py-6">
              Get Crop Recommendations
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6 bg-white/10 border-white/30 text-white hover:bg-white/20">
              Learn More
            </Button>
          </div>
          
          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="card-gradient p-6 rounded-xl shadow-soft backdrop-blur-sm border border-white/20">
              <TrendingUp className="w-8 h-8 text-primary mb-4 mx-auto" />
              <h3 className="text-lg font-semibold mb-2 text-foreground">Data-Driven Insights</h3>
              <p className="text-muted-foreground text-sm">
                Advanced algorithms analyze soil, weather, and market data for optimal recommendations
              </p>
            </div>
            
            <div className="card-gradient p-6 rounded-xl shadow-soft backdrop-blur-sm border border-white/20">
              <Shield className="w-8 h-8 text-primary mb-4 mx-auto" />
              <h3 className="text-lg font-semibold mb-2 text-foreground">Government Approved</h3>
              <p className="text-muted-foreground text-sm">
                Officially supported by Government of Jharkhand for reliable agricultural guidance
              </p>
            </div>
            
            <div className="card-gradient p-6 rounded-xl shadow-soft backdrop-blur-sm border border-white/20">
              <Sprout className="w-8 h-8 text-primary mb-4 mx-auto" />
              <h3 className="text-lg font-semibold mb-2 text-foreground">Sustainable Farming</h3>
              <p className="text-muted-foreground text-sm">
                Promote eco-friendly practices for long-term agricultural sustainability
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;