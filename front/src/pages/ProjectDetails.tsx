import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ArrowRight, Loader2, ExternalLink, Calendar, Tag } from "lucide-react";

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://metacodecx.com';

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  content?: string;
  technologies: string[];
  image_url?: string;
  details_url?: string;
  color?: string;
  created_at: string;
}

const ProjectDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      fetchProject(id);
    }
  }, [id]);

  const fetchProject = async (projectId: string) => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/api/portfolio/${projectId}`);

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('المشروع غير موجود');
        }
        throw new Error('فشل في جلب بيانات المشروع');
      }

      const data = await response.json();
      if (data.success) {
        setProject(data.data);
      } else {
        throw new Error(data.message || 'فشل في جلب بيانات المشروع');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'حدث خطأ غير متوقع');
    } finally {
      setLoading(false);
    }
  };

  const getProjectColor = (color?: string) => {
    return color || "from-blue-500 to-cyan-500";
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-EG', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen" dir="rtl">
        <Navbar />
        <main className="pt-20">
          <div className="flex flex-col items-center justify-center py-24">
            <Loader2 className="w-8 h-8 animate-spin text-primary mb-4" />
            <p className="text-muted-foreground">جاري تحميل المشروع...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="min-h-screen" dir="rtl">
        <Navbar />
        <main className="pt-20">
          <div className="container mx-auto px-4 py-24">
            <div className="max-w-2xl mx-auto text-center">
              <div className="text-red-500 mb-4">
                <p className="text-xl font-medium">{error || 'المشروع غير موجود'}</p>
              </div>
              <button
                onClick={() => navigate('/portfolio')}
                className="px-6 py-3 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors inline-flex items-center gap-2"
              >
                <ArrowRight size={18} />
                العودة لمعرض الأعمال
              </button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const projectColor = getProjectColor(project.color);

  return (
    <div className="min-h-screen" dir="rtl">
      <Navbar />
      <main className="pt-20">
        {/* Hero Section with Project Image */}
        <section className={`relative py-24 bg-gradient-to-br ${projectColor} overflow-hidden`}>
          <div className="absolute inset-0 bg-foreground/10" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto">
              {/* Breadcrumb */}
              <nav className="mb-6">
                <ol className="flex items-center gap-2 text-primary-foreground/70 text-sm">
                  <li>
                    <Link to="/" className="hover:text-primary-foreground transition-colors">الرئيسية</Link>
                  </li>
                  <li>/</li>
                  <li>
                    <Link to="/portfolio" className="hover:text-primary-foreground transition-colors">معرض الأعمال</Link>
                  </li>
                  <li>/</li>
                  <li className="text-primary-foreground">{project.title}</li>
                </ol>
              </nav>

              {/* Category Badge */}
              <div className="mb-4">
                <span className="px-4 py-1.5 rounded-full bg-background/20 text-primary-foreground text-sm backdrop-blur-sm inline-flex items-center gap-2">
                  <Tag size={14} />
                  {project.category}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
                {project.title}
              </h1>

              {/* Description */}
              <p className="text-xl text-primary-foreground/80 max-w-2xl">
                {project.description}
              </p>

              {/* Date */}
              <div className="mt-6 flex items-center gap-2 text-primary-foreground/70">
                <Calendar size={16} />
                <span>{formatDate(project.created_at)}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Project Content */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="lg:col-span-2">
                  {/* Project Image */}
                  {project.image_url && (
                    <div className="mb-8 rounded-2xl overflow-hidden shadow-lg">
                      <img
                        src={project.image_url.startsWith('http') ? project.image_url : `${API_BASE_URL}${project.image_url}`}
                        alt={project.title}
                        className="w-full h-auto object-cover"
                        onError={(e) => {
                          console.error('Failed to load image:', project.image_url);
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    </div>
                  )}

                  {/* Content */}
                  {project.content ? (
                    <div className="prose prose-lg max-w-none">
                      <div
                        className="text-foreground leading-relaxed whitespace-pre-wrap"
                        dangerouslySetInnerHTML={{ __html: project.content.replace(/\n/g, '<br/>') }}
                      />
                    </div>
                  ) : (
                    <div className="text-muted-foreground text-center py-8">
                      لا توجد تفاصيل إضافية لهذا المشروع
                    </div>
                  )}
                </div>

                {/* Sidebar */}
                <div className="lg:col-span-1">
                  <div className="bg-muted rounded-2xl p-6 sticky top-24">
                    {/* Technologies */}
                    <h3 className="font-bold text-lg mb-4">التقنيات المستخدمة</h3>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="px-3 py-1.5 rounded-full bg-background text-foreground text-sm border border-border"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* External Link */}
                    {project.details_url && (
                      <div className="mb-6">
                        <h3 className="font-bold text-lg mb-3">رابط المشروع</h3>
                        <a
                          href={project.details_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-primary hover:gap-3 transition-all"
                        >
                          {project.details_url}
                          <ExternalLink size={16} />
                        </a>
                      </div>
                    )}

                    {/* Back Button */}
                    <Link
                      to="/portfolio"
                      className="w-full py-3 px-4 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 transition-colors inline-flex items-center justify-center gap-2"
                    >
                      <ArrowRight size={18} />
                      العودة لمعرض الأعمال
                    </Link>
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

export default ProjectDetails;
