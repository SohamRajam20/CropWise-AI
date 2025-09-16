import { Sprout, Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center">
                <Sprout className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-xl font-bold">CropWise AI</h3>
                <p className="text-sm opacity-90">Government of Jharkhand</p>
              </div>
            </div>
            
            <p className="text-primary-foreground/80 mb-6 max-w-md">
              Empowering farmers across Jharkhand with AI-driven crop recommendations, 
              weather insights, and sustainable agricultural practices for better yields and prosperity.
            </p>
            
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4" />
                <span>Toll-Free: 1800-XXX-XXXX</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4" />
                <span>support@cropwise.jharkhand.gov.in</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4" />
                <span>Department of Agriculture, Ranchi</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li><a href="#recommendations" className="hover:text-primary-foreground transition-smooth">Crop Recommendations</a></li>
              <li><a href="#weather" className="hover:text-primary-foreground transition-smooth">Weather Updates</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-smooth">Market Prices</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-smooth">Agricultural News</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-smooth">Training Programs</a></li>
            </ul>
          </div>

          {/* Government Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Government Portal</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li><a href="#" className="hover:text-primary-foreground transition-smooth">Jharkhand Agriculture</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-smooth">Farmer Schemes</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-smooth">Subsidies</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-smooth">Helpline</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-smooth">Contact Us</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center text-primary-foreground/70">
          <p>&copy; 2025 Government of Jharkhand. All rights reserved. | Made by Hackfinity!</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;