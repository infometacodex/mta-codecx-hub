import { useState, useEffect } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Edit2, Trash2, Plus, Save, Loader2, Lightbulb, Heart, Users, Award, CheckCircle, Target } from "lucide-react";

interface AboutContent {
    hero_title: string;
    hero_subtitle: string;
    story_title: string;
    story_content_1: string;
    story_content_2: string;
    stats_projects: string;
    stats_clients: string;
    stats_employees: string;
    mission_text: string;
    vision_text: string;
}

interface ValueItem {
    id: number;
    icon: string;
    title: string;
    description: string;
}

interface MilestoneItem {
    id: number;
    year: string;
    title: string;
    description: string;
}

const ICONS = ["Lightbulb", "Heart", "Users", "Award", "CheckCircle", "Target"];

const AboutManagement = () => {
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [content, setContent] = useState<AboutContent>({
        hero_title: "",
        hero_subtitle: "",
        story_title: "",
        story_content_1: "",
        story_content_2: "",
        stats_projects: "",
        stats_clients: "",
        stats_employees: "",
        mission_text: "",
        vision_text: ""
    });
    const [values, setValues] = useState<ValueItem[]>([]);
    const [milestones, setMilestones] = useState<MilestoneItem[]>([]);

    const [isAddValueOpen, setIsAddValueOpen] = useState(false);
    const [isAddMilestoneOpen, setIsAddMilestoneOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<any>(null);
    const [formValue, setFormValue] = useState({ icon: "Lightbulb", title: "", description: "" });
    const [formMilestone, setFormMilestone] = useState({ year: "", title: "", description: "" });

    const fetchData = async () => {
        try {
            const response = await fetch('https://metacodecx.com/api/about');
            const data = await response.json();
            if (data.success) {
                setContent(data.data.content);
                setValues(data.data.values);
                setMilestones(data.data.milestones);
            }
        } catch (error) {
            toast.error("حدث خطأ أثناء جلب البيانات");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleContentUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('https://metacodecx.com/api/about/content', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(content)
            });
            const data = await response.json();
            if (data.success) {
                toast.success("تم تحديث البيانات بنجاح");
            } else {
                toast.error(data.message || "حدث خطأ أثناء التحديث");
            }
        } catch (error) {
            toast.error("حدث خطأ في الاتصال");
        } finally {
            setSaving(false);
        }
    };

    const handleAddValue = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('https://metacodecx.com/api/about/values', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                body: JSON.stringify(formValue)
            });
            const data = await response.json();
            if (data.success) {
                toast.success("تم إضافة القيمة");
                setIsAddValueOpen(false);
                setFormValue({ icon: "Lightbulb", title: "", description: "" });
                fetchData();
            }
        } catch (error) { toast.error("خطأ التحديث"); }
    };

    const handleUpdateValue = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`https://metacodecx.com/api/about/values/${editingItem.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                body: JSON.stringify(formValue)
            });
            const data = await response.json();
            if (data.success) {
                toast.success("تم تحديث القيمة");
                setEditingItem(null);
                fetchData();
            }
        } catch (error) { toast.error("خطأ التحديث"); }
    };

    const handleDeleteValue = async (id: number) => {
        if (!confirm("هل أنت متأكد من الحذف؟")) return;
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`https://metacodecx.com/api/about/values/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await response.json();
            if (data.success) {
                toast.success("تم الحذف");
                fetchData();
            }
        } catch (error) { toast.error("خطأ الحذف"); }
    };

    // Similar handlers for Milestones...
    const handleAddMilestone = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('https://metacodecx.com/api/about/milestones', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                body: JSON.stringify(formMilestone)
            });
            const data = await response.json();
            if (data.success) {
                toast.success("تم إضافة المحطة");
                setIsAddMilestoneOpen(false);
                setFormMilestone({ year: "", title: "", description: "" });
                fetchData();
            }
        } catch (error) { toast.error("خطأ"); }
    };

    const handleUpdateMilestone = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`https://metacodecx.com/api/about/milestones/${editingItem.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                body: JSON.stringify(formMilestone)
            });
            const data = await response.json();
            if (data.success) {
                toast.success("تم التحديث");
                setEditingItem(null);
                fetchData();
            }
        } catch (error) { toast.error("خطأ"); }
    };

    const handleDeleteMilestone = async (id: number) => {
        if (!confirm("هل أنت متأكد؟")) return;
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`https://metacodecx.com/api/about/milestones/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if ((await response.json()).success) { toast.success("تم الحذف"); fetchData(); }
        } catch (error) { toast.error("خطأ"); }
    };

    if (loading) return <DashboardLayout><div className="flex items-center justify-center h-64"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div></DashboardLayout>;

    return (
        <DashboardLayout>
            <div className="space-y-6 animate-fade-in" dir="rtl">
                <div className="flex justify-between items-center">
                    <h2 className="text-3xl font-bold tracking-tight">إدارة "من نحن"</h2>
                </div>

                <Tabs defaultValue="content" className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="content">المحتوى العام</TabsTrigger>
                        <TabsTrigger value="values">القيم والمبادئ</TabsTrigger>
                        <TabsTrigger value="milestones">المحطات التاريخية</TabsTrigger>
                    </TabsList>

                    <TabsContent value="content">
                        <Card>
                            <CardHeader>
                                <CardTitle>المحتوى العام للشركة</CardTitle>
                                <CardDescription>قم بتعديل النصوص الرئيسية في صفحة من نحن.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleContentUpdate} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <Label>عنوان الهيرو</Label>
                                        <Input value={content.hero_title} onChange={e => setContent({ ...content, hero_title: e.target.value })} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>وصف الهيرو</Label>
                                        <Input value={content.hero_subtitle} onChange={e => setContent({ ...content, hero_subtitle: e.target.value })} />
                                    </div>
                                    <div className="space-y-2 md:col-span-2">
                                        <Label>عنوان القصة</Label>
                                        <Input value={content.story_title} onChange={e => setContent({ ...content, story_title: e.target.value })} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>محتوى القصة (فقرة 1)</Label>
                                        <Textarea value={content.story_content_1} onChange={e => setContent({ ...content, story_content_1: e.target.value })} rows={4} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>محتوى القصة (فقرة 2)</Label>
                                        <Textarea value={content.story_content_2} onChange={e => setContent({ ...content, story_content_2: e.target.value })} rows={4} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>إحصائية المشاريع</Label>
                                        <Input value={content.stats_projects} onChange={e => setContent({ ...content, stats_projects: e.target.value })} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>إحصائية العملاء</Label>
                                        <Input value={content.stats_clients} onChange={e => setContent({ ...content, stats_clients: e.target.value })} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>إحصائية الموظفين</Label>
                                        <Input value={content.stats_employees} onChange={e => setContent({ ...content, stats_employees: e.target.value })} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>الرسالة</Label>
                                        <Textarea value={content.mission_text} onChange={e => setContent({ ...content, mission_text: e.target.value })} rows={3} />
                                    </div>
                                    <div className="space-y-2 md:col-span-2">
                                        <Label>الرؤية</Label>
                                        <Textarea value={content.vision_text} onChange={e => setContent({ ...content, vision_text: e.target.value })} rows={3} />
                                    </div>
                                    <div className="md:col-span-2 flex justify-end">
                                        <Button type="submit" disabled={saving}>
                                            {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                                            حفظ التغييرات
                                        </Button>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="values">
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between">
                                <div>
                                    <CardTitle>القيم والمبادئ</CardTitle>
                                    <CardDescription>إدارة القيم الأربعة للشركة.</CardDescription>
                                </div>
                                <Dialog open={isAddValueOpen} onOpenChange={setIsAddValueOpen}>
                                    <DialogTrigger asChild>
                                        <Button size="sm"><Plus className="w-4 h-4 mr-2" /> إضافة قيمة</Button>
                                    </DialogTrigger>
                                    <DialogContent dir="rtl">
                                        <DialogHeader><DialogTitle>إضافة قيمة جديدة</DialogTitle></DialogHeader>
                                        <form onSubmit={handleAddValue} className="space-y-4">
                                            <div className="space-y-2">
                                                <Label>الأيقونة</Label>
                                                <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={formValue.icon} onChange={e => setFormValue({ ...formValue, icon: e.target.value })}>
                                                    {ICONS.map(i => <option key={i} value={i}>{i}</option>)}
                                                </select>
                                            </div>
                                            <div className="space-y-2">
                                                <Label>العنوان</Label>
                                                <Input value={formValue.title} onChange={e => setFormValue({ ...formValue, title: e.target.value })} required />
                                            </div>
                                            <div className="space-y-2">
                                                <Label>الوصف</Label>
                                                <Textarea value={formValue.description} onChange={e => setFormValue({ ...formValue, description: e.target.value })} required />
                                            </div>
                                            <DialogFooter><Button type="submit">إضافة</Button></DialogFooter>
                                        </form>
                                    </DialogContent>
                                </Dialog>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="text-right font-arabic">الأيقونة</TableHead>
                                            <TableHead className="text-right font-arabic">العنوان</TableHead>
                                            <TableHead className="text-right font-arabic">الوصف</TableHead>
                                            <TableHead className="text-left font-arabic">الإجراءات</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {values.map(v => (
                                            <TableRow key={v.id}>
                                                <TableCell className="text-right">{v.icon}</TableCell>
                                                <TableCell className="text-right font-medium">{v.title}</TableCell>
                                                <TableCell className="text-right max-w-sm truncate">{v.description}</TableCell>
                                                <TableCell className="text-left space-x-reverse space-x-2">
                                                    <Button variant="ghost" size="sm" onClick={() => { setEditingItem(v); setFormValue(v); }}><Edit2 className="w-4 h-4" /></Button>
                                                    <Button variant="ghost" size="sm" className="text-destructive" onClick={() => handleDeleteValue(v.id)}><Trash2 className="w-4 h-4" /></Button>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>

                        {editingItem && (
                            <Dialog open={!!editingItem} onOpenChange={() => setEditingItem(null)}>
                                <DialogContent dir="rtl">
                                    <DialogHeader><DialogTitle>تعديل القيمة</DialogTitle></DialogHeader>
                                    <form onSubmit={handleUpdateValue} className="space-y-4">
                                        <div className="space-y-2">
                                            <Label>الأيقونة</Label>
                                            <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={formValue.icon} onChange={e => setFormValue({ ...formValue, icon: e.target.value })}>
                                                {ICONS.map(i => <option key={i} value={i}>{i}</option>)}
                                            </select>
                                        </div>
                                        <div className="space-y-2">
                                            <Label>العنوان</Label>
                                            <Input value={formValue.title} onChange={e => setFormValue({ ...formValue, title: e.target.value })} />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>الوصف</Label>
                                            <Textarea value={formValue.description} onChange={e => setFormValue({ ...formValue, description: e.target.value })} />
                                        </div>
                                        <DialogFooter><Button type="submit">حفظ</Button></DialogFooter>
                                    </form>
                                </DialogContent>
                            </Dialog>
                        )}
                    </TabsContent>

                    <TabsContent value="milestones">
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between">
                                <div>
                                    <CardTitle>المحطات التاريخية</CardTitle>
                                    <CardDescription>إدارة الجدول الزمني لتطور الشركة.</CardDescription>
                                </div>
                                <Dialog open={isAddMilestoneOpen} onOpenChange={setIsAddMilestoneOpen}>
                                    <DialogTrigger asChild>
                                        <Button size="sm"><Plus className="w-4 h-4 mr-2" /> إضافة محطة</Button>
                                    </DialogTrigger>
                                    <DialogContent dir="rtl">
                                        <DialogHeader><DialogTitle>إضافة محطة جديدة</DialogTitle></DialogHeader>
                                        <form onSubmit={handleAddMilestone} className="space-y-4">
                                            <div className="space-y-2">
                                                <Label>السنة</Label>
                                                <Input value={formMilestone.year} onChange={e => setFormMilestone({ ...formMilestone, year: e.target.value })} required />
                                            </div>
                                            <div className="space-y-2">
                                                <Label>العنوان</Label>
                                                <Input value={formMilestone.title} onChange={e => setFormMilestone({ ...formMilestone, title: e.target.value })} required />
                                            </div>
                                            <div className="space-y-2">
                                                <Label>الوصف</Label>
                                                <Textarea value={formMilestone.description} onChange={e => setFormMilestone({ ...formMilestone, description: e.target.value })} required />
                                            </div>
                                            <DialogFooter><Button type="submit">إضافة</Button></DialogFooter>
                                        </form>
                                    </DialogContent>
                                </Dialog>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="text-right font-arabic">السنة</TableHead>
                                            <TableHead className="text-right font-arabic">العنوان</TableHead>
                                            <TableHead className="text-right font-arabic">الوصف</TableHead>
                                            <TableHead className="text-left font-arabic">الإجراءات</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {milestones.map(m => (
                                            <TableRow key={m.id}>
                                                <TableCell className="text-right font-bold">{m.year}</TableCell>
                                                <TableCell className="text-right">{m.title}</TableCell>
                                                <TableCell className="text-right max-w-sm truncate">{m.description}</TableCell>
                                                <TableCell className="text-left space-x-reverse space-x-2">
                                                    <Button variant="ghost" size="sm" onClick={() => { setEditingItem(m); setFormMilestone(m); }}><Edit2 className="w-4 h-4" /></Button>
                                                    <Button variant="ghost" size="sm" className="text-destructive" onClick={() => handleDeleteMilestone(m.id)}><Trash2 className="w-4 h-4" /></Button>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>

                        {editingItem && milestones.includes(editingItem) && (
                            <Dialog open={!!editingItem} onOpenChange={() => setEditingItem(null)}>
                                <DialogContent dir="rtl">
                                    <DialogHeader><DialogTitle>تعديل المحطة</DialogTitle></DialogHeader>
                                    <form onSubmit={handleUpdateMilestone} className="space-y-4">
                                        <div className="space-y-2">
                                            <Label>السنة</Label>
                                            <Input value={formMilestone.year} onChange={e => setFormMilestone({ ...formMilestone, year: e.target.value })} />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>العنوان</Label>
                                            <Input value={formMilestone.title} onChange={e => setFormMilestone({ ...formMilestone, title: e.target.value })} />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>الوصف</Label>
                                            <Textarea value={formMilestone.description} onChange={e => setFormMilestone({ ...formMilestone, description: e.target.value })} />
                                        </div>
                                        <DialogFooter><Button type="submit">حفظ</Button></DialogFooter>
                                    </form>
                                </DialogContent>
                            </Dialog>
                        )}
                    </TabsContent>
                </Tabs>
            </div>
        </DashboardLayout>
    );
};

export default AboutManagement;
