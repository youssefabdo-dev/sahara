import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { PlusCircle, Trash2, Edit3, Save, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import defaultData from "@/data/cooperatives.json";

const Dashboard = () => {
  const [coops, setCoops] = useState(defaultData);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newCoop, setNewCoop] = useState({
    id: "",
    name: "",
    region: "",
    description: "",
    image: "",
    founded: "",
    members: 0,
    contact: "",
    products: "",
  });

  // تحميل البيانات من localStorage
  useEffect(() => {
    const storedData = localStorage.getItem("cooperatives");
    if (storedData) {
      setCoops(JSON.parse(storedData));
    }
  }, []);

  const saveToLocalStorage = (data: any) => {
    localStorage.setItem("cooperatives", JSON.stringify(data));
    setCoops(data);
  };

  // إضافة تعاونية جديدة
  const addCoop = () => {
    if (!newCoop.name.trim()) return alert("الرجاء إدخال اسم التعاونية");

    const coopToAdd = {
      ...newCoop,
      id: `coop-${Date.now()}`,
      products: newCoop.products.split(",").map((p) => p.trim()),
    };

    const updated = [...coops, coopToAdd];
    saveToLocalStorage(updated);

    setNewCoop({
      id: "",
      name: "",
      region: "",
      description: "",
      image: "",
      founded: "",
      members: 0,
      contact: "",
      products: "",
    });
  };

  // حذف تعاونية
  const deleteCoop = (id: string) => {
    if (confirm("هل أنت متأكد من حذف هذه التعاونية؟")) {
      const updated = coops.filter((c) => c.id !== id);
      saveToLocalStorage(updated);
    }
  };

  // بدء تعديل
  const startEdit = (coop: any) => {
    setEditingId(coop.id);
    setNewCoop({
      ...coop,
      products: coop.products.join(", "),
    });
  };

  // حفظ التعديل
  const saveEdit = () => {
    const updated = coops.map((c) =>
      c.id === editingId
        ? {
            ...newCoop,
            id: editingId,
            products: newCoop.products.split(",").map((p) => p.trim()),
          }
        : c
    );
    saveToLocalStorage(updated);
    setEditingId(null);
    setNewCoop({
      id: "",
      name: "",
      region: "",
      description: "",
      image: "",
      founded: "",
      members: 0,
      contact: "",
      products: "",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="container px-4 py-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-8 font-cairo text-center">
          لوحة إدارة التعاونيات
        </h1>

        {/* نموذج الإضافة / التعديل */}
        <Card className="p-6 mb-10 shadow-md space-y-4 max-w-3xl mx-auto">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label>اسم التعاونية</Label>
              <Input
                value={newCoop.name}
                onChange={(e) =>
                  setNewCoop({ ...newCoop, name: e.target.value })
                }
                placeholder="مثال: تعاونية الأمل"
              />
            </div>

            <div>
              <Label>المنطقة</Label>
              <Input
                value={newCoop.region}
                onChange={(e) =>
                  setNewCoop({ ...newCoop, region: e.target.value })
                }
                placeholder="مثال: العيون الساقية الحمراء"
              />
            </div>

            <div>
              <Label>عدد الأعضاء</Label>
              <Input
                type="number"
                value={newCoop.members}
                onChange={(e) =>
                  setNewCoop({ ...newCoop, members: parseInt(e.target.value) })
                }
                placeholder="عدد الأعضاء"
              />
            </div>

            <div>
              <Label>سنة التأسيس</Label>
              <Input
                value={newCoop.founded}
                onChange={(e) =>
                  setNewCoop({ ...newCoop, founded: e.target.value })
                }
                placeholder="مثال: 2015"
              />
            </div>

            <div className="md:col-span-2">
              <Label>رابط الصورة</Label>
              <Input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (!file) return;

                  // قراءة الصورة كـ Base64 لتخزينها في localStorage
                  const reader = new FileReader();
                  reader.onloadend = () => {
                    setNewCoop({ ...newCoop, image: reader.result }); // image هي Base64
                  };
                  reader.readAsDataURL(file);
                }}
              />
            </div>

            <div className="md:col-span-2">
              <Label>رابط التواصل (واتساب)</Label>
              <Input
                value={newCoop.contact}
                onChange={(e) =>
                  setNewCoop({ ...newCoop, contact: e.target.value })
                }
                placeholder="https://wa.me/2126..."
              />
            </div>

            <div className="md:col-span-2">
              <Label>المنتجات (افصل بينها بفاصلة)</Label>
              <Input
                value={newCoop.products}
                onChange={(e) =>
                  setNewCoop({ ...newCoop, products: e.target.value })
                }
                placeholder="مثال: زيت الأركان, الصابون البلدي, العسل الطبيعي"
              />
            </div>

            <div className="md:col-span-2">
              <Label>الوصف</Label>
              <Textarea
                value={newCoop.description}
                onChange={(e) =>
                  setNewCoop({ ...newCoop, description: e.target.value })
                }
                placeholder="وصف مختصر عن التعاونية"
              />
            </div>
          </div>

          <div className="flex justify-center pt-4">
            {editingId ? (
              <Button onClick={saveEdit} className="gap-2">
                <Save className="w-4 h-4" /> حفظ التعديل
              </Button>
            ) : (
              <Button onClick={addCoop} className="gap-2">
                <PlusCircle className="w-4 h-4" /> إضافة تعاونية
              </Button>
            )}
          </div>
        </Card>

        {/* قائمة التعاونيات */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coops.map((coop) => (
            <Card
              key={coop.id}
              className="p-4 shadow-sm hover:shadow-lg transition"
            >
              <img
                src={coop.image || "/placeholder.jpg"}
                alt={coop.name}
                className="h-40 w-full object-cover rounded-lg mb-3"
              />
              <h3 className="text-lg font-bold font-cairo">{coop.name}</h3>
              <p className="text-sm text-muted-foreground">{coop.region}</p>
              <p className="text-sm mt-2 line-clamp-3">{coop.description}</p>

              <div className="flex justify-between mt-4">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => startEdit(coop)}
                >
                  <Edit3 className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => deleteCoop(coop.id)}
                >
                  <Trash2 className="w-4 h-4" />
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

export default Dashboard;
