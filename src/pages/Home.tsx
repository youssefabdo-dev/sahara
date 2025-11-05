import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Store, Palmtree, Flag, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StatsCounter from "@/components/StatsCounter";

const Home = () => {
  const features = [
    {
      icon: Store,
      title: "التعاونيات المحلية",
      description: "اكتشف أكثر من 300 تعاونية تقدم منتجات محلية أصيلة من قلب الصحراء",
      link: "/cooperatives",
      gradient: "from-primary/20 to-primary/5",
    },
    {
      icon: Flag,
      title: "المسيرة الخضراء",
      description: "تعرف على تاريخ المسيرة الخضراء والإنجازات التنموية عبر 50 عاماً",
      link: "/green-march",
      gradient: "from-success/20 to-success/5",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/hero.jpg')] bg-cover bg-center" />
        <div className="container px-4 py-20 relative">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-cairo font-semibold text-white">
                الذكرى الخمسون للمسيرة الخضراء
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold font-cairo leading-tight bg-gradient-to-l from-primary via-accent to-success bg-clip-text text-transparent">
            المنصة الرقمية للتعاونيات
            </h1>

            <p className="text-lg md:text-xl text-white text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              اكتشف كنوز الصحراء المغربية من منتجات محلية أصيلة ، 
              احتفاءً بنصف قرن من التنمية والازدهار
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/cooperatives">
                <Button size="lg" className="gap-2 font-cairo text-base shadow-lg hover:shadow-xl transition-all">
                  استكشف التعاونيات
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/ai-helper">
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 font-cairo text-base border-2 hover:bg-accent/10"
                >
                  المساعد الذكي
                  <Sparkles className="w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container px-4">
        <StatsCounter />
      </section>

      {/* Features Section */}
      <section className="container px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-cairo mb-4">
            استكشف منصتنا
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            نوفر لك تجربة متكاملة للتعرف على التعاونيات المحلية الصحراء المغربية
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Link key={index} to={feature.link}>
              <Card
                className={`p-8 h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-gradient-to-br ${feature.gradient} border-2 hover:border-primary/50 cursor-pointer group`}
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold font-cairo mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                <div className="mt-6 flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all">
                  <span>اكتشف المزيد</span>
                  <ArrowLeft className="w-5 h-5" />
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container px-4 py-16">
        <Card className="p-12 text-center bg-gradient-to-br from-primary/10 via-accent/5 to-success/10 border-2">
          <h2 className="text-3xl md:text-4xl font-bold font-cairo mb-4">
            هل تحتاج إلى مساعدة؟
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto text-lg">
            مساعدنا الذكي "مرشد الصحراء" جاهز لمساعدتك في اختيار أفضل المنتجات والوجهات السياحية
          </p>
          <Link to="/ai-helper">
            <Button size="lg" className="gap-2 font-cairo text-lg shadow-lg">
              <Sparkles className="w-5 h-5" />
              تحدث مع المرشد الآن
            </Button>
          </Link>
        </Card>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
