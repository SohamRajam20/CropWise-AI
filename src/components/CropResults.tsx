import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Wheat, TrendingUp, Droplets, Clock, Star } from "lucide-react";

const CropResults = () => {
  // Mock data - this would come from AI backend via Supabase
  const recommendations = [
    {
      id: 1,
      name: "Rice",
      suitability: 95,
      expectedYield: "4-6 tons/acre",
      season: "Kharif",
      duration: "120-140 days",
      waterRequirement: "High",
      profitability: "High",
      reason: "Excellent match for clay soil and high rainfall area"
    },
    {
      id: 2,
      name: "Sugarcane",
      suitability: 88,
      expectedYield: "80-100 tons/acre",
      season: "Year Round",
      duration: "12-14 months",
      waterRequirement: "Very High",
      profitability: "Very High",
      reason: "Good soil conditions and temperature suitable"
    },
    {
      id: 3,
      name: "Maize",
      suitability: 82,
      expectedYield: "3-5 tons/acre",
      season: "Kharif/Rabi",
      duration: "90-110 days",
      waterRequirement: "Medium",
      profitability: "Medium",
      reason: "Versatile crop suitable for soil type and climate"
    }
  ];

  const getSuitabilityColor = (score: number) => {
    if (score >= 90) return "bg-green-100 text-green-800 border-green-200";
    if (score >= 80) return "bg-yellow-100 text-yellow-800 border-yellow-200";
    return "bg-red-100 text-red-800 border-red-200";
  };

  const getProfitabilityIcon = (level: string) => {
    const count = level === "Very High" ? 5 : level === "High" ? 4 : level === "Medium" ? 3 : 2;
    return Array.from({ length: count }, (_, i) => (
      <Star key={i} className="w-4 h-4 fill-current text-accent" />
    ));
  };

  return (
    <section className="py-16" id="results">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Your AI-Generated Crop Recommendations
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Based on your soil conditions, climate data, and market analysis
          </p>
        </div>

        <div className="grid gap-8 max-w-5xl mx-auto">
          {recommendations.map((crop, index) => (
            <Card key={crop.id} className={`card-gradient shadow-medium border-0 overflow-hidden transition-smooth hover:shadow-strong ${index === 0 ? 'ring-2 ring-primary/20' : ''}`}>
              {index === 0 && (
                <div className="bg-primary text-primary-foreground text-center py-2 text-sm font-medium">
                  🏆 Top Recommendation
                </div>
              )}
              
              <CardHeader className="pb-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                      <Wheat className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl text-foreground">{crop.name}</CardTitle>
                      <p className="text-muted-foreground">{crop.reason}</p>
                    </div>
                  </div>
                  
                  <Badge className={`px-4 py-2 text-base font-semibold ${getSuitabilityColor(crop.suitability)}`}>
                    {crop.suitability}% Match
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="text-center p-4 bg-muted/30 rounded-lg">
                    <TrendingUp className="w-6 h-6 text-primary mx-auto mb-2" />
                    <div className="text-sm text-muted-foreground mb-1">Expected Yield</div>
                    <div className="font-semibold text-foreground">{crop.expectedYield}</div>
                  </div>
                  
                  <div className="text-center p-4 bg-muted/30 rounded-lg">
                    <Clock className="w-6 h-6 text-primary mx-auto mb-2" />
                    <div className="text-sm text-muted-foreground mb-1">Growing Duration</div>
                    <div className="font-semibold text-foreground">{crop.duration}</div>
                  </div>
                  
                  <div className="text-center p-4 bg-muted/30 rounded-lg">
                    <Droplets className="w-6 h-6 text-primary mx-auto mb-2" />
                    <div className="text-sm text-muted-foreground mb-1">Water Need</div>
                    <div className="font-semibold text-foreground">{crop.waterRequirement}</div>
                  </div>
                  
                  <div className="text-center p-4 bg-muted/30 rounded-lg">
                    <div className="flex justify-center mb-2">
                      {getProfitabilityIcon(crop.profitability)}
                    </div>
                    <div className="text-sm text-muted-foreground mb-1">Profitability</div>
                    <div className="font-semibold text-foreground">{crop.profitability}</div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button variant="agricultural" className="flex-1">
                    View Detailed Guide
                  </Button>
                  <Button variant="outline" className="flex-1">
                    Download Report
                  </Button>
                  <Button variant="ghost" className="flex-1">
                    Market Prices
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Need more specific recommendations? 
          </p>
          <Button variant="harvest">
            Refine Your Search
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CropResults;