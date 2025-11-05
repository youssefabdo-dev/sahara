import { Mail, MapPin, Phone, Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-primary/10 via-secondary/20 to-accent/10 border-t mt-20">
      <div className="container px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold font-cairo mb-4 text-primary">المنصة الرقمية</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              منصة رقمية تحتفي بالذكرى الخمسين للمسيرة الخضراء، وتعرض التعاونيات المحلية والوجهات السياحية في الصحراء المغربية.
            </p>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="text-xl font-bold font-cairo mb-4 text-primary">تواصل معنا</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4 text-accent" />
                <span>الأقاليم الجنوبية، المملكة المغربية</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone className="w-4 h-4 text-accent" />
                <span dir="ltr">+212 600 000 000</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Mail className="w-4 h-4 text-accent" />
                <span>info@sahara-platform.ma</span>
              </div>
            </div>
          </div>

          {/* Social Media Section */}
          <div>
            <h3 className="text-xl font-bold font-cairo mb-4 text-primary">تابعنا</h3>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary hover:text-white flex items-center justify-center transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary hover:text-white flex items-center justify-center transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary hover:text-white flex items-center justify-center transition-all duration-300"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>© 2025 المنصة الرقمية للتعاونيات الصحراوية. جميع الحقوق محفوظة.</p>
          <p className="mt-2">احتفاءً بالذكرى الخمسين للمسيرة الخضراء 🇲🇦</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
