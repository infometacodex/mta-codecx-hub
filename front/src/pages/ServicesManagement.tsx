import { useState, useEffect } from "react";
import {
    Briefcase,
    Plus,
    Search,
    Pencil,
    Trash2,
    Globe,
    Smartphone,
    Brain,
    Palette,
    Database,
    Shield,
    LayoutGrid
} from "lucide-react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import DashboardLayout from "@/components/layout/DashboardLayout";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const iconMap: Record<string, any> = {
    Globe,
    Smartphone,
    Brain,
    Palette,
    Database,
    Shield,
    LayoutGrid
};

interface ServiceData {
    id: number;
    title: string;
    description: string;
    icon: string;
    features: string | string[]; // Can be JSON string from DB or array
    full_content: string;
    created_at: string;
}

const ServicesManagement = () => {
    const [services, setServices] = useState<ServiceData[]>([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [editingService, setEditingService] = useState<ServiceData | null>(null);

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        icon: "Globe",
        features: "", // Comma-separated for input
        full_content: ""
    });

    const fetchServices = async () => {
        try {
            const response = await fetch('https://metacodecx.com/api/services');
            const data = await response.json();
            if (data.success) {
                setServices(data.data);
            }
        } catch (error) {
            toast.error("حدث خطأ أثناء جلب الخدمات");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchServices();
    }, []);

    const handleAddService = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const payload = {
                ...formData,
                features: formData.features.split(',').map(f => f.trim()).filter(f => f !== "")
            };
            const response = await fetch('https://metacodecx.com/api/services', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(payload)
            });
            const data = await response.json();
            if (data.success) {
                toast.success("تم إضافة الخدمة بنجاح");
                setIsAddModalOpen(false);
                setFormData({ title: "", description: "", icon: "Globe", features: "", full_content: "" });
                fetchServices();
            }
        } catch (error) {
            toast.error("حدث خطأ أثناء الإضافة");
        }
    };

    const handleEditClick = (service: ServiceData) => {
        let featuresStr = "";
        if (service.features) {
            try {
                const parsed = typeof service.features === 'string' ? JSON.parse(service.features) : service.features;
                featuresStr = Array.isArray(parsed) ? parsed.join(', ') : "";
            } catch (e) {
                featuresStr = "";
            }
        }
        setEditingService(service);
        setFormData({
            title: service.title,
            description: service.description,
            icon: service.icon,
            features: featuresStr,
            full_content: service.full_content || ""
        });
        setIsEditModalOpen(true);
    };

    const handleUpdateService = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingService) return;
        try {
            const token = localStorage.getItem('token');
            const payload = {
                ...formData,
                features: formData.features.split(',').map(f => f.trim()).filter(f => f !== "")
            };
            const response = await fetch(`https://metacodecx.com/api/services/${editingService.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(payload)
            });
            const data = await response.json();
            if (data.success) {
                toast.success("تم تحديث الخدمة بنجاح");
                setIsEditModalOpen(false);
                fetchServices();
            }
        } catch (error) {
            toast.error("حدث خطأ أثناء التحديث");
        }
    };

    const handleDeleteService = async (id: number) => {
        if (!confirm("هل أنت متأكد من حذف هذه الخدمة؟")) return;
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`https://metacodecx.com/api/services/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await response.json();
            if (data.success) {
                toast.success("تم حذف الخدمة");
                fetchServices();
            }
        } catch (error) {
            toast.error("حدث خطأ أثناء الحذف");
        }
    };

    const filteredServices = services.filter(s =>
        s.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <DashboardLayout>
            <div className="space-y-6 animate-fade-in" dir="rtl">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 font-arabic">إدارة الخدمات</h1>
                        <p className="text-slate-500 font-arabic mt-1">إضافة وتعديل الخدمات المعروضة في الموقع</p>
                    </div>

                    <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
                        <DialogTrigger asChild>
                            <Button className="bg-[#1e3a8a] hover:bg-[#1e40af] text-white gap-2 h-12 px-6 rounded-xl font-arabic shadow-lg shadow-blue-900/10">
                                <Plus className="h-5 w-5" />
                                إضافة خدمة
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[500px] font-arabic" dir="rtl">
                            <DialogHeader>
                                <DialogTitle className="text-right">إضافة خدمة جديدة</DialogTitle>
                            </DialogHeader>
                            <form onSubmit={handleAddService} className="space-y-4 pt-4">
                                <div className="space-y-2">
                                    <Label className="text-right block">عنوان الخدمة</Label>
                                    <Input
                                        value={formData.title}
                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                        required
                                        className="text-right"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-right block">وصف الخدمة</Label>
                                    <Textarea
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        required
                                        className="text-right min-h-[100px]"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-right block">المميزات (فصل بفاصلة)</Label>
                                    <Input
                                        value={formData.features}
                                        onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                                        placeholder="مثال: أداء عالي, تصميم متجاوب, SEO محسّن"
                                        className="text-right"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-right block">المحتوى التفصيلي</Label>
                                    <Textarea
                                        value={formData.full_content}
                                        onChange={(e) => setFormData({ ...formData, full_content: e.target.value })}
                                        className="text-right min-h-[150px]"
                                        placeholder="اكتب المحتوى الكامل للخدمة هنا..."
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-right block">الأيقونة</Label>
                                    <Select value={formData.icon} onValueChange={(val) => setFormData({ ...formData, icon: val })}>
                                        <SelectTrigger className="text-right">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {Object.keys(iconMap).map(iconName => {
                                                const Icon = iconMap[iconName];
                                                return (
                                                    <SelectItem key={iconName} value={iconName}>
                                                        <div className="flex items-center gap-2">
                                                            <Icon className="h-4 w-4" />
                                                            <span>{iconName}</span>
                                                        </div>
                                                    </SelectItem>
                                                );
                                            })}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <DialogFooter className="mt-6 flex-row-reverse gap-2">
                                    <Button type="submit" className="bg-[#1e3a8a] text-white flex-1">حفظ</Button>
                                    <Button type="button" variant="outline" onClick={() => setIsAddModalOpen(false)} className="flex-1">إلغاء</Button>
                                </DialogFooter>
                            </form>
                        </DialogContent>
                    </Dialog>
                </div>

                {/* Edit Dialog */}
                <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
                    <DialogContent className="sm:max-w-[500px] font-arabic" dir="rtl">
                        <DialogHeader>
                            <DialogTitle className="text-right">تعديل الخدمة</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleUpdateService} className="space-y-4 pt-4">
                            <div className="space-y-2">
                                <Label className="text-right block">عنوان الخدمة</Label>
                                <Input
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    required
                                    className="text-right"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-right block">وصف الخدمة</Label>
                                <Textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    required
                                    className="text-right min-h-[100px]"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-right block">المميزات (فصل بفاصلة)</Label>
                                <Input
                                    value={formData.features}
                                    onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                                    className="text-right"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-right block">المحتوى التفصيلي</Label>
                                <Textarea
                                    value={formData.full_content}
                                    onChange={(e) => setFormData({ ...formData, full_content: e.target.value })}
                                    className="text-right min-h-[150px]"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-right block">الأيقونة</Label>
                                <Select value={formData.icon} onValueChange={(val) => setFormData({ ...formData, icon: val })}>
                                    <SelectTrigger className="text-right">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {Object.keys(iconMap).map(iconName => {
                                            const Icon = iconMap[iconName];
                                            return (
                                                <SelectItem key={iconName} value={iconName}>
                                                    <div className="flex items-center gap-2">
                                                        <Icon className="h-4 w-4" />
                                                        <span>{iconName}</span>
                                                    </div>
                                                </SelectItem>
                                            );
                                        })}
                                    </SelectContent>
                                </Select>
                            </div>
                            <DialogFooter className="mt-6 flex-row-reverse gap-2">
                                <Button type="submit" className="bg-[#1e3a8a] text-white flex-1">تحديث</Button>
                                <Button type="button" variant="outline" onClick={() => setIsEditModalOpen(false)} className="flex-1">إلغاء</Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>

                <Card className="border-none shadow-sm rounded-3xl overflow-hidden">
                    <CardHeader className="pb-0 pt-6 px-6">
                        <div className="relative">
                            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            <Input
                                placeholder="البحث عن خدمة..."
                                className="pr-10 h-11 bg-slate-50 border-none rounded-xl"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </CardHeader>
                    <CardContent className="p-0 mt-4">
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader className="bg-slate-50/50">
                                    <TableRow>
                                        <TableHead className="text-right font-arabic py-4 pr-6">الخدمة</TableHead>
                                        <TableHead className="text-right font-arabic py-4">الوصف</TableHead>
                                        <TableHead className="text-left font-arabic py-4 pl-6">الإجراءات</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {loading ? (
                                        <TableRow>
                                            <TableCell colSpan={3} className="text-center py-20 text-blue-600">جاري التحميل...</TableCell>
                                        </TableRow>
                                    ) : filteredServices.length === 0 ? (
                                        <TableRow>
                                            <TableCell colSpan={3} className="text-center py-20 text-slate-400">لا يوجد خدمات</TableCell>
                                        </TableRow>
                                    ) : filteredServices.map((service) => {
                                        const Icon = iconMap[service.icon] || Globe;
                                        return (
                                            <TableRow key={service.id} className="hover:bg-slate-50/50 transition-colors">
                                                <TableCell className="py-4 pr-6 font-medium text-slate-900">
                                                    <div className="flex items-center gap-3">
                                                        <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                                                            <Icon className="h-5 w-5" />
                                                        </div>
                                                        {service.title}
                                                    </div>
                                                </TableCell>
                                                <TableCell className="py-4 text-slate-500 max-w-md truncate">
                                                    {service.description}
                                                </TableCell>
                                                <TableCell className="py-4 pl-6">
                                                    <div className="flex items-center justify-start gap-2">
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            className="h-8 w-8 text-slate-400 hover:text-blue-600 hover:bg-blue-50"
                                                            onClick={() => handleEditClick(service)}
                                                        >
                                                            <Pencil className="h-4 w-4" />
                                                        </Button>
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            className="h-8 w-8 text-slate-400 hover:text-red-600 hover:bg-red-50"
                                                            onClick={() => handleDeleteService(service.id)}
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        );
                                    })}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </DashboardLayout>
    );
};

export default ServicesManagement;
