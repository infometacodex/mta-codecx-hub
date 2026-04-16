import { useState, useEffect } from "react";
import {
    Settings as SettingsIcon,
    Save,
    Facebook,
    Twitter,
    Linkedin,
    Instagram,
    Mail,
    Phone,
    MapPin,
    Globe,
    FileText
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import DashboardLayout from "@/components/layout/DashboardLayout";

interface SettingsData {
    site_name: string;
    footer_description_ar: string;
    address_ar: string;
    phone: string;
    email: string;
    facebook_url: string;
    twitter_url: string;
    linkedin_url: string;
    instagram_url: string;
}

const SettingsPage = () => {
    const [formData, setFormData] = useState<SettingsData>({
        site_name: "",
        footer_description_ar: "",
        address_ar: "",
        phone: "",
        email: "",
        facebook_url: "",
        twitter_url: "",
        linkedin_url: "",
        instagram_url: "",
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const response = await fetch('https://metacodecx.com/api/settings');
                const data = await response.json();
                if (data.success && data.data) {
                    setFormData(data.data);
                }
            } catch (error) {
                toast.error("حدث خطأ أثناء جلب الإعدادات");
            } finally {
                setLoading(false);
            }
        };

        fetchSettings();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('https://metacodecx.com/api/settings', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });
            const data = await response.json();
            if (data.success) {
                toast.success("تم حفظ الإعدادات بنجاح");
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error("حدث خطأ أثناء حفظ الإعدادات");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <DashboardLayout>
                <div className="min-h-[400px] flex items-center justify-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1e3a8a]"></div>
                </div>
            </DashboardLayout>
        );
    }

    return (
        <DashboardLayout>
            <div className="space-y-6 animate-fade-in" dir="rtl">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 font-arabic">الإعدادات</h1>
                        <p className="text-slate-500 font-arabic mt-1">إدارة معلومات الموقع وبيانات التواصل</p>
                    </div>
                    <Button
                        onClick={handleSubmit}
                        className="bg-[#1e3a8a] hover:bg-[#1e40af] text-white gap-2 h-12 px-8 rounded-xl font-arabic shadow-lg shadow-blue-900/10"
                        disabled={saving}
                    >
                        <Save className="h-5 w-5" />
                        {saving ? "جاري الحفظ..." : "حفظ التغييرات"}
                    </Button>
                </div>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-12">
                    {/* General Info */}
                    <Card className="border-none shadow-sm rounded-3xl overflow-hidden p-2">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-xl font-arabic">
                                <Globe className="h-5 w-5 text-blue-600" />
                                المعلومات العامة
                            </CardTitle>
                            <CardDescription className="text-right font-arabic">الاسم والوصف الرئيسي للموقع</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label className="text-right block font-arabic">اسم الموقع</Label>
                                <Input
                                    value={formData.site_name}
                                    onChange={(e) => setFormData({ ...formData, site_name: e.target.value })}
                                    className="text-right h-11 bg-slate-50 border-none rounded-xl"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-right block font-arabic">وصف الفوتر (بالعربية)</Label>
                                <Textarea
                                    value={formData.footer_description_ar}
                                    onChange={(e) => setFormData({ ...formData, footer_description_ar: e.target.value })}
                                    className="text-right bg-slate-50 border-none rounded-xl min-h-[120px]"
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Contact Info */}
                    <Card className="border-none shadow-sm rounded-3xl overflow-hidden p-2">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-xl font-arabic">
                                <Phone className="h-5 w-5 text-green-600" />
                                بيانات التواصل
                            </CardTitle>
                            <CardDescription className="text-right font-arabic">العنوان، الهاتف، والبريد الإلكتروني</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label className="text-right block font-arabic">العنوان (بالعربية)</Label>
                                <div className="relative">
                                    <MapPin className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                    <Input
                                        value={formData.address_ar}
                                        onChange={(e) => setFormData({ ...formData, address_ar: e.target.value })}
                                        className="text-right pr-10 h-11 bg-slate-50 border-none rounded-xl"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label className="text-right block font-arabic">رقم الهاتف</Label>
                                <div className="relative">
                                    <Phone className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                    <Input
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        className="text-right pr-10 h-11 bg-slate-50 border-none rounded-xl"
                                        dir="ltr"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label className="text-right block font-arabic">البريد الإلكتروني</Label>
                                <div className="relative">
                                    <Mail className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                    <Input
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="text-right pr-10 h-11 bg-slate-50 border-none rounded-xl"
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Social Links */}
                    <Card className="border-none shadow-sm rounded-3xl overflow-hidden p-2 lg:col-span-2">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-xl font-arabic">
                                <Facebook className="h-5 w-5 text-purple-600" />
                                روابط التواصل الاجتماعي
                            </CardTitle>
                            <CardDescription className="text-right font-arabic">روابط الحسابات الرسمية للموقع</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label className="text-right block font-arabic">فيسبوك (Facebook)</Label>
                                    <div className="relative">
                                        <Facebook className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                        <Input
                                            value={formData.facebook_url}
                                            onChange={(e) => setFormData({ ...formData, facebook_url: e.target.value })}
                                            placeholder="https://facebook.com/..."
                                            className="text-right pr-10 h-11 bg-slate-50 border-none rounded-xl"
                                            dir="ltr"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-right block font-arabic">تويتر (Twitter / X)</Label>
                                    <div className="relative">
                                        <Twitter className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                        <Input
                                            value={formData.twitter_url}
                                            onChange={(e) => setFormData({ ...formData, twitter_url: e.target.value })}
                                            placeholder="https://twitter.com/..."
                                            className="text-right pr-10 h-11 bg-slate-50 border-none rounded-xl"
                                            dir="ltr"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-right block font-arabic">لينكد إن (LinkedIn)</Label>
                                    <div className="relative">
                                        <Linkedin className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                        <Input
                                            value={formData.linkedin_url}
                                            onChange={(e) => setFormData({ ...formData, linkedin_url: e.target.value })}
                                            placeholder="https://linkedin.com/in/..."
                                            className="text-right pr-10 h-11 bg-slate-50 border-none rounded-xl"
                                            dir="ltr"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-right block font-arabic">إنستغرام (Instagram)</Label>
                                    <div className="relative">
                                        <Instagram className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                        <Input
                                            value={formData.instagram_url}
                                            onChange={(e) => setFormData({ ...formData, instagram_url: e.target.value })}
                                            placeholder="https://instagram.com/..."
                                            className="text-right pr-10 h-11 bg-slate-50 border-none rounded-xl"
                                            dir="ltr"
                                        />
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </form>
            </div>
        </DashboardLayout>
    );
};

export default SettingsPage;
