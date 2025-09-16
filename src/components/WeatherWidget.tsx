import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Cloud, Sun, CloudRain, Thermometer, Droplets, Wind } from "lucide-react";

const WeatherWidget = () => {
  // Mock weather data - would be fetched from weather API
  const currentWeather = {
    location: "Ranchi, Jharkhand",
    temperature: 28,
    condition: "Partly Cloudy",
    humidity: 65,
    windSpeed: 12,
    rainfall: 2.5,
    icon: Cloud
  };

  const forecast = [
    { day: "Today", high: 30, low: 22, condition: "Cloudy", icon: Cloud },
    { day: "Tomorrow", high: 32, low: 24, condition: "Sunny", icon: Sun },
    { day: "Wed", high: 29, low: 21, condition: "Rain", icon: CloudRain },
    { day: "Thu", high: 27, low: 20, condition: "Rain", icon: CloudRain },
    { day: "Fri", high: 31, low: 23, condition: "Sunny", icon: Sun },
  ];

  const WeatherIcon = currentWeather.icon;

  return (
    <section className="py-16 bg-muted/20" id="weather">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Weather Conditions
          </h2>
          <p className="text-xl text-muted-foreground">
            Real-time weather data for better farming decisions
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid gap-8">
          {/* Current Weather */}
          <Card className="card-gradient shadow-medium border-0">
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-2xl text-foreground flex items-center justify-center gap-2">
                <WeatherIcon className="w-8 h-8 text-primary" />
                Current Weather
              </CardTitle>
              <p className="text-muted-foreground text-lg">{currentWeather.location}</p>
            </CardHeader>
            
            <CardContent>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="text-center">
                  <div className="text-6xl font-bold text-primary mb-2">
                    {currentWeather.temperature}°C
                  </div>
                  <div className="text-xl text-muted-foreground">
                    {currentWeather.condition}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-muted/30 rounded-lg">
                    <Droplets className="w-6 h-6 text-primary mx-auto mb-2" />
                    <div className="text-sm text-muted-foreground">Humidity</div>
                    <div className="text-lg font-semibold text-foreground">{currentWeather.humidity}%</div>
                  </div>
                  
                  <div className="text-center p-4 bg-muted/30 rounded-lg">
                    <Wind className="w-6 h-6 text-primary mx-auto mb-2" />
                    <div className="text-sm text-muted-foreground">Wind Speed</div>
                    <div className="text-lg font-semibold text-foreground">{currentWeather.windSpeed} km/h</div>
                  </div>
                  
                  <div className="text-center p-4 bg-muted/30 rounded-lg col-span-2">
                    <CloudRain className="w-6 h-6 text-primary mx-auto mb-2" />
                    <div className="text-sm text-muted-foreground">Today's Rainfall</div>
                    <div className="text-lg font-semibold text-foreground">{currentWeather.rainfall} mm</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 5-Day Forecast */}
          <Card className="card-gradient shadow-medium border-0">
            <CardHeader className="text-center pb-6">
              <CardTitle className="text-2xl text-foreground">5-Day Forecast</CardTitle>
            </CardHeader>
            
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {forecast.map((day, index) => {
                  const DayIcon = day.icon;
                  return (
                    <div key={index} className="text-center p-4 bg-muted/30 rounded-lg transition-smooth hover:bg-muted/50">
                      <div className="font-medium text-foreground mb-2">{day.day}</div>
                      <DayIcon className="w-8 h-8 text-primary mx-auto mb-2" />
                      <div className="text-sm text-muted-foreground mb-1">{day.condition}</div>
                      <div className="flex justify-center gap-1 text-sm">
                        <span className="font-semibold text-foreground">{day.high}°</span>
                        <span className="text-muted-foreground">{day.low}°</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Agricultural Advisory */}
          <Card className="card-gradient shadow-medium border-0 bg-primary/5">
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-xl text-foreground flex items-center justify-center gap-2">
                <Thermometer className="w-6 h-6 text-primary" />
                Agricultural Advisory
              </CardTitle>
            </CardHeader>
            
            <CardContent className="text-center">
              <p className="text-muted-foreground text-lg mb-4">
                Current conditions are favorable for <strong className="text-primary">rice cultivation</strong>. 
                Expected rainfall this week supports crop growth.
              </p>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="p-3 bg-green-50 text-green-800 rounded-lg border border-green-200">
                  ✅ Good time for transplanting rice seedlings
                </div>
                <div className="p-3 bg-blue-50 text-blue-800 rounded-lg border border-blue-200">
                  💧 Adequate water availability for irrigation
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default WeatherWidget;