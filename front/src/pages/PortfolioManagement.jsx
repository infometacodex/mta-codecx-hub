import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  Plus,
  Edit,
  Trash2,
  ExternalLink,
  Star,
  Image as ImageIcon,
  Save,
  X,
  Upload,
  FileImage,
  Palette
} from 'lucide-react';
import DashboardLayout from '@/components/layout/DashboardLayout';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://metacodecx.com';

const predefinedColors = [
  { name: "أزرق سماوي", value: "from-blue-500 to-cyan-500", preview: "bg-gradient-to-r from-blue-500 to-cyan-500" },
  { name: "برتقالي أحمر", value: "from-orange-500 to-red-500", preview: "bg-gradient-to-r from-orange-500 to-red-500" },
  { name: "أخضر زمردي", value: "from-emerald-500 to-green-500", preview: "bg-gradient-to-r from-emerald-500 to-green-500" },
  { name: "نيلي بنفسجي", value: "from-indigo-500 to-purple-500", preview: "bg-gradient-to-r from-indigo-500 to-purple-500" },
  { name: "أحمر زهري", value: "from-red-500 to-rose-500", preview: "bg-gradient-to-r from-red-500 to-rose-500" },
  { name: "أصفر كهرماني", value: "from-amber-500 to-orange-500", preview: "bg-gradient-to-r from-amber-500 to-orange-500" },
  { name: "رمادي أزرق", value: "from-gray-600 to-blue-500", preview: "bg-gradient-to-r from-gray-600 to-blue-500" },
  { name: "أزرق ملكي", value: "from-blue-600 to-indigo-600", preview: "bg-gradient-to-r from-blue-600 to-indigo-600" },
  { name: "أخضر أزرق", value: "from-green-600 to-cyan-600", preview: "bg-gradient-to-r from-green-600 to-cyan-600" },
  { name: "بنفسجي فuchsia", value: "from-purple-600 to-fuchsia-500", preview: "bg-gradient-to-r from-purple-600 to-fuchsia-500" },
  { name: "أزرق بنفسجي", value: "from-blue-500 to-purple-500", preview: "bg-gradient-to-r from-blue-500 to-purple-500" },
  { name: "أحمر برتقالي", value: "from-red-500 to-orange-500", preview: "bg-gradient-to-r from-red-500 to-orange-500" }
];

const PortfolioManagement = () => {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    content: '',
    category: '',
    technologies: '',
    image_url: '',
    details_url: '',
    featured: false,
    color: 'from-blue-500 to-cyan-500'
  });

  useEffect(() => {
    fetchProjects();
    fetchCategories();
  }, []);

  const fetchProjects = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/portfolio`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();
      if (data.success) {
        setProjects(data.data.projects);
      }
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/portfolio/categories/list`);
      const data = await response.json();
      if (data.success) {
        setCategories(data.data.map(cat => cat.name));
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Check if file is an image
      if (!file.type.startsWith('image/')) {
        alert('يرجى اختيار ملف صورة فقط');
        return;
      }

      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('حجم الملف يجب أن لا يتجاوز 5 ميجابايت');
        return;
      }

      setSelectedFile(file);

      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setSelectedFile(null);
    setImagePreview(null);
    setFormData({ ...formData, image_url: '' });
  };

  const uploadImage = async (file) => {
    const formData = new FormData();
    formData.append('image', file);

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/upload`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      const data = await response.json();
      if (data.success) {
        return data.data.imageUrl;
      } else {
        throw new Error(data.message || 'فشل في رفع الصورة');
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      throw error;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setUploading(true);
      const token = localStorage.getItem('token');

      // Upload image if a new file is selected
      let imageUrl = formData.image_url;

      if (selectedFile) {
        imageUrl = await uploadImage(selectedFile);
      }

      const projectData = {
        ...formData,
        image_url: imageUrl,
        technologies: formData.technologies.split(',').map(tech => tech.trim()).filter(tech => tech),
        status: 'active'
      };

      const url = editingProject
        ? `${API_BASE_URL}/api/portfolio/${editingProject.id}`
        : `${API_BASE_URL}/api/portfolio`;

      const method = editingProject ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(projectData)
      });

      if (response.ok) {
        fetchProjects();
        resetForm();
        setShowAddForm(false);
        setEditingProject(null);
      }
    } catch (error) {
      console.error('Error saving project:', error);
      alert(error.message || 'فشل في حفظ المشروع');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (projectId) => {
    if (!confirm('هل أنت متأكد من حذف هذا المشروع؟')) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/portfolio/${projectId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        fetchProjects();
      }
    } catch (error) {
      console.error('Error deleting project:', error);
    }
  };

  const handleEdit = (project) => {
    setEditingProject(project);
    setFormData({
      title: project.title,
      description: project.description,
      content: project.content || '',
      category: project.category,
      technologies: project.technologies.join(', '),
      image_url: project.image_url || '',
      details_url: project.details_url || '',
      featured: project.featured || false,
      color: project.color || 'from-blue-500 to-cyan-500'
    });
    // Build full URL for image preview
    const fullImageUrl = project.image_url
      ? (project.image_url.startsWith('http') ? project.image_url : `${API_BASE_URL}${project.image_url}`)
      : null;
    setImagePreview(fullImageUrl);
    setSelectedFile(null);
    setShowAddForm(true);
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      content: '',
      category: '',
      technologies: '',
      image_url: '',
      details_url: '',
      featured: false,
      color: 'from-blue-500 to-cyan-500'
    });
    setEditingProject(null);
    setSelectedFile(null);
    setImagePreview(null);
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1e3a8a]"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">إدارة المشاريع</h1>
            <p className="text-slate-500 mt-1">إدارة معرض الأعمال والمشاريع</p>
          </div>
          <Button
            onClick={() => setShowAddForm(true)}
            className="bg-[#1e3a8a] hover:bg-[#1e3a8a]/90"
          >
            <Plus className="h-4 w-4 ml-2" />
            إضافة مشروع جديد
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">إجمالي المشاريع</p>
                  <p className="text-2xl font-bold text-slate-900">{projects.length}</p>
                </div>
                <div className="h-12 w-12 bg-blue-50 rounded-lg flex items-center justify-center">
                  <ImageIcon className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">المشاريع المميزة</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {projects.filter(p => p.featured).length}
                  </p>
                </div>
                <div className="h-12 w-12 bg-yellow-50 rounded-lg flex items-center justify-center">
                  <Star className="h-6 w-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">الأقسام</p>
                  <p className="text-2xl font-bold text-slate-900">{categories.length}</p>
                </div>
                <div className="h-12 w-12 bg-green-50 rounded-lg flex items-center justify-center">
                  <Plus className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Add/Edit Form */}
        {showAddForm && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                {editingProject ? 'تعديل مشروع' : 'إضافة مشروع جديد'}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setShowAddForm(false);
                    resetForm();
                  }}
                >
                  <X className="h-4 w-4" />
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="title">عنوان المشروع</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="category">القسم</Label>
                    <Input
                      id="category"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="description">الوصف</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="content">تفاصيل المشروع</Label>
                  <Textarea
                    id="content"
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    placeholder="اكتب تفاصيل المشروع هنا..."
                    className="min-h-[150px]"
                  />
                  <p className="text-xs text-slate-500 mt-1">
                    هذه التفاصيل ستظهر في صفحة خاصة بالمشروع
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="technologies">التقنيات (مفصولة بفواصل)</Label>
                    <Input
                      id="technologies"
                      value={formData.technologies}
                      onChange={(e) => setFormData({ ...formData, technologies: e.target.value })}
                      placeholder="React, Node.js, MongoDB"
                    />
                  </div>
                  <div>
                    <Label>صورة المشروع</Label>
                    <div className="mt-1">
                      <input
                        type="file"
                        id="image_file"
                        accept="image/*"
                        onChange={handleFileSelect}
                        className="hidden"
                      />
                      <label
                        htmlFor="image_file"
                        className="flex items-center justify-center w-full h-32 border-2 border-dashed border-slate-300 rounded-lg cursor-pointer hover:border-slate-400 transition-colors"
                      >
                        {imagePreview ? (
                          <div className="relative w-full h-full">
                            <img
                              src={imagePreview}
                              alt="Preview"
                              className="w-full h-full object-cover rounded-lg"
                            />
                            <button
                              type="button"
                              onClick={handleRemoveImage}
                              className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center justify-center text-slate-500">
                            <Upload className="h-8 w-8 mb-2" />
                            <span className="text-sm">اختر صورة</span>
                            <span className="text-xs text-slate-400">أو اسحب وأفلت هنا</span>
                          </div>
                        )}
                      </label>
                    </div>
                    {selectedFile && (
                      <p className="text-xs text-slate-500 mt-1">
                        الملف المحدد: {selectedFile.name}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <Label htmlFor="details_url">رابط التفاصيل</Label>
                  <Input
                    id="details_url"
                    value={formData.details_url}
                    onChange={(e) => setFormData({ ...formData, details_url: e.target.value })}
                  />
                </div>

                <div>
                  <Label>لون المشروع</Label>
                  <div className="mt-2">
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                      {predefinedColors.map((color) => (
                        <button
                          key={color.value}
                          type="button"
                          onClick={() => setFormData({ ...formData, color: color.value })}
                          className={`group relative h-16 rounded-xl ${color.preview} border-2 transition-all duration-200 ${formData.color === color.value
                              ? 'border-slate-900 scale-105 shadow-lg ring-2 ring-slate-900 ring-offset-2'
                              : 'border-transparent hover:border-slate-400 hover:scale-105 hover:shadow-md'
                            }`}
                          title={color.name}
                        >
                          {formData.color === color.value && (
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-md">
                                <svg className="w-4 h-4 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                </svg>
                              </div>
                            </div>
                          )}
                          <span className={`absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs whitespace-nowrap transition-opacity ${formData.color === color.value ? 'text-slate-900 font-medium' : 'text-slate-500 opacity-0 group-hover:opacity-100'
                            }`}>
                            {color.name}
                          </span>
                        </button>
                      ))}
                    </div>
                    <p className="text-sm text-slate-700 mt-8 font-medium">
                      اللون المحدد: <span className="text-slate-900">{predefinedColors.find(c => c.value === formData.color)?.name || 'أزرق سماوي'}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="featured"
                    checked={formData.featured}
                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                    className="rounded"
                  />
                  <Label htmlFor="featured">مشروع مميز</Label>
                </div>

                <div className="flex gap-2">
                  <Button
                    type="submit"
                    className="bg-[#1e3a8a] hover:bg-[#1e3a8a]/90"
                    disabled={uploading}
                  >
                    {uploading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white ml-2"></div>
                        جاري الرفع...
                      </>
                    ) : (
                      <>
                        <Save className="h-4 w-4 ml-2" />
                        {editingProject ? 'تحديث' : 'إضافة'}
                      </>
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setShowAddForm(false);
                      resetForm();
                    }}
                    disabled={uploading}
                  >
                    إلغاء
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Projects List */}
        <Card>
          <CardHeader>
            <CardTitle>قائمة المشاريع</CardTitle>
          </CardHeader>
          <CardContent>
            {projects.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-slate-500">لا توجد مشاريع حالياً</p>
              </div>
            ) : (
              <div className="space-y-4">
                {projects.map((project) => {
                  const projectColor = project.color || 'from-blue-500 to-cyan-500';
                  return (
                    <div key={project.id} className="border rounded-lg p-4 hover:bg-slate-50">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-semibold text-lg">{project.title}</h3>
                            {project.featured && (
                              <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                                <Star className="h-3 w-3 ml-1" />
                                مميز
                              </Badge>
                            )}
                            <div className={`h-6 w-6 rounded-full bg-gradient-to-r ${projectColor}`}></div>
                          </div>
                          <p className="text-slate-600 mb-2">{project.description}</p>
                          <div className="flex items-center gap-4 text-sm text-slate-500">
                            <span className="bg-slate-100 px-2 py-1 rounded">{project.category}</span>
                            <div className="flex gap-1">
                              {project.technologies.slice(0, 3).map((tech, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {tech}
                                </Badge>
                              ))}
                              {project.technologies.length > 3 && (
                                <Badge variant="outline" className="text-xs">
                                  +{project.technologies.length - 3}
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          {project.details_url && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => window.open(project.details_url, '_blank')}
                            >
                              <ExternalLink className="h-4 w-4" />
                            </Button>
                          )}
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEdit(project)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(project.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default PortfolioManagement;
