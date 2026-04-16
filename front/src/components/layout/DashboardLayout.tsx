import { useState, ReactNode } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
    Users,
    LayoutGrid,
    FileText,
    Briefcase,
    Mail,
    Settings,
    LogOut,
    ChevronLeft,
    Menu,
    X,
    User as UserIcon,
    MessageSquare,
    Building2,
    FolderOpen,
    Code,
    MessageCircle
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface DashboardLayoutProps {
    children: ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
    const { user, logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    const menuItems = [
        { title: "لوحة التحكم", icon: LayoutGrid, path: "/dashboard" },
        { title: "المستخدمين", icon: Users, path: "/dashboard/users" },
        { title: "الخدمات", icon: LayoutGrid, path: "/dashboard/services" },
        { title: "آراء العملاء", icon: MessageSquare, path: "/dashboard/testimonials" },
        { title: "شركاء النجاح", icon: Building2, path: "/dashboard/partners" },
        { title: "المشاريع", icon: Code, path: "/dashboard/portfolio" },
        { title: "الأقسام", icon: FolderOpen, path: "/dashboard/categories" },
        { title: "التوظيف", icon: Briefcase, path: "/dashboard/jobs" },
        { title: "رسائل التواصل", icon: MessageCircle, path: "/dashboard/messages" },
        { title: "من نحن", icon: FileText, path: "/dashboard/about" },
        { title: "الإعدادات", icon: Settings, path: "/dashboard/settings" },
    ];

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <div className="min-h-screen bg-[#f8fafc] flex font-arabic" dir="rtl">
            {/* Sidebar Overlay for Mobile */}
            {!isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/20 z-40 lg:hidden"
                    onClick={() => setIsSidebarOpen(true)}
                />
            )}

            {/* Sidebar */}
            <aside className={cn(
                "fixed inset-y-0 right-0 z-50 w-72 bg-white border-l border-slate-200 transition-transform duration-300 lg:translate-x-0 lg:static lg:inset-0",
                !isSidebarOpen && "translate-x-full lg:translate-x-0"
            )}>
                <div className="flex flex-col h-full">
                    {/* Sidebar Header */}
                    <div className="h-20 flex items-center px-6 border-b border-slate-100">
                        <span className="text-2xl font-bold text-[#0f172a] tracking-tight">MTA Codecx</span>
                    </div>

                    {/* Sidebar Nav */}
                    <nav className="flex-1 overflow-y-auto p-4 space-y-2">
                        {menuItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={cn(
                                    "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium",
                                    location.pathname === item.path
                                        ? "bg-[#1e3a8a] text-white shadow-lg shadow-blue-900/10"
                                        : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                                )}
                            >
                                <item.icon className="h-5 w-5" />
                                <span>{item.title}</span>
                            </Link>
                        ))}
                    </nav>

                    {/* Sidebar Footer */}
                    <div className="p-4 border-t border-slate-100">
                        <Button
                            variant="ghost"
                            className="w-full justify-start gap-3 text-red-500 hover:text-red-600 hover:bg-red-50 rounded-xl px-4 py-3"
                            onClick={handleLogout}
                        >
                            <LogOut className="h-5 w-5" />
                            <span>تسجيل الخروج</span>
                        </Button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Top Header */}
                <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0">
                    <div className="flex items-center gap-4">
                        <button
                            className="lg:hidden p-2 hover:bg-slate-100 rounded-lg text-slate-500"
                            onClick={() => setIsSidebarOpen(false)}
                        >
                            <Menu className="h-6 w-6" />
                        </button>
                        <h2 className="text-xl font-bold text-slate-900">
                            {menuItems.find(item => item.path === location.pathname)?.title || "لوحة التحكم"}
                        </h2>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="text-left">
                            <p className="text-sm font-bold text-slate-900 leading-tight">{user?.username || 'مدير النظام'}</p>
                            <p className="text-xs text-slate-500">{user?.role === 'admin' ? 'مدير' : 'مستخدم'}</p>
                        </div>
                        <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200 text-slate-600">
                            <UserIcon className="h-5 w-5" />
                        </div>
                    </div>
                </header>

                {/* Content Area */}
                <main className="flex-1 overflow-y-auto p-6 scroll-smooth">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
