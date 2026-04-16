import { useState, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Briefcase, ChevronLeft, Loader2, Building2 } from "lucide-react";
import { Link } from "react-router-dom";

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://metacodecx.com';

interface Job {
  id: number;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  description: string;
  requirements?: string;
  responsibilities?: string;
  benefits?: string;
}

const benefits = [
  { icon: "💰", title: "راتب تنافسي", description: "رواتب ممتازة تتناسب مع خبرتك ومهاراتك" },
  { icon: "🏠", title: "العمل المرن", description: "إمكانية العمل عن بُعد أو من المكتب" },
  { icon: "📚", title: "التطوير المستمر", description: "دورات تدريبية وشهادات مهنية" },
  { icon: "🏥", title: "تأمين صحي", description: "تأمين صحي شامل لك ولعائلتك" },
  { icon: "🌴", title: "إجازات مدفوعة", description: "إجازات سنوية سخية" },
  { icon: "🎉", title: "بيئة عمل ممتعة", description: "فريق شاب ومحترف وبيئة عمل إيجابية" },
];

const Careers = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/api/jobs`);

      if (!response.ok) {
        throw new Error('فشل في جلب الوظائف');
      }

      const data = await response.json();
      if (data.success) {
        // Filter only active jobs
        setJobs(data.data.filter((job: Job) => job.status === 'active'));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'حدث خطأ غير متوقع');
    } finally {
      setLoading(false);
    }
  };

  const formatList = (text?: string) => {
    if (!text) return [];
    return text.split('\n').filter(item => item.trim());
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
                انضم لفريقنا
              </h1>
              <p className="text-xl text-primary-foreground/70 max-w-2xl mx-auto">
                نبحث عن أشخاص موهوبين وشغوفين بالتكنولوجيا للانضمام إلى رحلتنا
              </p>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-foreground text-center mb-12">لماذا تعمل معنا؟</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="bg-card rounded-2xl p-6 border border-border text-center hover:shadow-card transition-shadow"
                >
                  <div className="text-3xl mb-3">{benefit.icon}</div>
                  <h3 className="font-bold text-foreground mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground text-sm">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Job Listings */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">الوظائف المتاحة</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
                الفرص الوظيفية الحالية
              </h2>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="flex flex-col items-center justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-primary mb-4" />
                <p className="text-muted-foreground">جاري تحميل الوظائف...</p>
              </div>
            )}

            {/* Error State */}
            {error && !loading && (
              <div className="text-center py-12">
                <p className="text-red-500 mb-4">{error}</p>
                <Button onClick={fetchJobs} variant="outline">
                  إعادة المحاولة
                </Button>
              </div>
            )}

            {/* Jobs List */}
            {!loading && !error && (
              <>
                {jobs.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground text-lg">لا توجد وظائف متاحة حالياً</p>
                    <p className="text-muted-foreground mt-2">
                      تفقد مرة أخرى قريباً أو أرسل طلب مفتوح
                    </p>
                  </div>
                ) : (
                  <div className="max-w-4xl mx-auto space-y-6">
                    {jobs.map((job) => (
                      <div
                        key={job.id}
                        className="bg-card rounded-2xl p-6 md:p-8 border border-border shadow-card hover:shadow-card-hover transition-all duration-300 hover:border-primary/50"
                      >
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-3 flex-wrap">
                              <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium flex items-center gap-1">
                                <Building2 size={14} />
                                {job.department}
                              </span>
                              <span className="px-3 py-1 rounded-full bg-muted text-muted-foreground text-sm flex items-center gap-1">
                                <Clock size={14} />
                                {job.type}
                              </span>
                            </div>
                            <h3 className="text-xl font-bold text-foreground mb-2">{job.title}</h3>
                            <p className="text-muted-foreground mb-4">{job.description}</p>

                            {/* Requirements */}
                            {job.requirements && (
                              <div className="mb-4">
                                <h4 className="font-semibold text-foreground mb-2">المتطلبات:</h4>
                                <ul className="list-disc list-inside text-muted-foreground text-sm space-y-1">
                                  {formatList(job.requirements).slice(0, 3).map((req, idx) => (
                                    <li key={idx}>{req.replace(/^- /, '')}</li>
                                  ))}
                                  {formatList(job.requirements).length > 3 && (
                                    <li>والمزيد...</li>
                                  )}
                                </ul>
                              </div>
                            )}

                            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <MapPin size={16} />
                                {job.location}
                              </span>
                              <span className="flex items-center gap-1">
                                <Briefcase size={16} />
                                {job.experience}
                              </span>
                            </div>
                          </div>
                          <Button asChild className="gap-2 shrink-0 mt-4 md:mt-0">
                            <Link to="/contact">
                              قدّم الآن
                              <ChevronLeft size={16} />
                            </Link>
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            {/* Open Application */}
            <div className="max-w-4xl mx-auto mt-16 text-center">
              <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-3xl p-8 md:p-12 border border-primary/20">
                <h3 className="text-2xl font-bold text-foreground mb-4">لم تجد الوظيفة المناسبة؟</h3>
                <p className="text-muted-foreground mb-6">
                  أرسل سيرتك الذاتية وسنتواصل معك عند توفر فرصة مناسبة لك
                </p>
                <Button asChild size="lg" variant="outline" className="gap-2">
                  <Link to="/contact">
                    إرسال طلب مفتوح
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Careers;
