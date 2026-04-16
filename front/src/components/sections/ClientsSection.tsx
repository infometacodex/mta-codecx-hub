import { useState, useEffect } from "react";
import { Star } from "lucide-react";

// Fallback testimonials data
const FALLBACK_TESTIMONIALS = [
  {
    id: 1,
    name: "أحمد محمد",
    role: "مدير شركة التجارة الإلكترونية",
    content: "فريق MTA Codecx قدم لنا منصة تجارة إلكترونية متكاملة ساهمت في مضاعفة مبيعاتنا خلال 6 أشهر فقط. احترافية عالية والتزام تام بالمواعيد والميزانية.",
    rating: 5,
  },
  {
    id: 2,
    name: "سارة أحمد",
    role: "مؤسسة تطبيق توصيل",
    content: "تعاون رائع منذ البداية! فهموا رؤيتنا وحولوها إلى تطبيق موبايل مذهل يخدم آلاف المستخدمين يومياً. أنصح بشدة بالتعامل معهم.",
    rating: 5,
  },
  {
    id: 3,
    name: "محمد علي",
    role: "مدير تقنية المعلومات",
    content: "الحلول الذكية التي قدموها لنا وفرت علينا ساعات من العمل اليدوي وقللت الأخطاء بنسبة 90%. فريق محترف ودعم فني ممتاز على مدار الساعة.",
    rating: 5,
  },
];

// Fallback partners data with emojis
const FALLBACK_PARTNERS = [
  { id: 1, name: "شركة التجارة الإلكترونية", logo: "🛒" },
  { id: 2, name: "مجموعة العقارات المتحدة", logo: "🏢" },
  { id: 3, name: "مستشفى النخبة الطبي", logo: "🏥" },
  { id: 4, name: "بنك الاستثمار العربي", logo: "🏦" },
  { id: 5, name: "شركة اللوجستيات السريعة", logo: "🚚" },
  { id: 6, name: "منصة التعليم الإلكتروني", logo: "📚" },
];

const ClientsSection = () => {
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [partners, setPartners] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [testimonialsRes, partnersRes] = await Promise.all([
          fetch('https://metacodecx.com/api/testimonials'),
          fetch('https://metacodecx.com/api/partners')
        ]);

        const testimonialsData = await testimonialsRes.json();
        const partnersData = await partnersRes.json();

        // Use fallback data if API returns empty or placeholder data
        if (testimonialsData.success && testimonialsData.data && testimonialsData.data.length > 0) {
          setTestimonials(testimonialsData.data);
        } else {
          setTestimonials(FALLBACK_TESTIMONIALS);
        }

        // Use API partners if available and valid, otherwise use fallback
        if (partnersData.success && partnersData.data && partnersData.data.length > 0) {
          // Show all partners that have a name (even if it's just numbers)
          const validPartners = partnersData.data.filter((p: any) => {
            const name = p.name || '';
            const trimmedName = name.trim();

            // Skip only if empty
            if (trimmedName.length === 0) return false;

            return true;
          });

          if (validPartners.length > 0) {
            setPartners(validPartners);
          } else {
            setPartners(FALLBACK_PARTNERS);
          }
        } else {
          setPartners(FALLBACK_PARTNERS);
        }
      } catch (error) {
        console.error('Error fetching data for ClientsSection:', error);
        // Use fallback data on error
        setTestimonials(FALLBACK_TESTIMONIALS);
        setPartners(FALLBACK_PARTNERS);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Function to get initials from name
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  };

  // Function to generate a consistent color based on name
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
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Image Preview Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-[80vw] max-h-[80vh] p-4">
            <img
              src={selectedImage}
              alt="Partner Logo"
              className="max-w-full max-h-[80vh] object-contain rounded-xl shadow-2xl"
            />
            <button
              className="absolute -top-10 right-0 text-white hover:text-gray-300 text-2xl font-bold"
              onClick={() => setSelectedImage(null)}
            >
              ✕
            </button>
          </div>
        </div>
      )}

      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">عملاؤنا</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
            ماذا يقول عملاؤنا عنا
          </h2>
          <p className="text-muted-foreground text-lg">
            نفخر بثقة عملائنا الكرام ونسعى دائماً لتقديم أفضل ما لدينا لتحقيق رضاهم التام.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading ? (
            <div className="col-span-full py-20 text-center text-primary italic">جاري تحميل الآراء...</div>
          ) : testimonials.length === 0 ? (
            <div className="col-span-full py-20 text-center text-muted-foreground">لا توجد آراء حالياً.</div>
          ) : testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-8 border border-border shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-2"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: testimonial.rating || 5 }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>

              {/* Content */}
              <p className="text-foreground mb-6 leading-relaxed">{testimonial.content}</p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
                  {testimonial.name?.charAt(0) || 'A'}
                </div>
                <div>
                  <div className="font-bold text-foreground">{testimonial.name}</div>
                  <div className="text-muted-foreground text-sm">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Partners Section */}
        <div className="mt-20 pt-12 border-t border-border">
          <div className="text-center mb-10">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">شركاؤنا</span>
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mt-2">
              نفخر بالعمل معهم
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {partners.map((partner, index) => (
              <div
                key={partner.id || index}
                className="group bg-card rounded-2xl p-6 border border-border shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2 text-center cursor-pointer"
                onClick={() => {
                  if (partner.logo_url) {
                    const url = partner.logo_url.startsWith('http')
                      ? partner.logo_url
                      : `https://metacodecx.com${partner.logo_url}`;
                    setSelectedImage(url);
                  }
                }}
              >
                {/* Logo Display */}
                <div className="h-16 flex items-center justify-center mb-4">
                  {partner.logo_url ? (
                    <img
                      src={partner.logo_url.startsWith('http') ? partner.logo_url : `https://metacodecx.com${partner.logo_url}`}
                      alt={partner.name}
                      className="h-full w-auto max-w-[120px] object-contain transition-all duration-300 grayscale group-hover:grayscale-0"
                    />
                  ) : partner.logo ? (
                    <span className="text-4xl">{partner.logo}</span>
                  ) : (
                    <div className={`w-14 h-14 rounded-xl ${getColorClass(partner.name)} flex items-center justify-center text-white font-bold text-xl shadow-lg`}>
                      {getInitials(partner.name)}
                    </div>
                  )}
                </div>

                {/* Partner Name */}
                <div className="font-semibold text-foreground text-sm line-clamp-2 min-h-[40px] flex items-center justify-center">
                  {partner.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;
