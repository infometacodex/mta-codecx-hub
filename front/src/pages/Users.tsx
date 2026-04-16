import { useState, useEffect } from "react";
import {
    Users as UsersIcon,
    UserPlus,
    Search,
    MoreVertical,
    Pencil,
    Trash2,
    Power,
    Shield,
    User
} from "lucide-react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface UserData {
    id: number;
    username: string;
    email: string;
    role: 'admin' | 'user';
    status: 'active' | 'inactive';
    created_at: string;
}

const UsersPage = () => {
    const [users, setUsers] = useState<UserData[]>([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<UserData | null>(null);

    // New user form state
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        role: "user",
        status: "active"
    });

    const [editFormData, setEditFormData] = useState({
        username: "",
        email: "",
        role: "user",
        status: "active"
    });

    const fetchUsers = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('https://metacodecx.com/api/users', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await response.json();
            if (data.success) {
                setUsers(data.users);
            }
        } catch (error) {
            toast.error("حدث خطأ أثناء جلب المستخدمين");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleAddUser = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('https://metacodecx.com/api/users', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });
            const data = await response.json();
            if (data.success) {
                toast.success("تم إضافة المستخدم بنجاح");
                setIsAddModalOpen(false);
                setFormData({ username: "", email: "", password: "", role: "user", status: "active" });
                fetchUsers();
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error("حدث خطأ أثناء إضافة المستخدم");
        }
    };

    const handleEditClick = (user: UserData) => {
        setEditingUser(user);
        setEditFormData({
            username: user.username,
            email: user.email,
            role: user.role,
            status: user.status
        });
        setIsEditModalOpen(true);
    };

    const handleUpdateUser = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingUser) return;
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`https://metacodecx.com/api/users/${editingUser.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(editFormData)
            });
            const data = await response.json();
            if (data.success) {
                toast.success("تم تحديث بيانات المستخدم");
                setIsEditModalOpen(false);
                fetchUsers();
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error("حدث خطأ أثناء تحديث البيانات");
        }
    };

    const handleToggleStatus = async (id: number) => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`https://metacodecx.com/api/users/${id}/status`, {
                method: 'PATCH',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await response.json();
            if (data.success) {
                toast.success(data.message);
                fetchUsers();
            }
        } catch (error) {
            toast.error("حدث خطأ أثناء تغيير الحالة");
        }
    };

    const handleDeleteUser = async (id: number) => {
        if (!confirm("هل أنت متأكد من حذف هذا المستخدم؟")) return;
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`https://metacodecx.com/api/users/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await response.json();
            if (data.success) {
                toast.success("تم حذف المستخدم بنجاح");
                fetchUsers();
            }
        } catch (error) {
            toast.error("حدث خطأ أثناء حذف المستخدم");
        }
    };

    const filteredUsers = users.filter(user =>
        user.username.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <DashboardLayout>
            <div className="space-y-6 animate-fade-in" dir="rtl">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 font-arabic">إدارة المستخدمين</h1>
                        <p className="text-slate-500 font-arabic mt-1">إدارة وتعديل المستخدمين في النظام</p>
                    </div>

                    <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
                        <DialogTrigger asChild>
                            <Button className="bg-[#1e3a8a] hover:bg-[#1e40af] text-white gap-2 h-12 px-6 rounded-xl font-arabic shadow-lg shadow-blue-900/10">
                                <UserPlus className="h-5 w-5" />
                                إضافة مستخدم
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[425px] font-arabic" dir="rtl">
                            <DialogHeader>
                                <DialogTitle className="text-right">إضافة مستخدم جديد</DialogTitle>
                            </DialogHeader>
                            <form onSubmit={handleAddUser} className="space-y-4 pt-4">
                                <div className="space-y-2">
                                    <Label htmlFor="username" className="text-right block">اسم المستخدم</Label>
                                    <Input
                                        id="username"
                                        value={formData.username}
                                        onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                        required
                                        className="text-right"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email" className="text-right block">البريد الإلكتروني</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        required
                                        className="text-right"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="password" className="text-right block">كلمة المرور</Label>
                                    <Input
                                        id="password"
                                        type="password"
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        required
                                        className="text-right"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label className="text-right block">الدور</Label>
                                        <Select value={formData.role} onValueChange={(val) => setFormData({ ...formData, role: val })}>
                                            <SelectTrigger className="text-right">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="user">مستخدم</SelectItem>
                                                <SelectItem value="admin">مدير</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-right block">الحالة</Label>
                                        <Select value={formData.status} onValueChange={(val) => setFormData({ ...formData, status: val })}>
                                            <SelectTrigger className="text-right">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="active">نشط</SelectItem>
                                                <SelectItem value="inactive">غير نشط</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                                <DialogFooter className="mt-6 flex-row-reverse gap-2">
                                    <Button type="submit" className="bg-[#1e3a8a] text-white flex-1">حفظ</Button>
                                    <Button type="button" variant="outline" onClick={() => setIsAddModalOpen(false)} className="flex-1">إلغاء</Button>
                                </DialogFooter>
                            </form>
                        </DialogContent>
                    </Dialog>

                    {/* Edit User Dialog */}
                    <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
                        <DialogContent className="sm:max-w-[425px] font-arabic" dir="rtl">
                            <DialogHeader>
                                <DialogTitle className="text-right">تعديل بيانات المستخدم</DialogTitle>
                            </DialogHeader>
                            <form onSubmit={handleUpdateUser} className="space-y-4 pt-4">
                                <div className="space-y-2">
                                    <Label htmlFor="edit-username" className="text-right block">اسم المستخدم</Label>
                                    <Input
                                        id="edit-username"
                                        value={editFormData.username}
                                        onChange={(e) => setEditFormData({ ...editFormData, username: e.target.value })}
                                        required
                                        className="text-right"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="edit-email" className="text-right block">البريد الإلكتروني</Label>
                                    <Input
                                        id="edit-email"
                                        type="email"
                                        value={editFormData.email}
                                        onChange={(e) => setEditFormData({ ...editFormData, email: e.target.value })}
                                        required
                                        className="text-right"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label className="text-right block">الدور</Label>
                                        <Select value={editFormData.role} onValueChange={(val) => setEditFormData({ ...editFormData, role: val })}>
                                            <SelectTrigger className="text-right">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="user">مستخدم</SelectItem>
                                                <SelectItem value="admin">مدير</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-right block">الحالة</Label>
                                        <Select value={editFormData.status} onValueChange={(val) => setEditFormData({ ...editFormData, status: val })}>
                                            <SelectTrigger className="text-right">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="active">نشط</SelectItem>
                                                <SelectItem value="inactive">غير نشط</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                                <DialogFooter className="mt-6 flex-row-reverse gap-2">
                                    <Button type="submit" className="bg-[#1e3a8a] text-white flex-1">تحديث</Button>
                                    <Button type="button" variant="outline" onClick={() => setIsEditModalOpen(false)} className="flex-1">إلغاء</Button>
                                </DialogFooter>
                            </form>
                        </DialogContent>
                    </Dialog>
                </div>

                {/* Table Section */}
                <Card className="border-none shadow-sm rounded-3xl overflow-hidden">
                    <CardHeader className="pb-0 pt-6 px-6">
                        <div className="relative">
                            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            <Input
                                placeholder="البحث عن مستخدم..."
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
                                        <TableHead className="text-right font-arabic py-4 pr-6">اسم المستخدم</TableHead>
                                        <TableHead className="text-right font-arabic py-4">البريد الإلكتروني</TableHead>
                                        <TableHead className="text-right font-arabic py-4">الدور</TableHead>
                                        <TableHead className="text-right font-arabic py-4">الحالة</TableHead>
                                        <TableHead className="text-right font-arabic py-4">تاريخ الإنشاء</TableHead>
                                        <TableHead className="text-left font-arabic py-4 pl-6">الإجراءات</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {loading ? (
                                        <TableRow>
                                            <TableCell colSpan={6} className="text-center py-20">
                                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#1e3a8a] mx-auto"></div>
                                            </TableCell>
                                        </TableRow>
                                    ) : filteredUsers.length === 0 ? (
                                        <TableRow>
                                            <TableCell colSpan={6} className="text-center py-20 text-slate-400">
                                                لا يوجد مستخدمين حالياً
                                            </TableCell>
                                        </TableRow>
                                    ) : filteredUsers.map((user) => (
                                        <TableRow key={user.id} className="hover:bg-slate-50/50 transition-colors">
                                            <TableCell className="py-4 pr-6 font-medium text-slate-900">
                                                <div className="flex items-center gap-3">
                                                    <div className="h-9 w-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                                                        <User className="h-4 w-4" />
                                                    </div>
                                                    {user.username}
                                                </div>
                                            </TableCell>
                                            <TableCell className="py-4 text-slate-500">{user.email}</TableCell>
                                            <TableCell className="py-4">
                                                <Badge variant="secondary" className={cn(
                                                    "rounded-lg px-2.5 py-0.5 font-arabic",
                                                    user.role === 'admin' ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600"
                                                )}>
                                                    {user.role === 'admin' ? 'مدير' : 'مستخدم'}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="py-4">
                                                <Badge className={cn(
                                                    "rounded-lg px-2.5 py-0.5 font-arabic",
                                                    user.status === 'active' ? "bg-green-100 text-green-600 shadow-none hover:bg-green-100" : "bg-red-100 text-red-600 shadow-none hover:bg-red-100"
                                                )}>
                                                    {user.status === 'active' ? 'نشط' : 'غير نشط'}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="py-4 text-slate-500">
                                                {new Date(user.created_at).toLocaleDateString('ar-EG')}
                                            </TableCell>
                                            <TableCell className="py-4 pl-6">
                                                <div className="flex items-center justify-start gap-2">
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-8 w-8 text-slate-400 hover:text-[#1e3a8a] hover:bg-blue-50"
                                                        onClick={() => handleToggleStatus(user.id)}
                                                        title={user.status === 'active' ? 'تعطيل' : 'تنشيط'}
                                                    >
                                                        <Power className="h-4 w-4" />
                                                    </Button>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-8 w-8 text-slate-400 hover:text-green-600 hover:bg-green-50"
                                                        onClick={() => handleEditClick(user)}
                                                    >
                                                        <Pencil className="h-4 w-4" />
                                                    </Button>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-8 w-8 text-slate-400 hover:text-red-600 hover:bg-red-50"
                                                        onClick={() => handleDeleteUser(user.id)}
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

export default UsersPage;
