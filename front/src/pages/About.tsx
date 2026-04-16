import { useState, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { CheckCircle, Users, Target, Award, Lightbulb, Heart, Loader2 } from "lucide-react";

// Map icon strings to components
const ICON_MAP: Record<string, any> = {
  Lightbulb,
  Heart,
  Users,
  Award,
  CheckCircle,
  Target
};

const About = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://metacodecx.com/api/about');
        const resData = await response.json();
        if (resData.success) {
          setData(resData.data);
        }
      } catch (error) {
        console.error('Error fetching about data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background" dir="rtl">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
        <span className="mr-3 text-lg font-medium text-foreground">جاري تحميل البيانات...</span>
      </div>
    );
  }

  const { content, values, milestones } = data || {};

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
                {content?.hero_title || "من نحن"}
              </h1>
              <p className="text-xl text-primary-foreground/70 max-w-2xl mx-auto">
                {content?.hero_subtitle || "شركة MTA Codecx هي شركة مصرية رائدة في مجال تطوير البرمجيات والحلول الذكية"}
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="text-right">
                <span className="text-primary font-semibold text-sm uppercase tracking-wider">قصتنا</span>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
                  {content?.story_title || "رحلة من الشغف والإبداع"}
                </h2>
                <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                  {content?.story_content_1}
                </p>
                <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                  {content?.story_content_2}
                </p>
                <div className="grid grid-cols-3 gap-6">
                  <div className="text-center p-4 rounded-xl bg-muted">
                    <div className="text-3xl font-bold text-primary">{content?.stats_projects || "+100"}</div>
                    <div className="text-muted-foreground text-sm">مشروع</div>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-muted">
                    <div className="text-3xl font-bold text-primary">{content?.stats_clients || "+50"}</div>
                    <div className="text-muted-foreground text-sm">عميل</div>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-muted">
                    <div className="text-3xl font-bold text-primary">{content?.stats_employees || "+30"}</div>
                    <div className="text-muted-foreground text-sm">موظف</div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl p-8 border border-primary/20">
                  <div className="space-y-6">
                    {milestones?.map((milestone: any, index: number) => (
                      <div key={index} className="flex gap-4 items-start text-right">
                        <div className="w-16 h-16 rounded-xl gradient-primary flex items-center justify-center text-primary-foreground font-bold shrink-0">
                          {milestone.year}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold text-foreground">{milestone.title}</h3>
                          <p className="text-muted-foreground text-sm">{milestone.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">قيمنا</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
                المبادئ التي تقودنا
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values?.map((value: any, index: number) => {
                const IconComponent = ICON_MAP[value.icon] || Lightbulb;
                return (
                  <div
                    key={index}
                    className="bg-card rounded-2xl p-8 border border-border shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-2 text-center"
                  >
                    <div className="w-16 h-16 rounded-xl gradient-primary flex items-center justify-center mx-auto mb-6">
                      <IconComponent className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-4">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="bg-gradient-to-br from-primary to-accent p-8 rounded-3xl text-primary-foreground text-right">
                <div className="w-14 h-14 rounded-xl bg-primary-foreground/20 flex items-center justify-center mb-6 mr-0 ml-auto">
                  <Target className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold mb-4">رسالتنا</h3>
                <p className="text-primary-foreground/80 leading-relaxed">
                  {content?.mission_text}
                </p>
              </div>
              <div className="bg-card border border-border p-8 rounded-3xl shadow-card text-right">
                <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-6 mr-0 ml-auto">
                  <Lightbulb className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">رؤيتنا</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {content?.vision_text}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
