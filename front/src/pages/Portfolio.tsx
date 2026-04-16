import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ArrowLeft, ExternalLink, Loader2 } from "lucide-react";

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://metacodecx.com';

const categories = ["الكل", "تطبيقات الويب", "تطبيقات الموبايل", "الذكاء الاصطناعي", "أنظمة الإدارة"];

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  image_url?: string;
  details_url?: string;
  featured?: boolean;
  color?: string;
}

const Portfolio = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [categoriesList, setCategoriesList] = useState<string[]>(categories);
  const [activeCategory, setActiveCategory] = useState("الكل");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchProjects();
    fetchCategories();
  }, []);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/api/portfolio`);

      if (!response.ok) {
        throw new Error('فشل في جلب المشاريع');
      }

      const data = await response.json();
      if (data.success) {
        setProjects(data.data.projects);
      } else {
        throw new Error(data.message || 'فشل في جلب المشاريع');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'حدث خطأ غير متوقع');
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/portfolio/categories/list`);

      if (response.ok) {
        const data = await response.json();
        if (data.success && data.data.length > 0) {
          const dbCategories = data.data.map((cat: any) => cat.name);
          setCategoriesList(["الكل", ...dbCategories]);
        }
      }
    } catch (err) {
      console.error('Error fetching categories:', err);
      // Keep default categories if API fails
    }
  };

  const filteredProjects = projects.filter(
    (project) => activeCategory === "الكل" || project.category === activeCategory
  );

  const getProjectColor = (category: string, projectColor?: string) => {
    // Use the color from database if available
    if (projectColor) {
      return projectColor;
    }
    // Fallback to category-based colors
    const colorMap: { [key: string]: string } = {
      "تطبيقات الويب": "from-blue-500 to-cyan-500",
      "تطبيقات الموبايل": "from-orange-500 to-red-500",
      "الذكاء الاصطناعي": "from-purple-500 to-pink-500",
      "أنظمة الإدارة": "from-green-500 to-teal-500",
    };
    return colorMap[category] || "from-indigo-500 to-purple-500";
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
                معرض الأعمال
              </h1>
              <p className="text-xl text-primary-foreground/70 max-w-2xl mx-auto">
                استعرض نماذج من أعمالنا ومشاريعنا التي نفتخر بها
              </p>
            </div>
          </div>
        </section>

        {/* Filter */}
        <section className="py-8 bg-background border-b border-border sticky top-20 z-40">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-3">
              {categoriesList.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${activeCategory === category
                      ? "gradient-primary text-primary-foreground shadow-glow"
                      : "bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80"
                    }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Loading State */}
        {loading && (
          <section className="py-16 bg-background">
            <div className="container mx-auto px-4">
              <div className="flex flex-col items-center justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-primary mb-4" />
                <p className="text-muted-foreground">جاري تحميل المشاريع...</p>
              </div>
            </div>
          </section>
        )}

        {/* Error State */}
        {error && !loading && (
          <section className="py-16 bg-background">
            <div className="container mx-auto px-4">
              <div className="flex flex-col items-center justify-center py-12">
                <div className="text-red-500 text-center mb-4">
                  <p className="text-lg font-medium">حدث خطأ</p>
                  <p className="text-muted-foreground">{error}</p>
                </div>
                <button
                  onClick={fetchProjects}
                  className="px-6 py-2 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  إعادة المحاولة
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Projects Grid */}
        {!loading && !error && (
          <section className="py-16 bg-background">
            <div className="container mx-auto px-4">
              {filteredProjects.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-muted-foreground text-lg">لا توجد مشاريع في هذه الفئة حالياً</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredProjects.map((project) => (
                    <div
                      key={project.id}
                      className="group bg-card rounded-3xl overflow-hidden border border-border shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-2"
                    >
                      {/* Project Image */}
                      <div className={`h-48 bg-gradient-to-br ${getProjectColor(project.category, project.color)} relative`}>
                        {project.image_url ? (
                          <img
                            src={project.image_url.startsWith('http') ? project.image_url : `${API_BASE_URL}${project.image_url}`}
                            alt={project.title}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                              e.currentTarget.nextElementSibling?.classList.remove('hidden');
                            }}
                          />
                        ) : null}
                        <div className="absolute inset-0 bg-foreground/10" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-5xl opacity-30">💻</span>
                        </div>
                        <div className="absolute top-4 right-4">
                          <span className="px-3 py-1 rounded-full bg-background/20 text-primary-foreground text-sm backdrop-blur-sm">
                            {project.category}
                          </span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6">
                        <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-muted-foreground mb-4">{project.description}</p>

                        {/* Tech Stack */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {project.technologies.map((tech, index) => (
                            <span
                              key={index}
                              className="px-3 py-1 rounded-full bg-muted text-muted-foreground text-sm"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        {/* View Link */}
                        <Link
                          to={`/portfolio/${project.id}`}
                          className="flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
                        >
                          عرض التفاصيل
                          <ArrowLeft size={16} />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Portfolio;
