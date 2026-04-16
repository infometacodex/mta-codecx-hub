import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { CheckCircle, ArrowLeft, Users, Target, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
    "فريق من المطورين المحترفين ذوي الخبرة العالية",
    "استخدام أحدث التقنيات والأدوات البرمجية",
    "دعم فني متواصل على مدار الساعة",
    "التزام تام بالجودة والمواعيد المحددة",
];

const AboutPreview = () => {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAbout = async () => {
            try {
                const response = await fetch('https://metacodecx.com/api/about');
                const resData = await response.json();
                if (resData.success) {
                    setData(resData.data);
                }
            } catch (error) {
                console.error("Error fetching about data:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchAbout();
    }, []);

    const { content } = data || {};

    const stats = [
        { icon: Users, value: content?.stats_clients || "+50", label: "عميل راضٍ" },
        { icon: Target, value: content?.stats_projects || "+100", label: "مشروع مكتمل" },
        { icon: Award, value: content?.stats_employees || "+10", label: "موظف" },
    ];
    return (
        <section className="py-24 bg-muted/30 relative overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Content */}
                    <div className="order-2 lg:order-1">
                        <span className="text-primary font-semibold text-sm uppercase tracking-wider">من نحن</span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
                            {content?.story_title || "شريكك الموثوق في رحلة التحول الرقمي"}
                        </h2>
                        <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                            {content?.hero_subtitle || "MTA Codecx هي شركة مصرية رائدة في مجال تطوير البرمجيات والحلول الذكية. نحن نؤمن بأن التكنولوجيا يمكن أن تحدث فرقاً حقيقياً في نجاح الأعمال، ولذلك نسعى دائماً لتقديم حلول مبتكرة ومخصصة تلبي احتياجات عملائنا."}
                        </p>

                        {/* Features List */}
                        <ul className="space-y-4 mb-10">
                            {features.map((feature, index) => (
                                <li key={index} className="flex items-center gap-3">
                                    <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                                    <span className="text-foreground">{feature}</span>
                                </li>
                            ))}
                        </ul>

                        <Button asChild size="lg" className="gap-2">
                            <Link to="/about">
                                اكتشف المزيد عنا
                                <ArrowLeft size={18} />
                            </Link>
                        </Button>
                    </div>

                    {/* Visual */}
                    <div className="order-1 lg:order-2 relative">
                        {/* Main Card */}
                        <div className="relative bg-card rounded-3xl p-8 shadow-card border border-border">
                            {/* Decorative elements */}
                            <div className="absolute -top-4 -right-4 w-20 h-20 gradient-primary rounded-2xl opacity-20 blur-xl" />
                            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-accent/20 rounded-full blur-2xl" />

                            {/* Stats */}
                            <div className="relative z-10 space-y-8">
                                {stats.map((stat, index) => (
                                    <div key={index} className="flex items-center gap-6 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors">
                                        <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center shrink-0">
                                            <stat.icon className="w-7 h-7 text-primary-foreground" />
                                        </div>
                                        <div>
                                            <div className="text-3xl font-bold text-foreground">{stat.value}</div>
                                            <div className="text-muted-foreground">{stat.label}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Floating Badge */}
                        <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground px-6 py-3 rounded-xl shadow-glow font-bold">
                            🇪🇬 صنع في مصر
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutPreview;
