import { Sprout } from "lucide-react";

const Header = () => {
  return (
    <header className="w-full bg-background border-b shadow-soft">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Sprout className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">CropWise AI</h1>
            <p className="text-sm text-muted-foreground">Government of Jharkhand</p>
          </div>
        </div>
        
        <div className="hidden md:flex items-center space-x-6">
          <nav className="flex space-x-4">
            <a href="#recommendations" className="text-muted-foreground hover:text-primary transition-smooth">
              Recommendations
            </a>
            <a href="#weather" className="text-muted-foreground hover:text-primary transition-smooth">
              Weather
            </a>
            <a href="#about" className="text-muted-foreground hover:text-primary transition-smooth">
              About
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;