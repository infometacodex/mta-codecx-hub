import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import logo from "@/assets/logo-mta.jpg";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const { login, user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const from = location.state?.from?.pathname || "/dashboard";

    useEffect(() => {
        if (user) {
            navigate(from, { replace: true });
        }
    }, [user, navigate, from]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const result = await login(email, password);
            if (result.success) {
                navigate(from, { replace: true });
            } else {
                setError(result.message || "فشل تسجيل الدخول. يرجى التأكد من بياناتك.");
            }
        } catch (err) {
            setError("حدث خطأ ما. يرجى المحاولة مرة أخرى.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-[#030014] relative overflow-hidden p-4" dir="rtl">
            {/* Background Decor */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 -left-1/4 w-1/2 h-1/2 bg-primary/20 rounded-full blur-[120px] animate-pulse-slow"></div>
                <div className="absolute bottom-0 -right-1/4 w-1/2 h-1/2 bg-accent/20 rounded-full blur-[120px] animate-pulse-slow"></div>
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
            </div>

            <div className="w-full max-w-[480px] z-10 animate-fade-in">
                <Card className="border border-white/10 bg-white/5 backdrop-blur-xl shadow-glow overflow-hidden">
                    <CardHeader className="pt-12 pb-6 flex flex-col items-center space-y-4">
                        <div className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
                            <Link to="/" className="relative flex items-center justify-center">
                                <img
                                    src={logo}
                                    alt="Logo"
                                    className="h-20 w-20 rounded-full object-cover border-2 border-white/20 shadow-xl"
                                />
                            </Link>
                        </div>

                        <div className="text-center space-y-2">
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary-foreground text-xs font-arabic mb-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                                شريكك في التحول الرقمي
                            </div>
                            <h1 className="text-3xl font-bold font-arabic text-white tracking-tight">
                                تسجيل الدخول
                            </h1>
                            <p className="text-white/60 font-arabic text-sm">
                                أدخل بياناتك للوصول إلى لوحة التحكم
                            </p>
                        </div>
                    </CardHeader>

                    <CardContent className="px-8 pb-12">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="email" className="text-right block font-arabic text-white/80 font-medium mr-1">
                                    البريد الإلكتروني
                                </Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="example@email.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="h-12 text-right font-arabic bg-white/5 border-white/10 text-white placeholder:text-white/20 focus:border-primary focus:ring-primary/50 transition-all"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="password" className="text-right block font-arabic text-white/80 font-medium mr-1">
                                    كلمة المرور
                                </Label>
                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    className="h-12 text-right font-arabic bg-white/5 border-white/10 text-white placeholder:text-white/20 focus:border-primary focus:ring-primary/50 transition-all"
                                />
                            </div>

                            {error && (
                                <div className="text-sm text-red-400 bg-red-400/10 p-3 rounded-lg border border-red-400/20 font-arabic text-right">
                                    {error}
                                </div>
                            )}

                            <Button
                                type="submit"
                                className="w-full h-12 gradient-primary hover:shadow-glow text-white font-arabic text-lg transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
                                disabled={loading}
                            >
                                {loading ? "جاري تسجيل الدخول..." : "تسجيل الدخول"}
                            </Button>

                            <div className="pt-6 text-center border-t border-white/5 space-y-4">
                                <Link
                                    to="/"
                                    className="text-white/40 hover:text-white font-arabic text-sm transition-colors block"
                                >
                                    العودة إلى الصفحة الرئيسية
                                </Link>
                                <div className="text-xs text-white/30 font-arabic">
                                    ليس لديك حساب؟ <Link to="/contact" className="text-primary hover:text-primary-foreground hover:underline transition-colors">تواصل معنا</Link>
                                </div>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default Login;
