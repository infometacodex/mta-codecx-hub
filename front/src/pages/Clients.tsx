import { useState, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Star, Loader2 } from "lucide-react";

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://metacodecx.com';

interface Partner {
  id: number;
  name: string;
  logo_url: string | null;
}

interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
}

interface Stats {
  partnersCount: number;
  testimonialsCount: number;
  avgRating: number;
  satisfaction: number;
}

const Clients = () => {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [stats, setStats] = useState<Stats>({
    partnersCount: 0,
    testimonialsCount: 0,
    avgRating: 0,
    satisfaction: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);

      // Fetch partners and testimonials in parallel
      const [partnersRes, testimonialsRes] = await Promise.all([
        fetch(`${API_BASE_URL}/api/partners`),
        fetch(`${API_BASE_URL}/api/testimonials`)
      ]);

      const partnersData = await partnersRes.json();
      const testimonialsData = await testimonialsRes.json();

      if (partnersData.success) {
        setPartners(partnersData.data || []);
      }

      if (testimonialsData.success) {
        const testimonialsList = testimonialsData.data || [];
        setTestimonials(testimonialsList);

        // Calculate stats
        const avgRating = testimonialsList.length > 0
          ? testimonialsList.reduce((sum: number, t: Testimonial) => sum + (t.rating || 5), 0) / testimonialsList.length
          : 0;

        const satisfaction = avgRating > 0 ? Math.round((avgRating / 5) * 100) : 0;

        setStats({
          partnersCount: partnersData.data?.length || 0,
          testimonialsCount: testimonialsList.length,
          avgRating,
          satisfaction
        });
      }
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('فشل في تحميل البيانات');
    } finally {
      setLoading(false);
    }
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  };

  const getColorClass = (name: string) => {
    const colors = [
      'bg-blue-500',
      'bg-green-500',
      'bg-purple-500',
      'bg-orange-500',
      'bg-pink-500',
      'bg-teal-500',
      'bg-indigo-500',
      'bg-red-500'
    ];
    const index = name.length % colors.length;
    return colors[index];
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
                عملاؤنا
              </h1>
              <p className="text-xl text-primary-foreground/70 max-w-2xl mx-auto">
                نفخر بثقة عملائنا الكرام ونسعى دائماً لتقديم أفضل ما لدينا لتحقيق رضاهم
              </p>
            </div>
          </div>
        </section>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-24">
            <Loader2 className="w-10 h-10 animate-spin text-primary mb-4" />
            <p className="text-muted-foreground">جاري تحميل البيانات...</p>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="text-center py-24">
            <p className="text-red-500 mb-4">{error}</p>
            <button
              onClick={fetchData}
              className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90"
            >
              إعادة المحاولة
            </button>
          </div>
        )}

        {/* Content */}
        {!loading && !error && (
          <>
            {/* Partners Section */}
            <section className="py-16 bg-muted/30">
              <div className="container mx-auto px-4">
                <h2 className="text-2xl font-bold text-foreground text-center mb-12">شركاء النجاح</h2>

                {partners.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    لا يوجد شركاء حالياً
                  </div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {partners.map((partner) => (
                      <div
                        key={partner.id}
                        className="bg-card rounded-2xl p-6 border border-border shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 text-center"
                      >
                        <div className="h-16 flex items-center justify-center mb-4">
                          {partner.logo_url ? (
                            <img
                              src={partner.logo_url.startsWith('http')
                                ? partner.logo_url
                                : `${API_BASE_URL}${partner.logo_url.startsWith('/') ? '' : '/'}${partner.logo_url}`}
                              alt={partner.name}
                              className="h-full w-auto max-w-[120px] object-contain"
                            />
                          ) : (
                            <div className={`w-14 h-14 rounded-xl ${getColorClass(partner.name)} flex items-center justify-center text-white font-bold text-xl shadow-lg`}>
                              {getInitials(partner.name)}
                            </div>
                          )}
                        </div>
                        <div className="font-semibold text-foreground text-sm line-clamp-2">{partner.name}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* Testimonials */}
            <section className="py-24 bg-background">
              <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-16">
                  <span className="text-primary font-semibold text-sm uppercase tracking-wider">آراء العملاء</span>
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
                    ماذا يقولون عنا
                  </h2>
                </div>

                {testimonials.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    لا توجد آراء حالياً
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial) => (
                      <div
                        key={testimonial.id}
                        className="bg-card rounded-2xl p-8 border border-border shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-2"
                      >
                        {/* Rating */}
                        <div className="flex gap-1 mb-4">
                          {Array.from({ length: Math.max(1, Math.min(5, testimonial.rating || 5)) }).map((_, i) => (
                            <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                          ))}
                        </div>

                        {/* Content */}
                        <p className="text-foreground mb-6 leading-relaxed">{testimonial.content}</p>

                        {/* Author */}
                        <div className="flex items-center gap-4 pt-4 border-t border-border">
                          <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
                            {testimonial.name?.charAt(0) || "A"}
                          </div>
                          <div>
                            <div className="font-bold text-foreground">{testimonial.name}</div>
                            <div className="text-muted-foreground text-sm">{testimonial.role}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* Stats */}
            <section className="py-16 gradient-primary">
              <div className="container mx-auto px-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                  <div>
                    <div className="text-4xl md:text-5xl font-bold text-primary-foreground mb-2">
                      +{stats.partnersCount}
                    </div>
                    <div className="text-primary-foreground/70">شريك</div>
                  </div>
                  <div>
                    <div className="text-4xl md:text-5xl font-bold text-primary-foreground mb-2">
                      {stats.satisfaction}%
                    </div>
                    <div className="text-primary-foreground/70">معدل الرضا</div>
                  </div>
                  <div>
                    <div className="text-4xl md:text-5xl font-bold text-primary-foreground mb-2">
                      +{stats.testimonialsCount}
                    </div>
                    <div className="text-primary-foreground/70">رأي عميل</div>
                  </div>
                  <div>
                    <div className="text-4xl md:text-5xl font-bold text-primary-foreground mb-2">
                      {stats.avgRating.toFixed(1)}/5
                    </div>
                    <div className="text-primary-foreground/70">متوسط التقييم</div>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Clients;
