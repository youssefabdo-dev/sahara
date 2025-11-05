import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, TrendingUp, Quote } from "lucide-react";
import * as LucideIcons from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import greenMarchData from "@/data/greenMarch.json";

const GreenMarch = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-bl from-success/20 via-primary/10 to-transparent py-16">
        <div className="container px-4">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <Badge className="mb-4 text-base px-4 py-2 bg-success font-cairo">
              1975 - 2025
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold font-cairo">
              الذكرى الخمسون للمسيرة الخضراء
            </h1>
            <p className="text-lg text-muted-foreground">
              نصف قرن من الإنجازات التنموية في الأقاليم الجنوبية للمملكة المغربية
            </p>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="container px-4 py-16">
        <h2 className="text-3xl font-bold font-cairo text-center mb-12">
          مسيرة التنمية عبر الزمن
        </h2>
        
        <div className="space-y-8">
          {greenMarchData.timeline.map((event, index) => (
            <Card
              key={index}
              className={`p-6 md:p-8 hover:shadow-lg transition-all ${
                index % 2 === 0 ? "md:ml-12" : "md:mr-12"
              }`}
            >
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-success flex items-center justify-center shadow-lg">
                    <Calendar className="w-10 h-10 text-white" />
                  </div>
                </div>
                
                <div className="flex-grow">
                  <Badge className="mb-3 font-cairo">{event.year}</Badge>
                  <h3 className="text-2xl font-bold font-cairo mb-3">{event.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{event.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Achievements Section */}
      <section className="container px-4 py-16 bg-gradient-to-br from-primary/5 via-transparent to-success/5">
        <h2 className="text-3xl font-bold font-cairo text-center mb-12">
          إنجازات نصف قرن
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {greenMarchData.achievements.map((achievement, index) => {
            const IconComponent = LucideIcons[achievement.icon as keyof typeof LucideIcons] as React.ComponentType<{ className?: string }>;
            
            return (
              <Card
                key={index}
                className="p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                {IconComponent && (
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                )}
                <h3 className="text-xl font-bold font-cairo mb-2">{achievement.title}</h3>
                <div className="text-3xl font-bold text-primary mb-2">{achievement.stat}</div>
                <p className="text-sm font-semibold mb-3">{achievement.description}</p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {achievement.details}
                </p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="container px-4 py-16">
        <h2 className="text-3xl font-bold font-cairo text-center mb-4">
          صوت من الصحراء
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          شهادات حية من أبناء الأقاليم الجنوبية حول أثر المسيرة الخضراء على حياتهم
        </p>
        
        <div className="grid md:grid-cols-3 gap-6">
          {greenMarchData.testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-6 hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-card to-secondary/10"
            >
              <Quote className="w-8 h-8 text-primary mb-4" />
              <p className="text-muted-foreground italic leading-relaxed mb-6">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-3 pt-4 border-t">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold font-cairo">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" />
                    {testimonial.region}
                  </p>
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

export default GreenMarch;
