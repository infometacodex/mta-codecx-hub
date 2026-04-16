import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Plus,
  Edit,
  Trash2,
  FolderOpen,
  Save,
  X,
  Tag
} from 'lucide-react';
import DashboardLayout from '@/components/layout/DashboardLayout';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://metacodecx.com';

const CategoriesManagement = () => {
  const { user } = useAuth();
  const [categories, setCategories] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: ''
  });

  useEffect(() => {
    fetchCategories();
    fetchProjects();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/portfolio/categories/list`);
      const data = await response.json();
      if (data.success) {
        setCategories(data.data);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchProjects = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/portfolio`);
      const data = await response.json();
      if (data.success) {
        setProjects(data.data.projects);
      }
    } catch (error) {
      console.error('Error fetching projects:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');

      // Since the API doesn't have dedicated category endpoints, 
      // we'll work with the existing data structure
      const updatedCategories = editingCategory
        ? categories.map(cat => cat.name === editingCategory.name
          ? { ...cat, name: formData.name, description: formData.description }
          : cat)
        : [...categories, {
          name: formData.name,
          description: formData.description,
          count: 0
        }];

      // This is a temporary solution - in a real app, you'd have proper category API endpoints
      console.log('Updated categories:', updatedCategories);

      fetchCategories();
      resetForm();
      setShowAddForm(false);
      setEditingCategory(null);
    } catch (error) {
      console.error('Error saving category:', error);
    }
  };

  const handleDelete = async (categoryName) => {
    if (!confirm(`هل أنت متأكد من حذف قسم "${categoryName}"؟`)) return;

    // Check if there are projects in this category
    const projectsInCategory = projects.filter(p => p.category === categoryName);
    if (projectsInCategory.length > 0) {
      alert(`لا يمكن حذف هذا القسم لأنه يحتوي على ${projectsInCategory.length} مشروع(projects)`);
      return;
    }

    try {
      const updatedCategories = categories.filter(cat => cat.name !== categoryName);
      setCategories(updatedCategories);
    } catch (error) {
      console.error('Error deleting category:', error);
    }
  };

  const handleEdit = (category) => {
    setEditingCategory(category);
    setFormData({
      name: category.name,
      description: category.description || ''
    });
    setShowAddForm(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: ''
    });
    setEditingCategory(null);
  };

  const getProjectCount = (categoryName) => {
    return projects.filter(p => p.category === categoryName).length;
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
            <h1 className="text-3xl font-bold text-slate-900">إدارة الأقسام</h1>
            <p className="text-slate-500 mt-1">إدارة أقسام المشاريع والتصنيفات</p>
          </div>
          <Button
            onClick={() => setShowAddForm(true)}
            className="bg-[#1e3a8a] hover:bg-[#1e3a8a]/90"
          >
            <Plus className="h-4 w-4 ml-2" />
            إضافة قسم جديد
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">إجمالي الأقسام</p>
                  <p className="text-2xl font-bold text-slate-900">{categories.length}</p>
                </div>
                <div className="h-12 w-12 bg-blue-50 rounded-lg flex items-center justify-center">
                  <FolderOpen className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">إجمالي المشاريع</p>
                  <p className="text-2xl font-bold text-slate-900">{projects.length}</p>
                </div>
                <div className="h-12 w-12 bg-green-50 rounded-lg flex items-center justify-center">
                  <Tag className="h-6 w-6 text-green-600" />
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
                {editingCategory ? 'تعديل قسم' : 'إضافة قسم جديد'}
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
                <div>
                  <Label htmlFor="name">اسم القسم</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="description">الوصف</Label>
                  <Input
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="وصف اختياري للقسم"
                  />
                </div>

                <div className="flex gap-2">
                  <Button type="submit" className="bg-[#1e3a8a] hover:bg-[#1e3a8a]/90">
                    <Save className="h-4 w-4 ml-2" />
                    {editingCategory ? 'تحديث' : 'إضافة'}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setShowAddForm(false);
                      resetForm();
                    }}
                  >
                    إلغاء
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Categories List */}
        <Card>
          <CardHeader>
            <CardTitle>قائمة الأقسام</CardTitle>
          </CardHeader>
          <CardContent>
            {categories.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-slate-500">لا توجد أقسام حالياً</p>
              </div>
            ) : (
              <div className="space-y-4">
                {categories.map((category, index) => {
                  const projectCount = getProjectCount(category.name);
                  return (
                    <div key={index} className="border rounded-lg p-4 hover:bg-slate-50">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-semibold text-lg">{category.name}</h3>
                            <span className="bg-slate-100 px-2 py-1 rounded text-sm">
                              {projectCount} مشروع(projects)
                            </span>
                          </div>
                          {category.description && (
                            <p className="text-slate-600 text-sm">{category.description}</p>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEdit(category)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(category.name)}
                            className="text-red-600 hover:text-red-700"
                            disabled={projectCount > 0}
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

        {/* Projects by Category */}
        <Card>
          <CardHeader>
            <CardTitle>توزيع المشاريع حسب الأقسام</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {categories.map((category, index) => {
                const categoryProjects = projects.filter(p => p.category === category.name);
                return (
                  <div key={index} className="border rounded-lg p-4">
                    <h4 className="font-semibold mb-2">{category.name}</h4>
                    <div className="text-2xl font-bold text-blue-600 mb-2">
                      {categoryProjects.length}
                    </div>
                    <div className="text-sm text-slate-500">
                      {categoryProjects.length > 0 ? (
                        <div>
                          <p>آخر مشروع:</p>
                          <p className="font-medium text-slate-700 truncate">
                            {categoryProjects[0]?.title}
                          </p>
                        </div>
                      ) : (
                        <p>لا توجد مشاريع</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default CategoriesManagement;
