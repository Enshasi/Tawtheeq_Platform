import React, { useEffect, useState } from 'react';
import { 
  Users, 
  MapPin, 
  Bell, 
  TrendingUp, 
  AlertCircle, 
  ChevronRight,
  ArrowUpRight,
  Clock,
  Plus,
  MessageSquare,
  Activity,
  Database,
  Globe,
  Sparkles,
  DollarSign,
  Search
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Link } from 'react-router-dom';
import { GoogleGenAI } from "@google/genai";

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [aiInsight, setAiInsight] = useState<string>("");
  const [isAiLoading, setIsAiLoading] = useState(false);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch('/api/v1/public/stats');
        const data = await res.json();
        setStats(data);
        generateAiInsight(data);
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const generateAiInsight = async (data: any) => {
    if (!process.env.GEMINI_API_KEY) return;
    setIsAiLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3.1-pro-preview",
        contents: `بناءً على إحصائيات منصة توثيق غزة التالية: ${JSON.stringify(data)}، قدم نصيحة واحدة قصيرة جداً (جملة واحدة) للمسؤول حول ما يجب التركيز عليه في التوثيق اليوم. باللغة العربية.`,
      });
      setAiInsight(response.text || "استمر في توثيق الأحداث لضمان دقة البيانات.");
    } catch (error) {
      console.error("AI Insight Error:", error);
    } finally {
      setIsAiLoading(false);
    }
  };

  if (loading) return <div className="flex items-center justify-center h-full">جاري تحميل البيانات...</div>;

  if (!stats) return <div className="flex items-center justify-center h-full text-slate-500">فشل في تحميل البيانات. يرجى المحاولة لاحقاً.</div>;

  const cards = [
    { label: 'إجمالي الشهداء', value: stats.total || 0, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'المناطق الموثقة', value: stats.regions?.length || 0, icon: MapPin, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'أحداث اليوم', value: '12', icon: Bell, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'طلبات التعديل', value: '5', icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50' },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-black text-slate-900">أهلاً بك مجدداً، المسؤول</h1>
          <p className="text-slate-500 text-sm mt-1">إليك ملخص سريع لأداء المنصة اليوم.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-600 shadow-sm">
          <Clock size={16} />
          {new Date().toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
            <div className="flex justify-between items-start">
              <div className={`p-3 rounded-xl ${card.bg} ${card.color} group-hover:scale-110 transition-transform`}>
                <card.icon size={24} />
              </div>
              <div className="flex items-center gap-1 text-emerald-600 text-xs font-bold">
                <ArrowUpRight size={14} />
                +12%
              </div>
            </div>
            <div className="mt-4">
              <h3 className="text-2xl font-black text-slate-900">{card.value}</h3>
              <p className="text-slate-500 text-sm font-medium">{card.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* AI Insights & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-gradient-to-r from-slate-900 to-slate-800 p-8 rounded-[2.5rem] text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/10 rounded-full blur-3xl" />
          <div className="relative z-10 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center">
                <Sparkles size={20} />
              </div>
              <h3 className="text-xl font-black">رؤى الذكاء الاصطناعي</h3>
            </div>
            <p className="text-slate-300 text-lg leading-relaxed font-medium italic">
              {isAiLoading ? "جاري تحليل البيانات..." : aiInsight || "جاري تحليل البيانات لتقديم رؤى دقيقة..."}
            </p>
            <div className="flex gap-4 pt-4">
              <button className="px-6 py-3 bg-white text-slate-900 rounded-xl font-black text-sm hover:bg-slate-100 transition-all">
                تحديث التحليل
              </button>
              <button className="px-6 py-3 bg-white/10 text-white border border-white/20 rounded-xl font-black text-sm hover:bg-white/20 transition-all">
                عرض تقرير مفصل
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-xl space-y-6">
          <h3 className="text-lg font-black text-slate-900">إجراءات سريعة</h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'إضافة شهيد', icon: Plus, color: 'bg-red-50 text-red-600', link: '/admin/martyrs' },
              { label: 'بلاغ حدث', icon: Bell, color: 'bg-amber-50 text-amber-600', link: '/admin/events' },
              { label: 'تحديث خريطة', icon: MapPin, color: 'bg-emerald-50 text-emerald-600', link: '/admin/zones' },
              { label: 'إدارة تبرعات', icon: DollarSign, color: 'bg-blue-50 text-blue-600', link: '/admin/donations' },
            ].map((action, idx) => (
              <Link 
                key={idx} 
                to={action.link}
                className="flex flex-col items-center gap-3 p-4 rounded-2xl border border-slate-100 hover:border-red-100 hover:bg-red-50/30 transition-all group"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${action.color} group-hover:scale-110 transition-transform`}>
                  <action.icon size={24} />
                </div>
                <span className="text-xs font-black text-slate-700">{action.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-bold">نشاط التوثيق الأسبوعي</h3>
            <select className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs font-medium outline-none">
              <option>آخر 7 أيام</option>
              <option>آخر 30 يوم</option>
            </select>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.regions || []}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="region" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  cursor={{ fill: '#f8fafc' }}
                />
                <Bar dataKey="count" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold mb-6">آخر التحديثات</h3>
          <div className="space-y-6">
            {[
              { user: 'أحمد علي', action: 'أضاف شهيداً جديداً', time: 'منذ 5 دقائق', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
              { user: 'سارة محمد', action: 'حدثت منطقة سيطرة', time: 'منذ 12 دقيقة', icon: MapPin, color: 'text-emerald-600', bg: 'bg-emerald-50' },
              { user: 'نظام التوثيق', action: 'حدث أمني جديد في غزة', time: 'منذ ساعة', icon: Bell, color: 'text-amber-600', bg: 'bg-amber-50' },
              { user: 'محمود حسن', action: 'رفع صورة توثيقية', time: 'منذ ساعتين', icon: TrendingUp, color: 'text-indigo-600', bg: 'bg-indigo-50' },
            ].map((item, idx) => (
              <div key={idx} className="flex gap-4">
                <div className={`w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center ${item.bg} ${item.color}`}>
                  <item.icon size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-slate-900 truncate">{item.user}</p>
                  <p className="text-xs text-slate-500">{item.action}</p>
                </div>
                <div className="text-[10px] font-medium text-slate-400 whitespace-nowrap pt-1">
                  {item.time}
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-3 bg-slate-50 text-slate-600 rounded-xl text-xs font-bold hover:bg-slate-100 transition-all flex items-center justify-center gap-2">
            عرض كل النشاطات
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* Platform Health & Feedback Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-12">
        <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-xl space-y-8">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-black text-slate-900">حالة المنصة</h3>
            <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-xs font-black">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              جميع الأنظمة تعمل
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: 'استجابة API', value: '124ms', icon: Activity, color: 'text-blue-600' },
              { label: 'قاعدة البيانات', value: '1.2 GB', icon: Database, color: 'text-indigo-600' },
              { label: 'زوار الموقع الآن', value: '1,245', icon: Globe, color: 'text-emerald-600' },
            ].map((item, idx) => (
              <div key={idx} className="p-6 bg-slate-50 rounded-2xl border border-slate-100 space-y-3">
                <item.icon size={24} className={item.color} />
                <div>
                  <p className="text-2xl font-black text-slate-900">{item.value}</p>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">{item.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-xl space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-black text-slate-900">بلاغات المستخدمين</h3>
            <span className="px-3 py-1 bg-red-50 text-red-600 rounded-full text-xs font-black">3 جديد</span>
          </div>
          <div className="space-y-4">
            {[
              { type: 'خطأ في البيانات', user: 'أحمد س.', message: 'تاريخ الاستشهاد غير دقيق في سجل...', time: 'منذ ساعة' },
              { type: 'اقتراح تحسين', user: 'ليلى م.', message: 'يرجى إضافة خيار البحث بالمنطقة في...', time: 'منذ 3 ساعات' },
              { type: 'خطأ في البيانات', user: 'خالد ر.', message: 'الصورة المرفقة لا تعود للشهيد المذكور...', time: 'منذ يوم' },
            ].map((feedback, idx) => (
              <div key={idx} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2 hover:border-red-100 transition-colors cursor-pointer group">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black text-red-600 uppercase tracking-widest">{feedback.type}</span>
                  <span className="text-[10px] text-slate-400">{feedback.time}</span>
                </div>
                <p className="text-sm font-bold text-slate-900 group-hover:text-red-600 transition-colors">{feedback.message}</p>
                <p className="text-xs text-slate-500">بواسطة: {feedback.user}</p>
              </div>
            ))}
          </div>
          <button className="w-full py-3 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-red-600 transition-all">
            إدارة جميع البلاغات
          </button>
        </div>
      </div>
    </div>
  );
}
