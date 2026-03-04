import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Map as MapIcon, 
  Bell, 
  Settings, 
  LogOut, 
  ChevronRight,
  Shield,
  Menu,
  X,
  DollarSign,
  MessageSquare
} from 'lucide-react';
import { motion } from 'motion/react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [isCollapsed, setIsCollapsed] = React.useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { name: 'نظرة عامة', path: '/admin', icon: LayoutDashboard },
    { name: 'إدارة الشهداء', path: '/admin/martyrs', icon: Users },
    { name: 'إدارة المناطق', path: '/admin/zones', icon: MapIcon },
    { name: 'إدارة الأحداث', path: '/admin/events', icon: Bell },
    { name: 'إدارة التبرعات', path: '/admin/donations', icon: DollarSign },
    { name: 'بلاغات المستخدمين', path: '/admin/feedback', icon: MessageSquare },
    { name: 'الإعدادات', path: '/admin/settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-slate-100 font-sans" dir="rtl">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: isCollapsed ? 80 : 280 }}
        className="bg-slate-900 text-slate-300 flex flex-col shadow-2xl z-50"
      >
        <div className="p-6 flex items-center gap-3 border-b border-slate-800">
          <div className="bg-red-600 p-2 rounded-xl text-white">
            <Shield size={24} />
          </div>
          {!isCollapsed && (
            <span className="text-xl font-bold text-white tracking-tight">لوحة التحكم</span>
          )}
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-4 p-3.5 rounded-xl transition-all ${
                location.pathname === item.path
                  ? 'bg-red-600 text-white shadow-lg shadow-red-900/20'
                  : 'hover:bg-slate-800 hover:text-white'
              }`}
            >
              <item.icon size={22} />
              {!isCollapsed && <span className="text-sm font-medium">{item.name}</span>}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800 space-y-2">
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="w-full flex items-center gap-4 p-3.5 rounded-xl hover:bg-slate-800 transition-all text-slate-400"
          >
            {isCollapsed ? <ChevronRight size={22} /> : <X size={22} />}
            {!isCollapsed && <span className="text-sm">تصغير القائمة</span>}
          </button>
          <button
            onClick={() => navigate('/')}
            className="w-full flex items-center gap-4 p-3.5 rounded-xl hover:bg-red-900/20 hover:text-red-400 transition-all text-slate-400"
          >
            <LogOut size={22} />
            {!isCollapsed && <span className="text-sm">خروج للموقع</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 shadow-sm">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold text-slate-800">
              {menuItems.find(m => m.path === location.pathname)?.name || 'لوحة التحكم'}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end">
              <span className="text-sm font-bold text-slate-900">المسؤول الرئيسي</span>
              <span className="text-xs text-slate-500">admin@tawtheeq.ps</span>
            </div>
            <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center text-slate-600 font-bold">
              A
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
