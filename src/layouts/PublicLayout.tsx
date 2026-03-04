import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shield, Menu, X, Map as MapIcon, Users, BarChart3, Info, Bell, Heart, MessageCircle, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import AIAssistant from '../components/AIAssistant.tsx';
import NewsTicker from '../components/NewsTicker.tsx';
import FeedbackModal from '../components/FeedbackModal.tsx';
import { MessageSquare as MessageIcon, AlertTriangle } from 'lucide-react';

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isFeedbackOpen, setIsFeedbackOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'الرئيسية', path: '/', icon: Shield },
    { name: 'الخريطة التفاعلية', path: '/map', icon: MapIcon },
    { name: 'سجل الشهداء', path: '/martyrs', icon: Users },
    { name: 'الإحصائيات', path: '/stats', icon: BarChart3 },
    { name: 'الأحداث الميدانية', path: '/events', icon: Bell },
    { name: 'التبرعات', path: '/donations', icon: Heart },
    { name: 'أثر التبرع', path: '/impact', icon: CheckCircle2 },
    { name: 'عن المنصة', path: '/about', icon: Info },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900" dir="rtl">
      <NewsTicker />
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center gap-3">
              <Link to="/" className="flex items-center gap-3 group">
                <div className="bg-red-600 p-2 rounded-xl text-white group-hover:scale-110 transition-transform">
                  <Shield size={28} />
                </div>
                <span className="text-2xl font-black tracking-tighter text-slate-900">توثيق</span>
              </Link>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    location.pathname === link.path
                      ? 'bg-red-50 text-red-600'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="h-6 w-px bg-slate-200 mx-4" />
              <Link
                to="/admin"
                className="bg-slate-900 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200"
              >
                لوحة التحكم
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 text-slate-600 hover:bg-slate-100 rounded-xl"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-slate-200 overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-slate-600 hover:bg-slate-50"
                  >
                    <link.icon size={20} />
                    {link.name}
                  </Link>
                ))}
                <Link
                  to="/admin"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-bold text-red-600 bg-red-50 mt-4"
                >
                  <Shield size={20} />
                  لوحة التحكم
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="relative">{children}</main>

      <AIAssistant />

      {/* Floating Feedback Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsFeedbackOpen(true)}
        className="fixed bottom-8 right-8 z-50 p-4 bg-white text-slate-900 rounded-full shadow-2xl border border-slate-100 hover:bg-red-50 hover:text-red-600 transition-all group flex items-center gap-3"
      >
        <AlertTriangle size={24} className="group-hover:rotate-12 transition-transform" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 whitespace-nowrap font-bold text-sm">
          أبلغ عن خطأ
        </span>
      </motion.button>

      <FeedbackModal 
        isOpen={isFeedbackOpen} 
        onClose={() => setIsFeedbackOpen(false)} 
      />

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2 space-y-6">
              <div className="flex items-center gap-3">
                <div className="bg-red-600 p-2 rounded-lg text-white">
                  <Shield size={20} />
                </div>
                <span className="text-xl font-bold">توثيق</span>
              </div>
              <p className="text-slate-500 max-w-sm leading-relaxed">
                منصة رقمية مستقلة تهدف لتوثيق الأحداث الميدانية والضحايا في غزة والضاحية الجنوبية لبيروت، لضمان حفظ الذاكرة الجماعية وتوفير مرجع دقيق للحقائق.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6">روابط سريعة</h4>
              <ul className="space-y-4 text-slate-500 text-sm">
                <li><Link to="/map" className="hover:text-red-600 transition-colors">الخريطة التفاعلية</Link></li>
                <li><Link to="/martyrs" className="hover:text-red-600 transition-colors">سجل الشهداء</Link></li>
                <li><Link to="/stats" className="hover:text-red-600 transition-colors">الإحصائيات</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">تواصل معنا</h4>
              <div className="space-y-4">
                <p className="text-slate-500 text-sm leading-relaxed">
                  للمساهمة في التوثيق أو الإبلاغ عن أخطاء، يرجى التواصل معنا.
                </p>
                <div className="flex flex-col gap-3">
                  <a 
                    href="https://wa.me/1234567890" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-600 rounded-xl text-xs font-bold hover:bg-emerald-600 hover:text-white transition-all"
                  >
                    <MessageCircle size={16} />
                    تواصل عبر واتساب
                  </a>
                  <button 
                    onClick={() => setIsFeedbackOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-xl text-xs font-bold hover:bg-red-600 hover:text-white transition-all"
                  >
                    <AlertTriangle size={16} />
                    إبلاغ عن خطأ في البيانات
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-100 mt-12 pt-8 text-center text-slate-400 text-xs">
            &copy; {new Date().getFullYear()} منصة توثيق. جميع الحقوق محفوظة.
          </div>
        </div>
      </footer>
    </div>
  );
}
