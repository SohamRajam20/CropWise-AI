import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Thermometer, Droplets, Mountain } from "lucide-react";

const CropRecommendationForm = () => {
  const [formData, setFormData] = useState({
    location: "",
    soilType: "",
    season: "",
    rainfall: "",
    temperature: "",
    farmSize: "",
    notes: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // This would connect to AI backend through Supabase
    console.log("Form submitted:", formData);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section className="py-16 bg-muted/30" id="recommendations">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Get Your Crop Recommendations
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Fill in your farm details below to receive AI-powered crop suggestions tailored to your specific conditions
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="card-gradient shadow-medium border-0">
            <CardHeader className="text-center pb-8">
              <CardTitle className="text-2xl text-primary flex items-center justify-center gap-2">
                <Mountain className="w-6 h-6" />
                Farm Information
              </CardTitle>
              <CardDescription className="text-lg">
                Provide accurate information for the best crop recommendations
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Location */}
                  <div className="space-y-2">
                    <Label htmlFor="location" className="text-base font-medium flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-primary" />
                      Location (District/Block)
                    </Label>
                    <Input
                      id="location"
                      value={formData.location}
                      onChange={(e) => handleInputChange("location", e.target.value)}
                      placeholder="e.g., Ranchi, Dhanbad"
                      className="h-12 text-base"
                      required
                    />
                  </div>

                  {/* Soil Type */}
                  <div className="space-y-2">
                    <Label className="text-base font-medium">Soil Type</Label>
                    <Select onValueChange={(value) => handleInputChange("soilType", value)}>
                      <SelectTrigger className="h-12 text-base">
                        <SelectValue placeholder="Select soil type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="clay">Clay Soil</SelectItem>
                        <SelectItem value="loamy">Loamy Soil</SelectItem>
                        <SelectItem value="sandy">Sandy Soil</SelectItem>
                        <SelectItem value="black">Black Soil</SelectItem>
                        <SelectItem value="red">Red Soil</SelectItem>
                        <SelectItem value="alluvial">Alluvial Soil</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Season */}
                  <div className="space-y-2">
                    <Label className="text-base font-medium">Preferred Season</Label>
                    <Select onValueChange={(value) => handleInputChange("season", value)}>
                      <SelectTrigger className="h-12 text-base">
                        <SelectValue placeholder="Select season" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="kharif">Kharif (Monsoon)</SelectItem>
                        <SelectItem value="rabi">Rabi (Winter)</SelectItem>
                        <SelectItem value="zaid">Zaid (Summer)</SelectItem>
                        <SelectItem value="year-round">Year Round</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Farm Size */}
                  <div className="space-y-2">
                    <Label htmlFor="farmSize" className="text-base font-medium">Farm Size (Acres)</Label>
                    <Input
                      id="farmSize"
                      type="number"
                      value={formData.farmSize}
                      onChange={(e) => handleInputChange("farmSize", e.target.value)}
                      placeholder="e.g., 2.5"
                      className="h-12 text-base"
                      min="0"
                      step="0.1"
                      required
                    />
                  </div>

                  {/* Average Rainfall */}
                  <div className="space-y-2">
                    <Label htmlFor="rainfall" className="text-base font-medium flex items-center gap-2">
                      <Droplets className="w-4 h-4 text-primary" />
                      Expected Rainfall (mm)
                    </Label>
                    <Input
                      id="rainfall"
                      type="number"
                      value={formData.rainfall}
                      onChange={(e) => handleInputChange("rainfall", e.target.value)}
                      placeholder="e.g., 1200"
                      className="h-12 text-base"
                      min="0"
                    />
                  </div>

                  {/* Temperature Range */}
                  <div className="space-y-2">
                    <Label htmlFor="temperature" className="text-base font-medium flex items-center gap-2">
                      <Thermometer className="w-4 h-4 text-primary" />
                      Avg Temperature (°C)
                    </Label>
                    <Input
                      id="temperature"
                      type="number"
                      value={formData.temperature}
                      onChange={(e) => handleInputChange("temperature", e.target.value)}
                      placeholder="e.g., 28"
                      className="h-12 text-base"
                      min="-10"
                      max="50"
                    />
                  </div>
                </div>

                {/* Additional Notes */}
                <div className="space-y-2">
                  <Label htmlFor="notes" className="text-base font-medium">
                    Additional Information (Optional)
                  </Label>
                  <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => handleInputChange("notes", e.target.value)}
                    placeholder="Any specific requirements, previous crops, or concerns..."
                    className="min-h-24 text-base resize-none"
                  />
                </div>

                <div className="text-center pt-6">
                  <Button
                    type="submit"
                    variant="agricultural"
                    size="lg"
                    className="px-12 py-6 text-lg font-semibold"
                  >
                    Get AI Crop Recommendations
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default CropRecommendationForm;