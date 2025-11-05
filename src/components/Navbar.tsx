import { Link } from "react-router-dom";
import { Home, Store, Palmtree, Flag, Bot, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const Navbar = () => {
  const navItems = [
    { icon: Home, label: "الرئيسية", path: "/" },
    { icon: Store, label: "التعاونيات", path: "/cooperatives" },
    { icon: Flag, label: "المسيرة الخضراء", path: "/green-march" },
    { icon: Bot, label: "المساعد الذكي", path: "/ai-helper" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80 shadow-sm">
      <nav className="container flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-3 transition-transform hover:scale-105">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
            <img src="/images/logo.png" alt="" />
          </div>
          <div className="hidden md:block">
            <h1 className="text-lg font-bold font-cairo leading-tight">المنصة الرقمية</h1>
            <p className="text-xs text-muted-foreground">للتعاونيات</p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-2">
          {navItems.map((item) => (
            <Link key={item.path} to={item.path}>
              <Button variant="ghost" className="gap-2 font-cairo">
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Button>
            </Link>
          ))}
          <div className="hidden md:flex items-center gap-2"><a href="/dashboard" className="bg-black text-white p-[10px] rounded-[5px]">تسجيل الدخول</a>
</div>
        </div>


        {/* Mobile Navigation */}
        <Sheet>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="outline" size="icon">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px]">
            <nav className="flex flex-col gap-4 mt-8">
              {navItems.map((item) => (
                <Link key={item.path} to={item.path}>
                  <Button variant="ghost" className="w-full justify-start gap-3 text-lg font-cairo">
                    <item.icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </Button>
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
};

export default Navbar;
