import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Globe,
  Smartphone,
  Brain,
  Palette,
  Database,
  Shield,
  ArrowLeft,
  LayoutGrid
} from "lucide-react";
import { Button } from "@/components/ui/button";

const iconMap: Record<string, any> = {
  Globe,
  Smartphone,
  Brain,
  Palette,
  Database,
  Shield,
  LayoutGrid
};

const ServicesPreview = () => {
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
        console.error('Error fetching services:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-1 gradient-primary" />
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">خدماتنا</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
            حلول تقنية شاملة لنجاح أعمالك
          </h2>
          <p className="text-muted-foreground text-lg">
            نقدم مجموعة متكاملة من الخدمات التقنية المصممة خصيصاً لتلبية احتياجات عملك ومساعدتك على التميز في السوق الرقمي.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading ? (
            <div className="col-span-full py-20 text-center text-primary">جاري تحميل الخدمات...</div>
          ) : services.length === 0 ? (
            <div className="col-span-full py-20 text-center text-muted-foreground">لا توجد خدمات حالياً.</div>
          ) : services.slice(0, 6).map((service, index) => {
            const Icon = iconMap[service.icon] || Globe;
            return (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/50 shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-2"
              >
                <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-4">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Button asChild size="lg" className="gap-2">
            <Link to="/services">
              عرض جميع الخدمات
              <ArrowLeft size={18} />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;
