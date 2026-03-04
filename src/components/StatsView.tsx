import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { Users, Baby, User, MapPin, TrendingUp, AlertCircle } from 'lucide-react';

export default function StatsView() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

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

  if (loading) return <div className="h-full flex items-center justify-center">جاري تحميل الإحصائيات...</div>;

  if (!stats) return <div className="h-full flex items-center justify-center text-slate-500">فشل في تحميل الإحصائيات.</div>;

  const COLORS = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#8b5cf6'];

  const summaryCards = [
    { label: 'إجمالي الشهداء', value: stats.total || 0, icon: Users, color: 'bg-red-50 text-red-600 border-red-100' },
    { label: 'أطفال', value: stats.children || 0, icon: Baby, color: 'bg-amber-50 text-amber-600 border-amber-100' },
    { label: 'نساء', value: stats.women || 0, icon: User, color: 'bg-indigo-50 text-indigo-600 border-indigo-100' },
    { label: 'مناطق موثقة', value: stats.regions?.length || 0, icon: MapPin, color: 'bg-emerald-50 text-emerald-600 border-emerald-100' },
  ];

  return (
    <div className="space-y-8">
      {/* Summary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {summaryCards.map((card, idx) => (
          <div key={idx} className={`p-6 rounded-2xl border ${card.color} shadow-sm flex items-center justify-between`}>
            <div>
              <p className="text-sm font-medium opacity-80">{card.label}</p>
              <h3 className="text-3xl font-bold mt-1">{card.value}</h3>
            </div>
            <div className="p-3 bg-white/50 rounded-xl">
              <card.icon size={28} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Region Chart */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <MapPin size={20} className="text-red-500" />
              توزيع الشهداء حسب المنطقة
            </h3>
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
                <Bar dataKey="count" fill="#ef4444" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Demographics Chart */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <TrendingUp size={20} className="text-indigo-500" />
              التركيبة الديموغرافية
            </h3>
          </div>
          <div className="h-[300px] flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: 'أطفال', value: stats.children || 0 },
                    { name: 'نساء', value: stats.women || 0 },
                    { name: 'رجال', value: (stats.total || 0) - (stats.children || 0) - (stats.women || 0) },
                  ]}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {COLORS.map((color, index) => (
                    <Cell key={`cell-${index}`} fill={color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 text-sm pr-8">
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-red-500" /> أطفال</div>
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-amber-500" /> نساء</div>
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-green-500" /> رجال</div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-red-600 text-white p-8 rounded-3xl shadow-xl shadow-red-200 relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <h3 className="text-2xl font-bold mb-4">رسالة المنصة</h3>
          <p className="text-red-50 leading-relaxed">
            تهدف منصة "توثيق" إلى تقديم سجل رقمي دقيق وشامل للأحداث الميدانية والضحايا، لضمان عدم نسيان الحقائق وتوفير مرجع موثوق للباحثين والمنظمات الدولية.
          </p>
        </div>
        <AlertCircle className="absolute -right-10 -bottom-10 w-64 h-64 text-red-500 opacity-20" />
      </div>
    </div>
  );
}
