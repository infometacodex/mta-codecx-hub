import { useState, useEffect } from "react";
import {
    Users,
    Plus,
    Search,
    Pencil,
    Trash2,
    Star,
    MessageSquare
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

interface TestimonialData {
    id: number;
    name: string;
    role: string;
    content: string;
    rating: number;
    created_at: string;
}

const TestimonialsManagement = () => {
    const [testimonials, setTestimonials] = useState<TestimonialData[]>([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<TestimonialData | null>(null);

    const [formData, setFormData] = useState({
        name: "",
        role: "",
        content: "",
        rating: 5
    });

    const fetchTestimonials = async () => {
        try {
            const response = await fetch('https://metacodecx.com/api/testimonials');
            const data = await response.json();
            if (data.success) {
                setTestimonials(data.data);
            }
        } catch (error) {
            toast.error("حدث خطأ أثناء جلب الآراء");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTestimonials();
    }, []);

    const handleAdd = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('https://metacodecx.com/api/testimonials', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });
            const data = await response.json();
            if (data.success) {
                toast.success("تم إضافة الرأي بنجاح");
                setIsAddModalOpen(false);
                setFormData({ name: "", role: "", content: "", rating: 5 });
                fetchTestimonials();
            }
        } catch (error) {
            toast.error("حدث خطأ أثناء الإضافة");
        }
    };

    const handleEditClick = (item: TestimonialData) => {
        setEditingItem(item);
        setFormData({
            name: item.name,
            role: item.role,
            content: item.content,
            rating: item.rating
        });
        setIsEditModalOpen(true);
    };

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingItem) return;
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`https://metacodecx.com/api/testimonials/${editingItem.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });
            const data = await response.json();
            if (data.success) {
                toast.success("تم تحديث الرأي بنجاح");
                setIsEditModalOpen(false);
                fetchTestimonials();
            }
        } catch (error) {
            toast.error("حدث خطأ أثناء التحديث");
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm("هل أنت متأكد من حذف هذا الرأي؟")) return;
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`https://metacodecx.com/api/testimonials/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await response.json();
            if (data.success) {
                toast.success("تم حذف الرأي");
                fetchTestimonials();
            }
        } catch (error) {
            toast.error("حدث خطأ أثناء الحذف");
        }
    };

    const filteredItems = testimonials.filter(t =>
        t.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <DashboardLayout>
            <div className="space-y-6 animate-fade-in" dir="rtl">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 font-arabic">آراء العملاء</h1>
                        <p className="text-slate-500 font-arabic mt-1">إدارة آراء وتقييمات العملاء المعروضة</p>
                    </div>

                    <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
                        <DialogTrigger asChild>
                            <Button className="bg-[#1e3a8a] hover:bg-[#1e40af] text-white gap-2 h-12 px-6 rounded-xl font-arabic shadow-lg shadow-blue-900/10">
                                <Plus className="h-5 w-5" />
                                إضافة رأي جديد
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[500px] font-arabic" dir="rtl">
                            <DialogHeader>
                                <DialogTitle className="text-right">إضافة رأي جديد</DialogTitle>
                            </DialogHeader>
                            <form onSubmit={handleAdd} className="space-y-4 pt-4">
                                <div className="space-y-2">
                                    <Label className="text-right block">اسم العميل</Label>
                                    <Input
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        required
                                        className="text-right"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-right block">وظيفة العميل / الشركة</Label>
                                    <Input
                                        value={formData.role}
                                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                        required
                                        className="text-right"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-right block">محتوى الرأي</Label>
                                    <Textarea
                                        value={formData.content}
                                        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                        required
                                        className="text-right min-h-[100px]"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-right block">التقييم (1-5)</Label>
                                    <Input
                                        type="number"
                                        min="1"
                                        max="5"
                                        value={formData.rating}
                                        onChange={(e) => setFormData({ ...formData, rating: parseInt(e.target.value) })}
                                        required
                                        className="text-right"
                                    />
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
                            <DialogTitle className="text-right">تعديل الرأي</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleUpdate} className="space-y-4 pt-4">
                            <div className="space-y-2">
                                <Label className="text-right block">اسم العميل</Label>
                                <Input
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    required
                                    className="text-right"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-right block">وظيفة العميل</Label>
                                <Input
                                    value={formData.role}
                                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                    required
                                    className="text-right"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-right block">محتوى الرأي</Label>
                                <Textarea
                                    value={formData.content}
                                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                    required
                                    className="text-right min-h-[100px]"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-right block">التقييم (1-5)</Label>
                                <Input
                                    type="number"
                                    min="1"
                                    max="5"
                                    value={formData.rating}
                                    onChange={(e) => setFormData({ ...formData, rating: parseInt(e.target.value) })}
                                    required
                                    className="text-right"
                                />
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
                                placeholder="البحث عن عميل..."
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
                                        <TableHead className="text-right font-arabic py-4 pr-6">العميل</TableHead>
                                        <TableHead className="text-right font-arabic py-4">التقييم</TableHead>
                                        <TableHead className="text-right font-arabic py-4">التعليق</TableHead>
                                        <TableHead className="text-left font-arabic py-4 pl-6">الإجراءات</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {loading ? (
                                        <TableRow>
                                            <TableCell colSpan={4} className="text-center py-20 text-blue-600">جاري التحميل...</TableCell>
                                        </TableRow>
                                    ) : filteredItems.length === 0 ? (
                                        <TableRow>
                                            <TableCell colSpan={4} className="text-center py-20 text-slate-400">لا يوجد آراء</TableCell>
                                        </TableRow>
                                    ) : filteredItems.map((item) => (
                                        <TableRow key={item.id} className="hover:bg-slate-50/50 transition-colors">
                                            <TableCell className="py-4 pr-6 font-medium text-slate-900">
                                                <div className="flex items-center gap-3">
                                                    <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold">
                                                        {item.name.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <p>{item.name}</p>
                                                        <p className="text-xs text-slate-400 font-normal">{item.role}</p>
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell className="py-4">
                                                <div className="flex items-center gap-1 text-orange-400">
                                                    {Array.from({ length: item.rating }).map((_, i) => (
                                                        <Star key={i} className="h-4 w-4 fill-current" />
                                                    ))}
                                                </div>
                                            </TableCell>
                                            <TableCell className="py-4 text-slate-500 max-w-xs truncate">
                                                {item.content}
                                            </TableCell>
                                            <TableCell className="py-4 pl-6">
                                                <div className="flex items-center justify-start gap-2">
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-8 w-8 text-slate-400 hover:text-blue-600 hover:bg-blue-50"
                                                        onClick={() => handleEditClick(item)}
                                                    >
                                                        <Pencil className="h-4 w-4" />
                                                    </Button>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-8 w-8 text-slate-400 hover:text-red-600 hover:bg-red-50"
                                                        onClick={() => handleDelete(item.id)}
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </DashboardLayout>
    );
};

export default TestimonialsManagement;
