import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Mail,
  Trash2,
  Eye,
  RefreshCw,
  Search,
  MessageCircle,
  CheckCircle2,
  X,
  MailOpen,
  Archive
} from 'lucide-react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://metacodecx.com';

const statusConfig = {
  new: { label: 'جديد', color: 'bg-blue-100 text-blue-800', icon: Mail },
  read: { label: 'مقروء', color: 'bg-yellow-100 text-yellow-800', icon: MailOpen },
  replied: { label: 'تم الرد', color: 'bg-green-100 text-green-800', icon: CheckCircle2 },
  archived: { label: 'مؤرشف', color: 'bg-gray-100 text-gray-800', icon: Archive }
};

interface ContactMessage {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  status: 'new' | 'read' | 'replied' | 'archived';
  created_at: string;
}

const ContactMessagesManagement = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [stats, setStats] = useState({ total: 0, new_count: 0, read_count: 0, replied_count: 0 });
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);

  useEffect(() => {
    fetchMessages();
    fetchStats();
  }, []);

  const fetchMessages = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();
      if (data.success) {
        setMessages(data.data);
      }
    } catch (error) {
      console.error('Error fetching messages:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/contact/stats`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();
      if (data.success) {
        setStats(data.data);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const updateStatus = async (messageId: number, newStatus: string) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/contact/${messageId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });

      if (response.ok) {
        fetchMessages();
        fetchStats();
      }
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const handleDelete = async (messageId: number) => {
    if (!confirm('هل أنت متأكد من حذف هذه الرسالة؟')) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/contact/${messageId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        fetchMessages();
        fetchStats();
      }
    } catch (error) {
      console.error('Error deleting message:', error);
    }
  };

  const handleViewMessage = (message: ContactMessage) => {
    setSelectedMessage(message);
    setViewDialogOpen(true);

    // Mark as read if it's new
    if (message.status === 'new') {
      updateStatus(message.id, 'read');
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-EG', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusBadge = (status: string) => {
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.new;
    const Icon = config.icon;
    return (
      <Badge variant="secondary" className={config.color}>
        <Icon className="h-3 w-3 ml-1" />
        {config.label}
      </Badge>
    );
  };

  const filteredMessages = messages.filter(message => {
    const matchesSearch =
      message.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      message.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      message.subject.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'all' || message.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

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
            <h1 className="text-3xl font-bold text-slate-900">رسائل التواصل</h1>
            <p className="text-slate-500 mt-1">إدارة رسائل التواصل الواردة</p>
          </div>
          <Button
            variant="outline"
            onClick={() => { fetchMessages(); fetchStats(); }}
          >
            <RefreshCw className="h-4 w-4 ml-2" />
            تحديث
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">إجمالي الرسائل</p>
                  <p className="text-2xl font-bold text-slate-900">{stats.total}</p>
                </div>
                <div className="h-12 w-12 bg-blue-50 rounded-lg flex items-center justify-center">
                  <Mail className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">رسائل جديدة</p>
                  <p className="text-2xl font-bold text-slate-900">{stats.new_count}</p>
                </div>
                <div className="h-12 w-12 bg-green-50 rounded-lg flex items-center justify-center">
                  <MessageCircle className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">مقروءة</p>
                  <p className="text-2xl font-bold text-slate-900">{stats.read_count}</p>
                </div>
                <div className="h-12 w-12 bg-yellow-50 rounded-lg flex items-center justify-center">
                  <MailOpen className="h-6 w-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">تم الرد</p>
                  <p className="text-2xl font-bold text-slate-900">{stats.replied_count}</p>
                </div>
                <div className="h-12 w-12 bg-purple-50 rounded-lg flex items-center justify-center">
                  <CheckCircle2 className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  placeholder="البحث في الرسائل..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pr-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="فلترة حسب الحالة" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">الكل</SelectItem>
                  <SelectItem value="new">جديد</SelectItem>
                  <SelectItem value="read">مقروء</SelectItem>
                  <SelectItem value="replied">تم الرد</SelectItem>
                  <SelectItem value="archived">مؤرشف</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Messages List */}
        <Card>
          <CardHeader>
            <CardTitle>قائمة الرسائل</CardTitle>
          </CardHeader>
          <CardContent>
            {filteredMessages.length === 0 ? (
              <div className="text-center py-8">
                <Mail className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500">لا توجد رسائل</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredMessages.map((message) => (
                  <div
                    key={message.id}
                    className={`border rounded-lg p-4 hover:bg-slate-50 transition-colors ${message.status === 'new' ? 'bg-blue-50/50 border-blue-200' : ''
                      }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold text-lg">{message.name}</h3>
                          {getStatusBadge(message.status)}
                          {message.status === 'new' && (
                            <Badge variant="secondary" className="bg-red-100 text-red-800">
                              جديد
                            </Badge>
                          )}
                        </div>
                        <p className="text-slate-600 font-medium mb-1">{message.subject}</p>
                        <p className="text-slate-500 text-sm line-clamp-2 mb-2">{message.message}</p>
                        <div className="flex items-center gap-4 text-sm text-slate-400">
                          <span>{message.email}</span>
                          {message.phone && (
                            <span>• {message.phone}</span>
                          )}
                          <span>• {formatDate(message.created_at)}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Dialog open={viewDialogOpen && selectedMessage?.id === message.id} onOpenChange={setViewDialogOpen}>
                          <DialogTrigger asChild>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleViewMessage(message)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>تفاصيل الرسالة</DialogTitle>
                            </DialogHeader>
                            {selectedMessage && (
                              <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                  <div>
                                    <h3 className="font-bold text-lg">{selectedMessage.name}</h3>
                                    <p className="text-slate-500">{selectedMessage.email}</p>
                                  </div>
                                  {getStatusBadge(selectedMessage.status)}
                                </div>

                                <div className="border-t pt-4">
                                  <h4 className="font-semibold mb-2">الموضوع:</h4>
                                  <p className="text-slate-700">{selectedMessage.subject}</p>
                                </div>

                                <div className="border-t pt-4">
                                  <h4 className="font-semibold mb-2">الرسالة:</h4>
                                  <p className="text-slate-700 whitespace-pre-wrap">{selectedMessage.message}</p>
                                </div>

                                {selectedMessage.phone && (
                                  <div className="border-t pt-4">
                                    <h4 className="font-semibold mb-2">رقم الهاتف:</h4>
                                    <p className="text-slate-700" dir="ltr">{selectedMessage.phone}</p>
                                  </div>
                                )}

                                <div className="border-t pt-4 text-sm text-slate-400">
                                  تاريخ الإرسال: {formatDate(selectedMessage.created_at)}
                                </div>

                                <div className="flex gap-2 pt-4">
                                  <Select
                                    value={selectedMessage.status}
                                    onValueChange={(value) => {
                                      updateStatus(selectedMessage.id, value);
                                      setSelectedMessage({ ...selectedMessage, status: value as any });
                                    }}
                                  >
                                    <SelectTrigger className="w-[200px]">
                                      <SelectValue placeholder="تغيير الحالة" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="new">جديد</SelectItem>
                                      <SelectItem value="read">مقروء</SelectItem>
                                      <SelectItem value="replied">تم الرد</SelectItem>
                                      <SelectItem value="archived">مؤرشف</SelectItem>
                                    </SelectContent>
                                  </Select>

                                  <Button
                                    variant="outline"
                                    onClick={() => window.open(`mailto:${selectedMessage.email}`)}
                                  >
                                    الرد عبر البريد
                                  </Button>
                                </div>
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>

                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDelete(message.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default ContactMessagesManagement;
