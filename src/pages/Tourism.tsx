import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Activity, Sun, Image as ImageIcon } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import destinationsData from "@/data/destinations.json";

const Tourism = () => {
  const [selectedType, setSelectedType] = useState<string>("الكل");
  
  const types = ["الكل", ...Array.from(new Set(destinationsData.map((d) => d.type)))];
  
  const filteredDestinations = selectedType === "الكل" 
    ? destinationsData 
    : destinationsData.filter((d) => d.type === selectedType);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-bl from-accent/20 via-primary/10 to-transparent py-16">
        <div className="container px-4">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold font-cairo"> الصحراوية</h1>
            <p className="text-lg text-muted-foreground">
              استكشف أجمل الوجهات السياحية والأنشطة المتنوعة في الصحراء المغربية
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="container px-4 py-8">
        <div className="flex flex-wrap gap-2 justify-center">
          {types.map((type) => (
            <Button
              key={type}
              variant={selectedType === type ? "default" : "outline"}
              onClick={() => setSelectedType(type)}
              className="font-cairo"
            >
              {type}
            </Button>
          ))}
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="container px-4 pb-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDestinations.map((destination) => (
            <Card
              key={destination.id}
              className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="h-56 bg-gradient-to-br from-accent/30 to-primary/20 flex items-center justify-center relative overflow-hidden">
                <ImageIcon className="w-20 h-20 text-accent/50 group-hover:scale-110 transition-transform" />
                <div className="absolute top-4 right-4">
                  <Badge className="bg-card/90 backdrop-blur font-cairo">
                    {destination.type}
                  </Badge>
                </div>
              </div>
              
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold font-cairo mb-2">{destination.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>{destination.region}</span>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {destination.description}
                </p>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Sun className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground">أفضل موسم: {destination.bestSeason}</span>
                  </div>
                  
                  <div className="flex items-start gap-2 text-sm">
                    <Activity className="w-4 h-4 text-accent mt-1 flex-shrink-0" />
                    <div className="flex flex-wrap gap-1">
                      {destination.activities.slice(0, 3).map((activity, idx) => (
                        <Badge key={idx} variant="outline" className="font-cairo text-xs">
                          {activity}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <Button className="w-full font-cairo gap-2 group-hover:bg-accent transition-colors">
                  <MapPin className="w-4 h-4" />
                  عرض الموقع
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Tourism;
