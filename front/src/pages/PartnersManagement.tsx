import { useState, useEffect } from "react";
import {
    Plus,
    Search,
    Pencil,
    Trash2,
    Building2,
    Upload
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
import { Card, CardContent, CardHeader } from "@/components/ui/card";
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

interface PartnerData {
    id: number;
    name: string;
    logo_url: string;
    created_at: string;
}

const PartnersManagement = () => {
    const [partners, setPartners] = useState<PartnerData[]>([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<PartnerData | null>(null);

    const [formData, setFormData] = useState({
        name: "",
    });
    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    const fetchPartners = async () => {
        try {
            const response = await fetch('https://metacodecx.com/api/partners');
            const data = await response.json();
            if (data.success) {
                setPartners(data.data);
            }
        } catch (error) {
            toast.error("حدث خطأ أثناء جلب شركاء النجاح");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPartners();
    }, []);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setSelectedFile(e.target.files[0]);
        }
    };

    const handleAdd = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const data = new FormData();
            data.append('name', formData.name);
            if (selectedFile) {
                data.append('logo', selectedFile);
            }

            const response = await fetch('https://metacodecx.com/api/partners', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                body: data
            });
            const resData = await response.json();
            if (resData.success) {
                toast.success("تم إضافة الشريك بنجاح");
                setIsAddModalOpen(false);
                setFormData({ name: "" });
                setSelectedFile(null);
                fetchPartners();
            }
        } catch (error) {
            toast.error("حدث خطأ أثناء الإضافة");
        }
    };

    const handleEditClick = (item: PartnerData) => {
        setEditingItem(item);
        setFormData({
            name: item.name
        });
        setSelectedFile(null);
        setIsEditModalOpen(true);
    };

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingItem) return;
        try {
            const token = localStorage.getItem('token');
            const data = new FormData();
            data.append('name', formData.name);
            if (selectedFile) {
                data.append('logo', selectedFile);
            } else {
                data.append('logo_url', editingItem.logo_url);
            }

            const response = await fetch(`https://metacodecx.com/api/partners/${editingItem.id}`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                body: data
            });
            const resData = await response.json();
            if (resData.success) {
                toast.success("تم تحديث بيانات الشريك بنجاح");
                setIsEditModalOpen(false);
                fetchPartners();
            } else {
                toast.error(resData.message || "حدث خطأ أثناء التحديث");
            }
        } catch (error: any) {
            toast.error(error.message || "حدث خطأ أثناء التحديث");
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm("هل أنت متأكد من حذف هذا الشريك؟")) return;
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`https://metacodecx.com/api/partners/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await response.json();
            if (data.success) {
                toast.success("تم حذف الشريك");
                fetchPartners();
            }
        } catch (error) {
            toast.error("حدث خطأ أثناء الحذف");
        }
    };

    const filteredItems = partners.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <DashboardLayout>
            {/* Modal for image preview */}
            {selectedImage && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in duration-300"
                    onClick={() => setSelectedImage(null)}
                >
                    <div className="relative max-w-[90vw] max-h-[90vh]" onClick={e => e.stopPropagation()}>
                        <img
                            src={selectedImage}
                            alt="Preview"
                            className="max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl animate-in zoom-in duration-300"
                        />
                        <button
                            className="absolute -top-12 right-0 text-white hover:text-primary transition-colors text-xl font-bold p-2 font-arabic"
                            onClick={() => setSelectedImage(null)}
                        >
                            إغلاق ✕
                        </button>
                    </div>
                </div>
            )}

            <div className="space-y-6 animate-fade-in" dir="rtl">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 font-arabic">شركاء النجاح</h1>
                        <p className="text-slate-500 font-arabic mt-1">إدارة الشركات والشركاء الذين نفخر بالعمل معهم</p>
                    </div>

                    <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
                        <DialogTrigger asChild>
                            <Button className="bg-[#1e3a8a] hover:bg-[#1e40af] text-white gap-2 h-12 px-6 rounded-xl font-arabic shadow-lg shadow-blue-900/10">
                                <Plus className="h-5 w-5" />
                                إضافة شريك جديد
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[500px] font-arabic" dir="rtl">
                            <DialogHeader>
                                <DialogTitle className="text-right">إضافة شريك جديد</DialogTitle>
                            </DialogHeader>
                            <form onSubmit={handleAdd} className="space-y-4 pt-4">
                                <div className="space-y-2">
                                    <Label className="text-right block">اسم الشريك</Label>
                                    <Input
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        required
                                        className="text-right"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-right block">شعار الشريك</Label>
                                    <div className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-xl p-6 hover:border-blue-400 transition-colors bg-slate-50/50">
                                        <Input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleFileChange}
                                            className="hidden"
                                            id="logo-upload"
                                        />
                                        <label
                                            htmlFor="logo-upload"
                                            className="flex flex-col items-center gap-2 cursor-pointer w-full"
                                        >
                                            <Upload className="h-8 w-8 text-slate-400" />
                                            <span className="text-sm text-slate-500">
                                                {selectedFile ? selectedFile.name : "اضغط لرفع الشعار أو اسحبه هنا"}
                                            </span>
                                        </label>
                                    </div>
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
                            <DialogTitle className="text-right">تعديل بيانات الشريك</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleUpdate} className="space-y-4 pt-4">
                            <div className="space-y-2">
                                <Label className="text-right block">اسم الشريك</Label>
                                <Input
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    required
                                    className="text-right"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-right block">شعار الشريك (اختياري)</Label>
                                <div className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-xl p-6 hover:border-blue-400 transition-colors bg-slate-50/50">
                                    <Input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleFileChange}
                                        className="hidden"
                                        id="logo-edit-upload"
                                    />
                                    <label
                                        htmlFor="logo-edit-upload"
                                        className="flex flex-col items-center gap-2 cursor-pointer w-full"
                                    >
                                        <Upload className="h-8 w-8 text-slate-400" />
                                        <span className="text-sm text-slate-500">
                                            {selectedFile ? selectedFile.name : "اضغط لتغيير الشعار"}
                                        </span>
                                    </label>
                                </div>
                                {editingItem?.logo_url && !selectedFile && (
                                    <p className="text-xs text-slate-400 mt-2 text-center">سيتم الاحتفاظ بالشعار الحالي إن لم يتم اختيار ملف جديد</p>
                                )}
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
                                placeholder="البحث عن شريك..."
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
                                        <TableHead className="text-right font-arabic py-4 pr-6">الشريك</TableHead>
                                        <TableHead className="text-right font-arabic py-4">الشعار</TableHead>
                                        <TableHead className="text-left font-arabic py-4 pl-6">الإجراءات</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {loading ? (
                                        <TableRow>
                                            <TableCell colSpan={3} className="text-center py-20 text-blue-600">جاري التحميل...</TableCell>
                                        </TableRow>
                                    ) : filteredItems.length === 0 ? (
                                        <TableRow>
                                            <TableCell colSpan={3} className="text-center py-20 text-slate-400">لا يوجد شركاء</TableCell>
                                        </TableRow>
                                    ) : filteredItems.map((item) => (
                                        <TableRow key={item.id} className="hover:bg-slate-50/50 transition-colors">
                                            <TableCell className="py-4 pr-6 font-medium text-slate-900">
                                                <div className="flex items-center gap-3">
                                                    <div className="h-10 w-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500">
                                                        <Building2 className="h-5 w-5" />
                                                    </div>
                                                    {item.name}
                                                </div>
                                            </TableCell>
                                            <TableCell className="py-4">
                                                {item.logo_url ? (
                                                    <img
                                                        src={item.logo_url.startsWith('http') ? item.logo_url : `https://metacodecx.com${item.logo_url.startsWith('/') ? '' : '/'}${item.logo_url}`}
                                                        alt={item.name}
                                                        className="h-14 w-auto object-contain max-w-[120px] rounded-lg cursor-pointer hover:opacity-80 transition-opacity shadow-sm"
                                                        onClick={() => {
                                                            const url = item.logo_url.startsWith('http') ? item.logo_url : `https://metacodecx.com${item.logo_url.startsWith('/') ? '' : '/'}${item.logo_url}`;
                                                            setSelectedImage(url);
                                                        }}
                                                    />
                                                ) : (
                                                    <span className="text-slate-400 text-sm">لا يوجد شعار</span>
                                                )}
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

export default PartnersManagement;
