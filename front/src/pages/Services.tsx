import { useState, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Globe,
  Smartphone,
  Brain,
  Palette,
  Database,
  Shield,
  Cloud,
  BarChart,
  Megaphone,
  ArrowLeft,
  CheckCircle,
  Loader2,
  LayoutGrid
} from "lucide-react";

// Map icon names to Lucide components
const iconMap: Record<string, any> = {
  Globe,
  Smartphone,
  Brain,
  Palette,
  Database,
  Shield,
  Cloud,
  BarChart,
  Megaphone,
  LayoutGrid
};

const Services = () => {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await fetch('https://metacodecx.com/api/services');
        const data = await response.json();
        if (data.success) {
          setServices(data.data);
        }
      } catch (error) {
        console.error("Error fetching services:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background" dir="rtl">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
        <span className="mr-3 text-lg font-medium text-foreground">جاري تحميل الخدمات...</span>
      </div>
    );
  }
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
                خدماتنا
              </h1>
              <p className="text-xl text-primary-foreground/70 max-w-2xl mx-auto">
                نقدم مجموعة شاملة من الخدمات التقنية لتلبية جميع احتياجات عملك الرقمية
              </p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {services.map((service, index) => {
                const Icon = iconMap[service.icon] || LayoutGrid;
                let features = [];
                if (service.features) {
                  try {
                    features = typeof service.features === 'string' ? JSON.parse(service.features) : service.features;
                  } catch (e) { features = []; }
                }

                return (
                  <div
                    key={index}
                    className="bg-card rounded-3xl p-8 border border-border shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-2 text-right"
                  >
                    <div className="flex items-start gap-6">
                      <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center shrink-0">
                        <Icon className="w-8 h-8 text-primary-foreground" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-foreground mb-4">{service.title}</h3>
                        <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                        <div className="grid grid-cols-2 gap-3">
                          {Array.isArray(features) && features.map((feature, idx) => (
                            <div key={idx} className="flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                              <span className="text-foreground text-sm">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                لم تجد ما تبحث عنه؟
              </h2>
              <p className="text-xl text-muted-foreground mb-10">
                تواصل معنا وأخبرنا عن احتياجاتك، وسنقدم لك الحل المناسب.
              </p>
              <Button asChild size="xl" className="gap-2">
                <Link to="/contact">
                  تواصل معنا الآن
                  <ArrowLeft size={20} />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Services;
