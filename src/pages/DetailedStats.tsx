import React, { useEffect, useState } from 'react';
import StatsView from '../components/StatsView.tsx';
import { BarChart3, TrendingUp, AlertCircle, Download, Share2, Camera, X } from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';

export default function DetailedStats() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showShareModal, setShowShareModal] = useState(false);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch('/api/v1/public/stats');
        const data = await res.json();
        setStats(data);
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const COLORS = ['#ef4444', '#f59e0b', '#3b82f6', '#10b981', '#8b5cf6', '#f43f5e'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
        <div className="space-y-2">
          <h1 className="text-4xl font-black text-slate-900 tracking-tight flex items-center gap-4">
            <BarChart3 size={36} className="text-red-600" />
            الإحصائيات الحية
          </h1>
          <p className="text-slate-500 text-lg">تحليلات دقيقة للأوضاع الإنسانية والميدانية.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-6 py-3 bg-slate-100 text-slate-600 rounded-xl font-bold text-sm hover:bg-slate-200 transition-all flex items-center gap-2">
            <Download size={18} />
            تصدير التقارير
          </button>
          <button 
            onClick={() => setShowShareModal(true)}
            className="px-6 py-3 bg-red-600 text-white rounded-xl font-bold text-sm hover:bg-red-700 transition-all flex items-center gap-2 shadow-lg shadow-red-900/20"
          >
            <Share2 size={18} />
            مشاركة الإحصائيات
          </button>
        </div>
      </div>

      {/* Main Stats */}
      <StatsView />

      {/* Share Modal */}
      <AnimatePresence>
        {showShareModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowShareModal(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-[3rem] shadow-2xl overflow-hidden p-10 space-y-8"
            >
              <button 
                onClick={() => setShowShareModal(false)}
                className="absolute top-6 left-6 p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors"
              >
                <X size={24} />
              </button>

              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mx-auto">
                  <Camera size={32} />
                </div>
                <h3 className="text-2xl font-black">جاهز للمشاركة</h3>
                <p className="text-slate-500 text-sm">تم تجهيز بطاقة إحصائية مصغرة لمشاركتها على منصات التواصل الاجتماعي.</p>
              </div>

              <div className="bg-slate-900 p-8 rounded-[2rem] text-white space-y-6 border-4 border-red-600/20">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="bg-red-600 p-1.5 rounded-lg">
                      <BarChart3 size={16} />
                    </div>
                    <span className="text-xs font-black uppercase tracking-widest">Tawtheeq Platform</span>
                  </div>
                  <span className="text-[10px] text-slate-500">{new Date().toLocaleDateString('ar-EG')}</span>
                </div>
                
                <div className="space-y-4">
                  <h4 className="text-xl font-bold">إحصائيات غزة اليوم</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                      <p className="text-2xl font-black text-red-500">30,000+</p>
                      <p className="text-[10px] text-slate-400 uppercase font-bold">شهيد موثق</p>
                    </div>
                    <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                      <p className="text-2xl font-black text-amber-500">1,200+</p>
                      <p className="text-[10px] text-slate-400 uppercase font-bold">حدث ميداني</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex justify-between items-center">
                  <p className="text-[10px] text-slate-500 italic">نوثق الحقيقة.. لنحفظ الذاكرة</p>
                  <p className="text-[10px] font-bold text-red-500">tawtheeq.org</p>
                </div>
              </div>

              <div className="space-y-3">
                <button className="w-full py-4 bg-red-600 text-white rounded-2xl font-bold hover:bg-red-700 transition-all flex items-center justify-center gap-2">
                  <Download size={18} />
                  تحميل الصورة
                </button>
                <button className="w-full py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all">
                  نسخ الرابط
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Additional Stats Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-8">
          <h3 className="text-2xl font-black tracking-tight flex items-center gap-3">
            <TrendingUp size={24} className="text-red-600" />
            تطور الأوضاع عبر الزمن
          </h3>
          <div className="h-[300px] w-full">
            {loading ? (
              <div className="h-full flex items-center justify-center text-slate-400 italic">جاري التحميل...</div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={stats?.martyrsByDate || []}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="date" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fill: '#64748b' }}
                  />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="count" 
                    stroke="#ef4444" 
                    strokeWidth={3} 
                    dot={{ r: 4, fill: '#ef4444', strokeWidth: 2, stroke: '#fff' }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
          <p className="text-slate-500 text-sm leading-relaxed">
            يوضح هذا الرسم البياني التغيرات اليومية في أعداد الضحايا والأحداث الميدانية، مما يساعد في فهم وتيرة التصعيد.
          </p>
        </div>

        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-8">
          <h3 className="text-2xl font-black tracking-tight flex items-center gap-3">
            <AlertCircle size={24} className="text-amber-600" />
            توزيع الأحداث حسب النوع
          </h3>
          <div className="h-[300px] w-full">
            {loading ? (
              <div className="h-full flex items-center justify-center text-slate-400 italic">جاري التحميل...</div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stats?.eventsByType || [{ name: 'لا توجد بيانات', value: 1 }]}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {(stats?.eventsByType || []).map((entry: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Legend verticalAlign="bottom" height={36}/>
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
          <p className="text-slate-500 text-sm leading-relaxed">
            تحليل دقيق لأنواع الأحداث الميدانية وتوزيعها، مما يعطي نظرة شاملة عن طبيعة الانتهاكات الموثقة.
          </p>
        </div>
      </div>
    </div>
  );
}
