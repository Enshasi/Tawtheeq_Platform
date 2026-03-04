import React, { useState, useEffect } from 'react';
import { Heart, Shield, DollarSign, Users, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function Donations() {
  const [stats, setStats] = useState({ totalAmount: 0, totalCount: 0 });
  const [formData, setFormData] = useState({ donor_name: '', amount: '', message: '' });
  const [status, setStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await fetch('/api/v1/public/donations/stats');
      const data = await res.json();
      setStats(data);
    } catch (error) {
      console.error('Error fetching donation stats:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/v1/public/donations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          amount: parseFloat(formData.amount)
        })
      });
      if (res.ok) {
        setStatus({ type: 'success', message: 'تم استلام طلب التبرع بنجاح. شكراً لمساهمتك.' });
        setFormData({ donor_name: '', amount: '', message: '' });
        fetchStats();
      } else {
        setStatus({ type: 'error', message: 'حدث خطأ أثناء معالجة الطلب.' });
      }
    } catch (error) {
      setStatus({ type: 'error', message: 'فشل الاتصال بالخادم.' });
    } finally {
      setLoading(false);
      setTimeout(() => setStatus(null), 5000);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-24">
      {/* Hero Section */}
      <section className="text-center space-y-8 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-full text-sm font-bold border border-red-100"
        >
          <Heart size={16} fill="currentColor" />
          ساهم في دعم صمود أهلنا
        </motion.div>
        <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tighter leading-tight">
          تبرعك يصنع <span className="text-red-600">فرقاً حقيقياً</span>
        </h1>
        <p className="text-xl text-slate-500 leading-relaxed">
          تذهب جميع التبرعات لدعم العائلات المتضررة، توفير المستلزمات الطبية، ودعم جهود التوثيق الميداني لضمان وصول الحقيقة للعالم.
        </p>
      </section>

      {/* Stats Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center gap-8">
          <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-3xl flex items-center justify-center flex-shrink-0">
            <DollarSign size={40} />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">إجمالي التبرعات</p>
            <h3 className="text-4xl font-black text-slate-900 mt-1">${(stats.totalAmount || 0).toLocaleString()}</h3>
          </div>
        </div>
        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center gap-8">
          <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center flex-shrink-0">
            <Users size={40} />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">عدد المتبرعين</p>
            <h3 className="text-4xl font-black text-slate-900 mt-1">{stats.totalCount} مساهم</h3>
          </div>
        </div>
      </section>

      {/* Solidarity Wall */}
      <section className="space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-black tracking-tight">رسائل التضامن</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">
            كلمات من القلب من جميع أنحاء العالم تدعم صمود أهلنا.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: 'سارة من الأردن', msg: 'قلوبنا معكم، أنتم رمز الصمود والعزة للعالم أجمع.' },
            { name: 'محمد من تونس', msg: 'كل الدعم والمحبة، النصر قريب بإذن الله.' },
            { name: 'فاعل خير من لندن', msg: 'لن ننساكم، وسنستمر في إيصال صوتكم لكل مكان.' },
            { name: 'ليلى من لبنان', msg: 'جرحنا واحد ومصيرنا واحد، الله يحميكم.' },
            { name: 'أحمد من مصر', msg: 'يا جبل ما يهزك ريح، أنتم فخرنا.' },
            { name: 'مريم من كندا', msg: 'العالم يشاهد شجاعتكم، استمروا نحن معكم.' }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm relative group"
            >
              <div className="absolute top-6 right-6 text-red-100 group-hover:text-red-200 transition-colors">
                <Heart size={40} fill="currentColor" />
              </div>
              <div className="relative z-10 space-y-4">
                <p className="text-slate-600 leading-relaxed italic">"{item.msg}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-slate-50">
                  <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 text-xs font-bold">
                    {item.name[0]}
                  </div>
                  <span className="text-sm font-bold text-slate-900">{item.name}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Donation Form & Info */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div className="bg-white p-10 md:p-12 rounded-[3rem] border border-slate-100 shadow-xl space-y-8">
          <h3 className="text-2xl font-black text-slate-900">نموذج التبرع السريع</h3>
          
          {status && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-4 rounded-2xl flex items-center gap-3 ${
                status.type === 'success' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-700 border border-red-100'
              }`}
            >
              {status.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
              <span className="text-sm font-medium">{status.message}</span>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">الاسم (اختياري)</label>
              <input
                type="text"
                placeholder="فاعل خير"
                value={formData.donor_name}
                onChange={(e) => setFormData({ ...formData, donor_name: e.target.value })}
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-red-500 outline-none transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">مبلغ التبرع ($)</label>
              <div className="relative">
                <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input
                  type="number"
                  required
                  min="1"
                  placeholder="50"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  className="w-full p-4 pl-12 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-red-500 outline-none transition-all"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">رسالة دعم (اختياري)</label>
              <textarea
                placeholder="اكتب رسالة تشجيع لأهلنا..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={4}
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-red-500 outline-none transition-all resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-5 bg-red-600 text-white rounded-[2rem] font-black text-xl hover:bg-red-700 transition-all shadow-2xl shadow-red-900/20 flex items-center justify-center gap-3 disabled:opacity-50"
            >
              {loading ? 'جاري المعالجة...' : 'إتمام التبرع الآن'}
              <ArrowRight size={24} />
            </button>
          </form>
        </div>

        <div className="space-y-12">
          <div className="space-y-6">
            <h3 className="text-3xl font-black text-slate-900">أين تذهب تبرعاتك؟</h3>
            <div className="space-y-4">
              {[
                { title: 'دعم العائلات النازحة', desc: 'توفير الطرود الغذائية والمأوى الطارئ للعائلات التي فقدت منازلها.' },
                { title: 'المستلزمات الطبية', desc: 'تأمين الأدوية والمعدات الطبية الأساسية للمستشفيات الميدانية.' },
                { title: 'استمرارية التوثيق', desc: 'دعم فرق الميدان لضمان استمرار توثيق الحقائق والجرائم.' }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-6 p-6 bg-white rounded-[2rem] border border-slate-100 shadow-sm">
                  <div className="w-12 h-12 bg-red-50 text-red-600 rounded-xl flex items-center justify-center flex-shrink-0 font-bold">
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 mb-1">{item.title}</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 p-10 rounded-[3rem] text-white space-y-6 relative overflow-hidden">
            <div className="relative z-10">
              <h4 className="text-xl font-bold flex items-center gap-2">
                <Shield size={20} className="text-red-500" />
                الأمان والشفافية
              </h4>
              <p className="text-slate-400 text-sm leading-relaxed mt-4">
                نلتزم بأعلى معايير الشفافية. يتم نشر تقارير مالية دورية توضح كيفية صرف التبرعات والمشاريع التي تم إنجازها.
              </p>
            </div>
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-red-600/10 rounded-full blur-3xl" />
          </div>
        </div>
      </section>
    </div>
  );
}
