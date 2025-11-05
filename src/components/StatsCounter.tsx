import { Users, Store, Package, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";

const StatsCounter = () => {
  const stats = [
    { icon: Store, value: "300+", label: "تعاونية نشطة", color: "text-primary" },
    { icon: Package, value: "1500+", label: "منتج محلي", color: "text-accent" },
    { icon: Users, value: "500K+", label: "زائر سنوياً", color: "text-success" },
    { icon: TrendingUp, value: "50", label: "عاماً من التنمية", color: "text-primary" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-12">
      {stats.map((stat, index) => (
        <Card
          key={index}
          className="p-6 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-card to-secondary/20"
        >
          <stat.icon className={`w-10 h-10 mx-auto mb-3 ${stat.color}`} />
          <div className="text-3xl font-bold font-cairo mb-1">{stat.value}</div>
          <div className="text-sm text-muted-foreground font-cairo">{stat.label}</div>
        </Card>
      ))}
    </div>
  );
};

export default StatsCounter;
