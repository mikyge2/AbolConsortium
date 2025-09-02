import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Separator } from '../components/ui/separator';
import { mockBlogPosts, mockContactSubmissions, mockAdminUser } from '../mockData';
import { toast } from 'sonner';
import { 
  LayoutDashboard, 
  FileText, 
  MessageSquare, 
  Settings, 
  LogOut, 
  Plus, 
  Edit, 
  Trash2, 
  Eye,
  Bell,
  Users,
  TrendingUp
} from 'lucide-react';

const AdminDashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [notifications, setNotifications] = useState(mockContactSubmissions.filter(sub => sub.status === 'new'));

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem('adminToken');
    const userData = localStorage.getItem('adminUser');
    
    if (!token || !userData) {
      navigate('/admin/login');
      return;
    }

    setUser(JSON.parse(userData));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    toast.success('Logged out successfully');
    navigate('/admin/login');
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  const sidebarItems = [
    { icon: <LayoutDashboard className="h-5 w-5" />, label: 'Dashboard', path: '/admin/dashboard' },
    { icon: <FileText className="h-5 w-5" />, label: 'Blog Posts', path: '/admin/blog' },
    { icon: <MessageSquare className="h-5 w-5" />, label: 'Messages', path: '/admin/messages', badge: notifications.length },
    { icon: <Settings className="h-5 w-5" />, label: 'Settings', path: '/admin/settings' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg">
        <div className="p-6 border-b">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">A</span>
            </div>
            <div>
              <h2 className="text-lg font-bold text-primary">ABOL Admin</h2>
              <p className="text-sm text-gray-600">Welcome, {user.name}</p>
            </div>
          </div>
        </div>
        
        <nav className="p-4">
          <ul className="space-y-2">
            {sidebarItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center justify-between space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    location.pathname === item.path
                      ? 'bg-primary text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    {item.icon}
                    <span className="font-medium">{item.label}</span>
                  </div>
                  {item.badge && item.badge > 0 && (
                    <Badge className="bg-red-500 text-white text-xs">
                      {item.badge}
                    </Badge>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="absolute bottom-0 w-64 p-4 border-t">
          <Button 
            onClick={handleLogout}
            variant="ghost" 
            className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
          >
            <LogOut className="h-5 w-5 mr-3" />
            Logout
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white shadow-sm border-b p-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-primary">
              {location.pathname === '/admin/dashboard' && 'Dashboard'}
              {location.pathname === '/admin/blog' && 'Blog Management'}
              {location.pathname === '/admin/messages' && 'Contact Messages'}
              {location.pathname === '/admin/settings' && 'Settings'}
            </h1>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Bell className="h-6 w-6 text-gray-600" />
                {notifications.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {notifications.length}
                  </span>
                )}
              </div>
              <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-semibold">
                {user.name.charAt(0)}
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6">
          <Routes>
            <Route path="/dashboard" element={<DashboardContent />} />
            <Route path="/blog" element={<BlogManagement />} />
            <Route path="/messages" element={<MessagesManagement notifications={notifications} setNotifications={setNotifications} />} />
            <Route path="/settings" element={<SettingsContent />} />
            <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

// Dashboard Content Component
const DashboardContent = () => {
  const stats = [
    { title: 'Total Blog Posts', value: mockBlogPosts.length, icon: <FileText className="h-8 w-8 text-primary" /> },
    { title: 'New Messages', value: mockContactSubmissions.filter(sub => sub.status === 'new').length, icon: <MessageSquare className="h-8 w-8 text-secondary" /> },
    { title: 'Total Messages', value: mockContactSubmissions.length, icon: <Users className="h-8 w-8 text-primary" /> },
    { title: 'Blog Comments', value: mockBlogPosts.reduce((acc, post) => acc + post.comments.length, 0), icon: <TrendingUp className="h-8 w-8 text-secondary" /> },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                {stat.title}
              </CardTitle>
              {stat.icon}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-primary">Recent Blog Posts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockBlogPosts.slice(0, 3).map((post) => (
                <div key={post.id} className="flex items-start space-x-3">
                  <img src={post.image} alt={post.title} className="w-12 h-12 object-cover rounded" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-primary truncate">{post.title}</p>
                    <p className="text-xs text-gray-500">{post.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-primary">Recent Messages</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockContactSubmissions.slice(0, 3).map((message) => (
                <div key={message.id} className="border-l-4 border-l-primary pl-3">
                  <p className="text-sm font-medium text-primary">{message.firstName} {message.lastName}</p>
                  <p className="text-xs text-gray-600 truncate">{message.message}</p>
                  <p className="text-xs text-gray-500">{message.date}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

// Blog Management Component
const BlogManagement = () => {
  const [blogPosts, setBlogPosts] = useState(mockBlogPosts);
  const [editingPost, setEditingPost] = useState(null);

  const handleDeletePost = (postId) => {
    setBlogPosts(posts => posts.filter(post => post.id !== postId));
    toast.success('Blog post deleted successfully');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-primary">Blog Posts</h2>
        <Button className="btn-primary">
          <Plus className="h-4 w-4 mr-2" />
          New Post
        </Button>
      </div>

      <div className="grid gap-6">
        {blogPosts.map((post) => (
          <Card key={post.id}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <Badge>{post.category}</Badge>
                    <span className="text-sm text-gray-500">{post.date}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-primary mb-2">{post.title}</h3>
                  <p className="text-gray-600 mb-3">{post.excerpt}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span>By {post.author}</span>
                    <span>{post.comments.length} comments</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2 ml-4">
                  <Button size="sm" variant="outline">
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="outline">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="text-red-600 hover:text-red-700"
                    onClick={() => handleDeletePost(post.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

// Messages Management Component
const MessagesManagement = ({ notifications, setNotifications }) => {
  const [messages, setMessages] = useState(mockContactSubmissions);

  const markAsRead = (messageId) => {
    setMessages(msgs => msgs.map(msg => 
      msg.id === messageId ? { ...msg, status: 'read' } : msg
    ));
    setNotifications(notifications.filter(n => n.id !== messageId));
    toast.success('Message marked as read');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-primary">Contact Messages</h2>
        <Badge className="bg-secondary text-primary">
          {notifications.length} new messages
        </Badge>
      </div>

      <div className="grid gap-4">
        {messages.map((message) => (
          <Card key={message.id} className={message.status === 'new' ? 'border-l-4 border-l-secondary' : ''}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg text-primary">
                  {message.firstName} {message.lastName}
                </CardTitle>
                <div className="flex items-center space-x-2">
                  {message.status === 'new' && (
                    <Badge className="bg-secondary text-primary">New</Badge>
                  )}
                  <span className="text-sm text-gray-500">{message.date}</span>
                </div>
              </div>
              <CardDescription>{message.email}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4">{message.message}</p>
              <div className="flex space-x-2">
                {message.status === 'new' && (
                  <Button 
                    size="sm" 
                    onClick={() => markAsRead(message.id)}
                    className="btn-primary"
                  >
                    Mark as Read
                  </Button>
                )}
                <Button size="sm" variant="outline">
                  Reply
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

// Settings Component
const SettingsContent = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-primary">Settings</h2>
      <Card>
        <CardHeader>
          <CardTitle className="text-primary">Admin Settings</CardTitle>
          <CardDescription>Manage your admin account and preferences</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600">Settings functionality will be implemented in the backend phase.</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminDashboard;