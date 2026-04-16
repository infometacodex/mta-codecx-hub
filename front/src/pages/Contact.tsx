import { useState, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Clock, Send, MessageCircle, CheckCircle, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://metacodecx.com';

interface Settings {
  site_name: string;
  footer_description_ar: string;
  address_ar: string;
  phone: string;
  email: string;
}

const Contact = () => {
  const { toast } = useToast();
  const [settings, setSettings] = useState<Settings | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/settings`);
        const data = await response.json();
        if (data.success && data.data) {
          setSettings(data.data);
        }
      } catch (error) {
        console.error("Error fetching settings:", error);
      }
    };
    fetchSettings();
  }, []);

  const contactInfo = [
    {
      icon: MapPin,
      title: "العنوان",
      value: settings?.address_ar || "القاهرة، مصر",
      description: "مقرنا الرئيسي",
    },
    {
      icon: Phone,
      title: "الهاتف",
      value: settings?.phone || "+20 123 456 7890",
      description: "اتصل بنا مباشرة",
    },
    {
      icon: Mail,
      title: "البريد الإلكتروني",
      value: settings?.email || "info@mtacodecx.com",
      description: "راسلنا في أي وقت",
    },
    {
      icon: Clock,
      title: "ساعات العمل",
      value: "الأحد - الخميس",
      description: "9 صباحاً - 5 مساءً",
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/contact/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.success) {
        toast({
          title: "تم إرسال رسالتك بنجاح! ✅",
          description: "سنتواصل معك في أقرب وقت ممكن.",
        });

        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
      } else {
        toast({
          title: "خطأ في الإرسال",
          description: data.message || "حدث خطأ أثناء إرسال الرسالة",
          variant: "destructive"
        });
      }
    } catch (error) {
      toast({
        title: "خطأ في الإرسال",
        description: "حدث خطأ في الاتصال بالخادم. حاول مرة أخرى.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen" dir="rtl">
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-24 gradient-hero relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/20 rounded-full blur-3xl" />
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
                اتصل بنا
              </h1>
              <p className="text-xl text-primary-foreground/70 max-w-2xl mx-auto">
                نحن هنا لمساعدتك! تواصل معنا وسنرد عليك في أقرب وقت
              </p>
            </div>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="bg-card rounded-2xl p-6 border border-border shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 text-center"
                >
                  <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mx-auto mb-4">
                    <info.icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <h3 className="font-bold text-foreground mb-1">{info.title}</h3>
                  <p className="text-primary font-semibold mb-1" dir={info.title === "الهاتف" ? "ltr" : "rtl"}>
                    {info.value}
                  </p>
                  <p className="text-muted-foreground text-sm">{info.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-start max-w-6xl mx-auto">
              {/* Form */}
              <div className="bg-card rounded-3xl p-8 md:p-10 border border-border shadow-card">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-foreground">أرسل لنا رسالة</h2>
                    <p className="text-muted-foreground">سنرد عليك خلال 24 ساعة</p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-foreground font-medium mb-2">الاسم الكامل *</label>
                      <Input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="أدخل اسمك"
                        required
                        className="h-12"
                      />
                    </div>
                    <div>
                      <label className="block text-foreground font-medium mb-2">البريد الإلكتروني *</label>
                      <Input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="example@email.com"
                        required
                        className="h-12"
                        dir="ltr"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-foreground font-medium mb-2">رقم الهاتف</label>
                      <Input
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+20 xxx xxx xxxx"
                        className="h-12"
                        dir="ltr"
                      />
                    </div>
                    <div>
                      <label className="block text-foreground font-medium mb-2">الموضوع *</label>
                      <Input
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="موضوع الرسالة"
                        required
                        className="h-12"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-foreground font-medium mb-2">الرسالة *</label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="اكتب رسالتك هنا..."
                      required
                      className="min-h-[150px] resize-none"
                    />
                  </div>

                  <Button type="submit" size="xl" className="w-full gap-2" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        جاري الإرسال...
                      </>
                    ) : (
                      <>
                        إرسال الرسالة
                        <Send size={20} />
                      </>
                    )}
                  </Button>
                </form>
              </div>

              {/* Side Content */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-bold text-foreground mb-6">دعنا نبدأ مشروعك</h2>
                  <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                    سواء كنت تريد تطوير موقع ويب جديد، تطبيق موبايل، أو حل برمجي مخصص، نحن هنا لمساعدتك. أخبرنا عن مشروعك وسنتواصل معك لمناقشة التفاصيل.
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="font-bold text-foreground text-lg mb-4">ماذا تتوقع؟</h3>
                  {[
                    "رد سريع خلال 24 ساعة عمل",
                    "استشارة مجانية لمناقشة مشروعك",
                    "عرض سعر تفصيلي وشفاف",
                    "خطة عمل واضحة مع جدول زمني",
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                      <span className="text-foreground">{item}</span>
                    </div>
                  ))}
                </div>

                {/* Map Placeholder */}
                <div className="bg-muted rounded-2xl h-64 flex items-center justify-center border border-border">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                    <p className="text-muted-foreground">{settings?.address_ar || "القاهرة، مصر"}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
