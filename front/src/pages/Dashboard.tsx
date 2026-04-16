import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";
import {
  Users,
  Briefcase,
  FolderOpen,
  Mail,
  Building2,
  Calendar,
  ArrowLeft,
  Activity,
  MessageCircle,
  Star,
  CheckCircle2,
  Clock,
  TrendingUp,
  FileText,
  Eye,
  Sparkles,
  Zap,
  BarChart3
} from "lucide-react";

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://metacodecx.com';

interface Stats {
  projects: number;
  jobs: number;
  partners: number;
  messages: number;
  testimonials: number;
  services: number;
}

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState<Stats>({
    projects: 0,
    jobs: 0,
    partners: 0,
    messages: 0,
    testimonials: 0,
    services: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('token');

      // Fetch all stats in parallel
      const endpoints = [
        { key: 'projects', url: `${API_BASE_URL}/api/portfolio` },
        { key: 'jobs', url: `${API_BASE_URL}/api/jobs` },
        { key: 'partners', url: `${API_BASE_URL}/api/partners` },
        { key: 'messages', url: `${API_BASE_URL}/api/contact` },
        { key: 'testimonials', url: `${API_BASE_URL}/api/testimonials` },
        { key: 'services', url: `${API_BASE_URL}/api/services` },
      ];

      const results = await Promise.all(
        endpoints.map(async ({ key, url }) => {
          try {
            const res = await fetch(url, {
              headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await res.json();
            return {
              key,
              count: data.success ? (data.data?.projects?.length || data.data?.length || 0) : 0
            };
          } catch {
            return { key, count: 0 };
          }
        })
      );

      const newStats: any = {};
      results.forEach(({ key, count }) => {
        newStats[key] = count;
      });

      setStats(newStats);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'المشاريع',
      value: stats.projects,
      icon: FolderOpen,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600',
      path: '/dashboard/portfolio'
    },
    {
      title: 'الوظائف',
      value: stats.jobs,
      icon: Briefcase,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600',
      path: '/dashboard/jobs'
    },
    {
      title: 'الشركاء',
      value: stats.partners,
      icon: Building2,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
      path: '/dashboard/partners'
    },
    {
      title: 'الرسائل',
      value: stats.messages,
      icon: Mail,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-600',
      path: '/dashboard/messages'
    },
    {
      title: 'الآراء',
      value: stats.testimonials,
      icon: Star,
      color: 'from-yellow-500 to-yellow-600',
      bgColor: 'bg-yellow-50',
      iconColor: 'text-yellow-600',
      path: '/dashboard/testimonials'
    },
    {
      title: 'الخدمات',
      value: stats.services,
      icon: Zap,
      color: 'from-indigo-500 to-indigo-600',
      bgColor: 'bg-indigo-50',
      iconColor: 'text-indigo-600',
      path: '/dashboard/services'
    },
  ];

  const quickActions = [
    {
      title: 'إضافة مشروع',
      icon: FolderOpen,
      color: 'bg-gradient-to-br from-purple-500 to-purple-600',
      description: 'أضف مشروع جديد',
      onClick: () => navigate('/dashboard/portfolio')
    },
    {
      title: 'إضافة وظيفة',
      icon: Briefcase,
      color: 'bg-gradient-to-br from-green-500 to-green-600',
      description: 'أضف فرصة عمل',
      onClick: () => navigate('/dashboard/jobs')
    },
    {
      title: 'إضافة شريك',
      icon: Building2,
      color: 'bg-gradient-to-br from-blue-500 to-blue-600',
      description: 'أضف شريك نجاح',
      onClick: () => navigate('/dashboard/partners')
    },
    {
      title: 'إضافة خدمة',
      icon: Zap,
      color: 'bg-gradient-to-br from-indigo-500 to-indigo-600',
      description: 'أضف خدمة جديدة',
      onClick: () => navigate('/dashboard/services')
    },
  ];

  const menuItems = [
    {
      title: 'إدارة المشاريع',
      icon: FolderOpen,
      gradient: 'from-purple-500 to-purple-600',
      description: 'إضافة وتعديل وحذف المشاريع',
      path: '/dashboard/portfolio',
      count: stats.projects
    },
    {
      title: 'إدارة الوظائف',
      icon: Briefcase,
      gradient: 'from-green-500 to-green-600',
      description: 'إدارة فرص العمل والتوظيف',
      path: '/dashboard/jobs',
      count: stats.jobs
    },
    {
      title: 'إدارة الشركاء',
      icon: Building2,
      gradient: 'from-blue-500 to-blue-600',
      description: 'إدارة شركاء النجاح',
      path: '/dashboard/partners',
      count: stats.partners
    },
    {
      title: 'إدارة الخدمات',
      icon: Zap,
      gradient: 'from-indigo-500 to-indigo-600',
      description: 'إدارة الخدمات المقدمة',
      path: '/dashboard/services',
      count: stats.services
    },
    {
      title: 'آراء العملاء',
      icon: Star,
      gradient: 'from-yellow-500 to-yellow-600',
      description: 'إدارة آراء العملاء',
      path: '/dashboard/testimonials',
      count: stats.testimonials
    },
    {
      title: 'رسائل التواصل',
      icon: Mail,
      gradient: 'from-orange-500 to-orange-600',
      description: 'عرض رسائل العملاء',
      path: '/dashboard/messages',
      count: stats.messages
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-[#1e3a8a] via-[#2563eb] to-[#3b82f6] rounded-2xl p-8 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-4 left-4 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-4 right-4 w-48 h-48 bg-white/5 rounded-full blur-3xl"></div>
          </div>

          <div className="relative z-10 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Sparkles className="h-8 w-8 text-yellow-300" />
                <h1 className="text-3xl font-bold">
                  مرحباً، {user?.username || 'admin'}!
                </h1>
              </div>
              <p className="text-white/80 text-lg">
                لوحة التحكم الرئيسية • إدارة كل محتوى موقعك من هنا
              </p>
              <p className="text-white/60 text-sm mt-2">
                آخر تسجيل دخول: {new Date().toLocaleDateString('ar-EG', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
            </div>
            <div className="hidden lg:block">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <BarChart3 className="h-20 w-20 text-white/50" />
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {statCards.map((stat, index) => (
            <Card
              key={index}
              className="hover:shadow-xl transition-all duration-300 cursor-pointer border-0 shadow-md"
              onClick={() => navigate(stat.path)}
            >
              <CardContent className="p-5">
                <div className="flex flex-col items-center text-center">
                  <div className={`h-14 w-14 ${stat.bgColor} rounded-2xl flex items-center justify-center mb-3`}>
                    <stat.icon className={`h-7 w-7 ${stat.iconColor}`} />
                  </div>
                  <p className="text-3xl font-bold text-slate-900 mb-1">
                    {loading ? '...' : stat.value}
                  </p>
                  <p className="text-sm text-slate-500 font-medium">{stat.title}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Zap className="h-5 w-5 text-yellow-500" />
              إجراءات سريعة
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, index) => (
              <Card
                key={index}
                className="hover:shadow-xl transition-all duration-300 cursor-pointer hover:-translate-y-2 border-0 shadow-md overflow-hidden group"
                onClick={action.onClick}
              >
                <CardContent className="p-0">
                  <div className={`${action.color} p-4`}>
                    <action.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-slate-900 mb-1">{action.title}</h3>
                    <p className="text-sm text-slate-500">{action.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Menu Items */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-blue-500" />
              أقسام الإدارة
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {menuItems.map((item, index) => (
              <Card
                key={index}
                className="hover:shadow-xl transition-all duration-300 cursor-pointer hover:-translate-y-2 border-0 shadow-md overflow-hidden group"
                onClick={() => navigate(item.path)}
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className={`h-16 w-16 bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center shrink-0 shadow-lg`}>
                      <item.icon className="h-8 w-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-slate-900">{item.title}</h3>
                        {!loading && item.count > 0 && (
                          <Badge className="bg-slate-100 text-slate-600">
                            {item.count}
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-slate-500">{item.description}</p>
                    </div>
                    <ArrowLeft className="h-5 w-5 text-slate-400 group-hover:text-blue-500 transition-colors" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Tips Card */}
          <Card className="border-0 shadow-md bg-gradient-to-br from-blue-50 to-indigo-50">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="h-14 w-14 bg-blue-100 rounded-2xl flex items-center justify-center shrink-0">
                  <Sparkles className="h-7 w-7 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">نصائح سريعة</h3>
                  <ul className="text-sm text-slate-600 space-y-2">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                      أضف مشاريع مميزة لجذب المزيد من العملاء
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                      حدّث الوظائف المتاحة بانتظام
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                      راجع رسائل العملاء يومياً
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Links */}
          <Card className="border-0 shadow-md">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="h-14 w-14 bg-green-100 rounded-2xl flex items-center justify-center shrink-0">
                  <Eye className="h-7 w-7 text-green-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-slate-900 mb-3">روابط سريعة</h3>
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="justify-start"
                      onClick={() => window.open('/', '_blank')}
                    >
                      <Eye className="h-4 w-4 ml-2" />
                      عرض الموقع
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="justify-start"
                      onClick={() => navigate('/dashboard/settings')}
                    >
                      <FileText className="h-4 w-4 ml-2" />
                      الإعدادات
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="justify-start"
                      onClick={() => navigate('/dashboard/users')}
                    >
                      <Users className="h-4 w-4 ml-2" />
                      المستخدمين
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="justify-start"
                      onClick={() => navigate('/dashboard/about')}
                    >
                      <FileText className="h-4 w-4 ml-2" />
                      من نحن
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
