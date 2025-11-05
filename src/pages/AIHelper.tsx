import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Bot, User, Sparkles, Lightbulb } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useToast } from "@/hooks/use-toast";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const AIHelper = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "مرحباً! أنا مرشد الصحراء، مساعدك الذكي. يمكنني مساعدتك في:\n\n• اختيار أفضل التعاونيات حسب اهتماماتك\n• اقتراح وجهات سياحية مناسبة لك\n• التعرف على منتجات محلية مميزة\n• معلومات عن المسيرة الخضراء\n\nكيف يمكنني مساعدتك اليوم؟",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const quickSuggestions = [
    "اقترح لي تعاونيات في العيون",
    "أين أجد أفضل التمور؟",
    "ما هي أفضل وجهة للتخييم؟",
    "أخبرني عن المسيرة الخضراء",
  ];

  const handleSend = async (messageText?: string) => {
    const textToSend = messageText || input;
    if (!textToSend.trim()) return;

    const userMessage: Message = { role: "user", content: textToSend };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    // Simulate AI response (replace with actual API call when ready)
    setTimeout(() => {
      let response = "";
      
      if (textToSend.includes("تعاونيات") || textToSend.includes("العيون")) {
        response = "في العيون، لدينا عدة تعاونيات رائعة:\n\n🏪 تعاونية أمل الصحراء - متخصصة في المنتوجات البحرية\n🏪 تعاونية واحات بوجدور - تقدم أجود أنواع التمور\n\nهل تريد معرفة المزيد عن أي منها؟";
      } else if (textToSend.includes("تمور") || textToSend.includes("التمر")) {
        response = "أفضل التمور تجدها في:\n\n🌴 تعاونية النخيل كلميم\n🌴 تعاونية واحات بوجدور\n\nهذه التعاونيات تقدم تمور عضوية فاخرة بأسعار مناسبة. هل تريد معلومات الاتصال؟";
      } else if (textToSend.includes("تخييم") || textToSend.includes("camping")) {
        response = "للتخييم، أنصحك بـ:\n\n⛺ واحة تغمرت - تجربة صحراوية أصيلة\n⛺ الكثبان الرملية بميرلفت - مزيج الصحراء والبحر\n⛺ محمية النابغة - للسفاري والطبيعة البرية\n\nأفضل موسم: من أكتوبر إلى أبريل";
      } else if (textToSend.includes("المسيرة") || textToSend.includes("مسيرة")) {
        response = "المسيرة الخضراء هي حدث تاريخي وطني وقع في 6 نوفمبر 1975، حيث شارك 350,000 متطوع مغربي في مسيرة سلمية نحو الصحراء.\n\nخلال 50 عاماً، حققت المنطقة:\n✅ +500 مؤسسة تعليمية\n✅ 2000+ كم من الطرق\n✅ 300+ تعاونية نشطة\n✅ 500K+ سائح سنوياً";
      } else {
        response = "شكراً لسؤالك! يمكنني مساعدتك في:\n\n• معلومات عن التعاونيات والمنتجات\n• اقتراحات سياحية\n• تاريخ المسيرة الخضراء\n\nالرجاء طرح سؤال أكثر تحديداً 😊";
      }

      const assistantMessage: Message = { role: "assistant", content: response };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-bl from-accent/20 via-primary/10 to-transparent py-12">
        <div className="container px-4">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg mb-4 animate-float">
              <Bot className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold font-cairo">مرشد الصحراء</h1>
            <p className="text-lg text-muted-foreground">
              مساعدك الذكي لاكتشاف التعاونيات والوجهات السياحية في الصحراء المغربية
            </p>
          </div>
        </div>
      </section>

      {/* Chat Section */}
      <section className="container px-4 py-8 flex-grow flex flex-col max-w-4xl mx-auto w-full">
        {/* Quick Suggestions */}
        {messages.length === 1 && (
          <div className="mb-6">
            <p className="text-sm text-muted-foreground mb-3 flex items-center gap-2">
              <Lightbulb className="w-4 h-4" />
              اقتراحات سريعة:
            </p>
            <div className="flex flex-wrap gap-2">
              {quickSuggestions.map((suggestion, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => handleSend(suggestion)}
                  className="font-cairo text-xs"
                >
                  {suggestion}
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* Messages */}
        <Card className="flex-grow overflow-y-auto p-4 mb-4 space-y-4 max-h-[500px]">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex gap-3 ${
                message.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {message.role === "assistant" && (
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                  <Bot className="w-5 h-5 text-white" />
                </div>
              )}
              
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                  message.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground"
                }`}
              >
                <p className="text-sm leading-relaxed whitespace-pre-line">
                  {message.content}
                </p>
              </div>

              {message.role === "user" && (
                <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                  <User className="w-5 h-5 text-white" />
                </div>
              )}
            </div>
          ))}
          
          {isLoading && (
            <div className="flex gap-3 justify-start">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white animate-pulse" />
              </div>
              <div className="bg-secondary rounded-2xl px-4 py-3">
                <p className="text-sm">جاري الكتابة...</p>
              </div>
            </div>
          )}
        </Card>

        {/* Input */}
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            placeholder="اكتب سؤالك هنا..."
            className="flex-grow font-cairo"
            disabled={isLoading}
          />
          <Button
            onClick={() => handleSend()}
            disabled={isLoading || !input.trim()}
            className="gap-2 font-cairo"
          >
            <Send className="w-4 h-4" />
            إرسال
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AIHelper;
