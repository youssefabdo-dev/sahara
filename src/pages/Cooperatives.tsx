import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Users, Calendar, MessageCircle, Package } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import defaultData from "@/data/cooperatives.json";

const Cooperatives = () => {
  const [coops, setCoops] = useState(defaultData);
  const [selectedRegion, setSelectedRegion] = useState("الكل");

  // تحميل من localStorage إن وجد
  useEffect(() => {
    const storedData = localStorage.getItem("cooperatives");
    if (storedData) {
      setCoops(JSON.parse(storedData));
    }
  }, []);

  const regions = ["الكل", ...Array.from(new Set(coops.map((c) => c.region)))];

  const filteredCoops =
    selectedRegion === "الكل"
      ? coops
      : coops.filter((c) => c.region === selectedRegion);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-bl from-primary/20 via-secondary/30 to-transparent py-16">
        <div className="container px-4">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold font-cairo">
              التعاونيات المحلية
            </h1>
            <p className="text-lg text-muted-foreground">
              اكتشف أكثر من 300 تعاونية نشطة تقدم منتجات محلية أصيلة من الأقاليم
              الجنوبية
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="container px-4 py-8">
        <div className="flex flex-wrap gap-2 justify-center">
          {regions.map((region) => (
            <Button
              key={region}
              variant={selectedRegion === region ? "default" : "outline"}
              onClick={() => setSelectedRegion(region)}
              className="font-cairo"
            >
              {region}
            </Button>
          ))}
        </div>
      </section>

      {/* Cooperatives Grid */}
      <section className="container px-4 pb-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCoops.map((coop) => (
            <Card
              key={coop.id}
              className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="h-48 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                {coop.image ? (
                  <img
                    src={coop.image || "!images/50years.jpg"}
                    alt="Coop"
                    className="w-full h-full object-cover rounded-lg"
                  />
                ) : (
                  <Package className="w-16 h-16 text-primary" />
                )}
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold font-cairo mb-2">
                    {coop.name}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>{coop.region}</span>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                  {coop.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {coop.products.slice(0, 3).map((product, idx) => (
                    <Badge key={idx} variant="secondary" className="font-cairo">
                      {product}
                    </Badge>
                  ))}
                  {coop.products.length > 3 && (
                    <Badge variant="outline" className="font-cairo">
                      +{coop.products.length - 3}
                    </Badge>
                  )}
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{coop.members}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{coop.founded}</span>
                    </div>
                  </div>

                  <a
                    href={coop.contact}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button size="sm" className="gap-2 font-cairo">
                      <MessageCircle className="w-4 h-4" />
                      تواصل
                    </Button>
                  </a>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Cooperatives;
