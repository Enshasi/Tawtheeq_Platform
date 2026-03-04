import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { 
  Shield, Map as MapIcon, Users, BarChart3, ArrowLeft, Bell, Info, 
  ChevronRight, Play, Heart, Home as HomeIcon, Activity, Droplets, 
  Utensils, School, Hospital, Quote, Flame, Sparkles, Camera, Ghost,
  MessageCircle, Phone, Mail, Zap
} from 'lucide-react';

import SolidarityWall from '../components/SolidarityWall.tsx';
import BeforeAfterSlider from '../components/BeforeAfterSlider';

import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area
} from 'recharts';

const chartData = [
  { name: 'أكتوبر', martyrs: 8000, events: 400 },
  { name: 'نوفمبر', martyrs: 15000, events: 700 },
  { name: 'ديسمبر', martyrs: 21000, events: 900 },
  { name: 'يناير', martyrs: 26000, events: 1100 },
  { name: 'فبراير', martyrs: 30000, events: 1200 },
];

const Counter = ({ value, label }: { value: string, label: string }) => {
  const [count, setCount] = useState(0);
  const target = parseInt(value.replace(/[^0-9]/g, ''));

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target]);

  return (
    <div className="space-y-1">
      <div className="text-4xl font-black tracking-tighter">
        {count.toLocaleString()}{value.includes('+') ? '+' : ''}
      </div>
      <p className="text-slate-500 font-medium text-sm">{label}</p>
    </div>
  );
};

export default function Home() {
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);
  const [candleLit, setCandleLit] = useState(false);
  const [candleCount, setCandleCount] = useState(12458);

  const handleLightCandle = () => {
    if (!candleLit) {
      setCandleLit(true);
      setCandleCount(prev => prev + 1);
    }
  };
  const stats = [
    { label: 'شهيد موثق', value: '30,000+', icon: Users, color: 'text-red-600' },
    { label: 'حدث ميداني', value: '1,200+', icon: Bell, color: 'text-amber-600' },
    { label: 'منطقة سيطرة', value: '45', icon: MapIcon, color: 'text-emerald-600' },
  ];

  const features = [
    {
      title: 'الخريطة التفاعلية',
      desc: 'استكشف مناطق السيطرة وتغيراتها عبر الزمن في غزة والضاحية.',
      link: '/map',
      icon: MapIcon,
      color: 'bg-red-50 text-red-600'
    },
    {
      title: 'سجل الشهداء الرقمي',
      desc: 'قاعدة بيانات شاملة للضحايا مع محرك بحث متطور.',
      link: '/martyrs',
      icon: Users,
      color: 'bg-blue-50 text-blue-600'
    },
    {
      title: 'إحصائيات دقيقة',
      desc: 'رسوم بيانية وتحليلات يومية للأوضاع الإنسانية والميدانية.',
      link: '/stats',
      icon: BarChart3,
      color: 'bg-emerald-50 text-emerald-600'
    }
  ];

  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden bg-slate-950">
        <motion.div 
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://picsum.photos/seed/gaza-rubble/1920/1080?grayscale" 
            alt="Background" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950/80 to-slate-950" />
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center">
          <div className="max-w-4xl mx-auto space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-600/10 text-red-500 rounded-full text-xs font-black uppercase tracking-widest border border-red-500/20 mb-4 animate-bounce">
                <Zap size={14} fill="currentColor" />
                تحديث مباشر: {new Date().toLocaleDateString('ar-EG')}
              </div>
              <h1 className="text-6xl md:text-8xl font-black text-white leading-none tracking-tighter">
                نوثق الحقيقة <br />
                <span className="text-red-600">لنحفظ الذاكرة</span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-300 leading-relaxed max-w-2xl mx-auto font-medium">
                أول منصة جغرافية وإحصائية متكاملة لتوثيق الأحداث الميدانية والضحايا في غزة والضاحية الجنوبية، تعتمد على البيانات الحية والخرائط التفاعلية.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="max-w-xl mx-auto relative group"
            >
              <input 
                type="text" 
                placeholder="ابحث عن اسم شهيد أو منطقة..." 
                className="w-full bg-white/10 border border-white/20 p-6 pr-14 rounded-3xl text-white outline-none focus:ring-2 focus:ring-red-600 transition-all backdrop-blur-md font-bold text-lg"
              />
              <Users className="absolute right-5 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-red-500 transition-colors" size={24} />
              <button className="absolute left-3 top-1/2 -translate-y-1/2 px-6 py-3 bg-red-600 text-white rounded-2xl font-black hover:bg-red-700 transition-all shadow-lg">
                بحث
              </button>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="flex flex-wrap justify-center gap-6"
            >
              <Link to="/map" className="px-10 py-5 bg-red-600 text-white rounded-2xl font-black text-lg hover:bg-red-700 transition-all flex items-center gap-3 shadow-2xl shadow-red-900/40 group">
                استكشف الخريطة التفاعلية
                <ArrowLeft size={24} className="group-hover:translate-x-[-4px] transition-transform" />
              </Link>
              <Link to="/martyrs" className="px-10 py-5 bg-white/5 text-white border border-white/10 rounded-2xl font-black text-lg hover:bg-white/10 transition-all backdrop-blur-md">
                سجل الشهداء
              </Link>
            </motion.div>
          </div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
        >
          <div className="w-6 h-10 border-2 border-current rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-current rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white p-10 rounded-[3rem] shadow-2xl border border-slate-100 text-center space-y-4 group transition-all duration-500"
            >
              <div className={`mx-auto w-20 h-20 rounded-3xl flex items-center justify-center ${stat.color} bg-slate-50 group-hover:scale-110 transition-transform duration-500 shadow-inner`}>
                <stat.icon size={36} />
              </div>
              <Counter value={stat.value} label={stat.label} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center space-y-4"
        >
          <h2 className="text-4xl font-black tracking-tight">أدوات المنصة</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">
            نستخدم أحدث التقنيات الجغرافية والتحليلية لتقديم صورة دقيقة وشاملة للواقع الميداني.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <Link 
                to={feature.link}
                className="group block bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:border-red-100 transition-all duration-500 h-full"
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 ${feature.color} group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 shadow-inner`}>
                  <feature.icon size={32} />
                </div>
                <h3 className="text-2xl font-black mb-4 group-hover:text-red-600 transition-colors">{feature.title}</h3>
                <p className="text-slate-500 leading-relaxed mb-8 font-medium">{feature.desc}</p>
                <div className="flex items-center gap-2 text-red-600 font-bold text-sm">
                  عرض التفاصيل
                  <ChevronRight size={16} className="group-hover:translate-x-[-4px] transition-transform" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Humanitarian Crisis Bento Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center space-y-4"
        >
          <h2 className="text-4xl font-black tracking-tight">الواقع الإنساني في غزة</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">
            الأرقام وحدها لا تصف حجم الكارثة الإنسانية التي يعيشها أكثر من 2 مليون إنسان تحت الحصار والقصف.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl flex flex-col md:flex-row gap-8 items-center group hover:border-red-100 transition-colors"
          >
            <div className="w-24 h-24 bg-red-50 text-red-600 rounded-[2rem] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-inner">
              <Utensils size={48} />
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl font-black text-slate-900">انعدام الأمن الغذائي</h3>
              <p className="text-slate-500 leading-relaxed font-medium">
                أكثر من 90% من سكان قطاع غزة يواجهون مستويات حادة من انعدام الأمن الغذائي. المجاعة تهدد مئات الآلاف من الأطفال والمسنين بسبب منع دخول المساعدات.
              </p>
              <div className="flex gap-4">
                <span className="px-4 py-2 bg-red-50 text-red-600 rounded-xl text-xs font-black">90% من السكان</span>
                <span className="px-4 py-2 bg-slate-50 text-slate-600 rounded-xl text-xs font-black">خطر المجاعة</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-blue-600 p-10 rounded-[3rem] text-white space-y-6 flex flex-col justify-between shadow-xl"
          >
            <Droplets size={48} className="text-blue-200" />
            <div className="space-y-4">
              <h3 className="text-2xl font-black">أزمة المياه</h3>
              <p className="text-blue-100 text-sm leading-relaxed font-medium">
                انخفاض إمدادات المياه بنسبة 95%، مما أجبر العائلات على استخدام مصادر مياه غير آمنة، مسبباً انتشار الأمراض والأوبئة.
              </p>
            </div>
            <div className="pt-4 border-t border-blue-500/30">
              <p className="text-4xl font-black">1.5 لتر</p>
              <p className="text-xs text-blue-200 uppercase font-bold tracking-widest">متوسط حصة الفرد اليومية</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-slate-900 p-10 rounded-[3rem] text-white space-y-6 flex flex-col justify-between shadow-xl"
          >
            <Activity size={48} className="text-emerald-400" />
            <div className="space-y-4">
              <h3 className="text-2xl font-black">انهيار المنظومة الصحية</h3>
              <p className="text-slate-400 text-sm leading-relaxed font-medium">
                خروج معظم المستشفيات عن الخدمة نتيجة القصف المباشر ونقص الوقود والمستلزمات الطبية الأساسية.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800">
              <div>
                <p className="text-3xl font-black text-emerald-400">36</p>
                <p className="text-[10px] text-slate-500 uppercase font-black">مستشفى في غزة</p>
              </div>
              <div>
                <p className="text-3xl font-black text-red-500">12</p>
                <p className="text-[10px] text-slate-500 uppercase font-black">تعمل جزئياً فقط</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl flex flex-col md:flex-row gap-8 items-center group hover:border-amber-100 transition-colors"
          >
            <div className="w-24 h-24 bg-amber-50 text-amber-600 rounded-[2rem] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-inner">
              <HomeIcon size={48} />
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl font-black text-slate-900">النزوح والدمار الشامل</h3>
              <p className="text-slate-500 leading-relaxed font-medium">
                أكثر من 1.9 مليون نازح يعيشون في خيام ومراكز إيواء مكتظة. تم تدمير أو تضرر أكثر من 60% من الوحدات السكنية في قطاع غزة بالكامل.
              </p>
              <div className="flex gap-4">
                <span className="px-4 py-2 bg-amber-50 text-amber-600 rounded-xl text-xs font-black">1.9 مليون نازح</span>
                <span className="px-4 py-2 bg-slate-50 text-slate-600 rounded-xl text-xs font-black">60% دمار سكني</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Infrastructure Impact Stats */}
      <section className="bg-slate-50 py-24 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {[
              { icon: HomeIcon, value: '360,000+', label: 'وحدة سكنية مدمرة', color: 'text-red-600' },
              { icon: School, value: '400+', label: 'مدرسة وجامعة متضررة', color: 'text-blue-600' },
              { icon: Hospital, value: '30+', label: 'مستشفى خرج عن الخدمة', color: 'text-emerald-600' },
              { icon: Users, value: '1,900,000', label: 'نازح داخلياً', color: 'text-amber-600' }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="space-y-4 text-center group"
              >
                <div className="mx-auto w-20 h-20 bg-white rounded-3xl shadow-xl flex items-center justify-center text-red-600 group-hover:rotate-12 transition-transform duration-500 border border-slate-100">
                  <item.icon size={36} className={item.color} />
                </div>
                <Counter value={item.value} label={item.label} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center space-y-4 mb-16"
        >
          <h2 className="text-4xl font-black tracking-tight">التسلسل الزمني للأحداث</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">
            تتبع أهم المحطات والأحداث الميدانية منذ بداية العدوان.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-1/2 -translate-x-1/2 h-full w-1 bg-slate-100 hidden md:block" />
          <div className="space-y-12">
            {[
              { date: '7 أكتوبر', title: 'بداية العدوان', desc: 'انطلاق العمليات العسكرية والقصف المكثف على قطاع غزة.', side: 'right' },
              { date: '17 أكتوبر', title: 'مجزرة مستشفى المعمداني', desc: 'قصف مباشر استهدف ساحة المستشفى مما أدى لارتقاء مئات الشهداء.', side: 'left' },
              { date: '15 نوفمبر', title: 'اقتحام مجمع الشفاء', desc: 'بدء العمليات العسكرية البرية داخل أكبر مجمع طبي في القطاع.', side: 'right' },
              { date: '20 ديسمبر', title: 'تكثيف القصف جنوباً', desc: 'توسع العمليات العسكرية لتشمل المناطق التي أعلن عنها كـ "مناطق آمنة".', side: 'left' },
              { date: '15 يناير', title: 'توسع العمليات البرية', desc: 'دخول القوات البرية لمناطق جديدة في وسط وجنوب القطاع.', side: 'right' }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: item.side === 'right' ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`flex items-center gap-8 ${item.side === 'right' ? 'md:flex-row' : 'md:flex-row-reverse'} flex-col`}
              >
                <div className={`flex-1 w-full ${item.side === 'right' ? 'md:text-left' : 'md:text-right'} text-center`}>
                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl hover:border-red-100 transition-all group">
                    <span className="text-red-600 font-black text-sm uppercase tracking-widest mb-2 block">{item.date}</span>
                    <h4 className="text-2xl font-black text-slate-900 mb-3 group-hover:text-red-600 transition-colors">{item.title}</h4>
                    <p className="text-slate-500 leading-relaxed font-medium">{item.desc}</p>
                  </div>
                </div>
                <div className="w-12 h-12 bg-red-600 rounded-full border-4 border-white shadow-xl z-10 flex-shrink-0 hidden md:flex items-center justify-center text-white">
                  <Activity size={20} />
                </div>
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Data Visualization Section */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center space-y-4"
          >
            <h2 className="text-4xl font-black tracking-tight">التحليل البياني للعدوان</h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">
              رسوم بيانية توضح تصاعد أعداد الضحايا والأحداث الميدانية الموثقة.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-slate-50 p-8 rounded-[3rem] border border-slate-100 shadow-xl space-y-8"
            >
              <h3 className="text-2xl font-black text-slate-900">تصاعد أعداد الشهداء</h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorMartyrs" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                    <Tooltip 
                      contentStyle={{backgroundColor: '#fff', borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                      itemStyle={{color: '#ef4444', fontWeight: 'bold'}}
                    />
                    <Area type="monotone" dataKey="martyrs" stroke="#ef4444" strokeWidth={4} fillOpacity={1} fill="url(#colorMartyrs)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-slate-50 p-8 rounded-[3rem] border border-slate-100 shadow-xl space-y-8"
            >
              <h3 className="text-2xl font-black text-slate-900">الأحداث الميدانية الموثقة</h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                    <Tooltip 
                      contentStyle={{backgroundColor: '#fff', borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                      itemStyle={{color: '#3b82f6', fontWeight: 'bold'}}
                    />
                    <Line type="monotone" dataKey="events" stroke="#3b82f6" strokeWidth={4} dot={{r: 6, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff'}} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* The Price of Silence Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-red-600 rounded-[4rem] p-12 md:p-20 text-white text-center space-y-8 relative overflow-hidden shadow-2xl shadow-red-900/40"
        >
          <div className="absolute inset-0 opacity-10">
            <img src="https://picsum.photos/seed/gaza-crowd/1200/600?grayscale" alt="Crowd" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <h2 className="text-4xl md:text-6xl font-black tracking-tight">ثمن الصمت.. أرواح بريئة</h2>
            <p className="text-xl text-red-100 leading-relaxed font-medium">
              كل دقيقة تمر من الصمت العالمي، تعني فقدان المزيد من الأرواح، والمزيد من الأطفال الذين لن يروا النور مرة أخرى. توثيقنا هو صرخة في وجه النسيان.
            </p>
            <div className="pt-8 flex flex-wrap justify-center gap-6">
              <div className="px-8 py-4 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 group hover:bg-white/20 transition-colors">
                <p className="text-4xl font-black">100+</p>
                <p className="text-xs uppercase font-black text-red-200 tracking-widest">شهيد يومياً</p>
              </div>
              <div className="px-8 py-4 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 group hover:bg-white/20 transition-colors">
                <p className="text-4xl font-black">10,000+</p>
                <p className="text-xs uppercase font-black text-red-200 tracking-widest">طفل مفقود</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Dreams Cut Short Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center space-y-4 mb-16"
        >
          <h2 className="text-4xl font-black tracking-tight">أحلام لم تكتمل</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">
            خلف كل اسم في سجلنا، كان هناك طفل يحلم بمستقبل لم يأتِ أبداً.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { name: 'يوسف (7 سنوات)', dream: 'كان يحلم بأن يصبح رائد فضاء ليكتشف النجوم بعيداً عن ضجيج الطائرات.', color: 'bg-indigo-50 text-indigo-700' },
            { name: 'ليان (12 سنة)', dream: 'كانت تعشق العزف على الكمان وتتمنى أن تعزف في دار الأوبرا يوماً ما.', color: 'bg-pink-50 text-pink-700' },
            { name: 'عمر (10 سنوات)', dream: 'كان يجمع صوره وهو يلعب كرة القدم، يحلم بأن يكون هداف المنتخب.', color: 'bg-emerald-50 text-emerald-700' },
            { name: 'مريم (5 سنوات)', dream: 'كانت تحب تلوين الفراشات، وتتمنى أن تطير مثلها فوق الأسوار.', color: 'bg-amber-50 text-amber-700' }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className={`${item.color} p-8 rounded-[2.5rem] border border-current/10 space-y-6 relative group overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500`}
            >
              <div className="absolute -bottom-4 -right-4 opacity-10 group-hover:scale-150 transition-transform duration-700">
                <Sparkles size={120} />
              </div>
              <div className="relative z-10 space-y-4">
                <h4 className="text-xl font-black">{item.name}</h4>
                <p className="text-sm leading-relaxed opacity-80 font-bold italic">"{item.dream}"</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Human Stories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-red-50 rounded-[4rem] p-8 md:p-16 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center border border-red-100 shadow-xl"
        >
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white text-red-600 rounded-full text-xs font-black uppercase tracking-widest border border-red-200 shadow-sm">
              <Heart size={14} fill="currentColor" />
              قصص من الذاكرة
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              خلف كل رقم <br />
              <span className="text-red-600">حياة وأحلام</span>
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed font-medium">
              هؤلاء ليسوا مجرد أرقام في إحصائية، بل هم أطفال وشباب وآباء كانت لهم أحلام وضحكات وخطط للمستقبل. نحن هنا لنحفظ هذه القصص من النسيان.
            </p>
            <Link to="/martyrs" className="inline-flex items-center gap-3 px-10 py-5 bg-red-600 text-white rounded-2xl font-black hover:bg-red-700 transition-all shadow-2xl shadow-red-900/40 group">
              تصفح جدار الذاكرة
              <ArrowLeft size={24} className="group-hover:translate-x-[-4px] transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.05, rotate: i % 2 === 0 ? 3 : -3 }}
                className="aspect-square bg-white rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white relative group"
              >
                <img 
                  src={`https://picsum.photos/seed/gaza-child-${i}/400/400?grayscale`} 
                  alt="Story" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <p className="text-white text-sm font-black italic">"كان يحب الرسم..."</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Memorial Wall Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center space-y-4 mb-16"
        >
          <h2 className="text-4xl font-black tracking-tight">جدار الخلود الرقمي</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">
            نخلد ذكرى من رحلوا، لن تبقى أسماؤهم مجرد أرقام، بل قصصاً تروى للأجيال.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 6) * 0.05 }}
              whileHover={{ scale: 1.05, zIndex: 10 }}
              className="aspect-[3/4] bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-100 group relative cursor-pointer"
            >
              <img 
                src={`https://picsum.photos/seed/martyr-${i}/300/400?grayscale`} 
                alt="Martyr" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                <p className="text-white text-xs font-black">الشهيد {i}</p>
                <p className="text-red-400 text-[10px] font-bold">رحمه الله</p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link to="/martyrs" className="inline-flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-2xl font-black hover:bg-red-600 transition-all shadow-xl">
            عرض السجل الكامل للشهداء
            <ArrowLeft size={20} />
          </Link>
        </div>
      </section>

      {/* Impact Preview Section */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-end gap-8"
          >
            <div className="space-y-4">
              <h2 className="text-4xl font-black tracking-tight">أثر تبرعاتكم الميداني</h2>
              <p className="text-slate-500 max-w-xl text-lg font-medium">
                شاهد كيف تساهم مساهماتكم في تخفيف المعاناة وتوفير الاحتياجات الأساسية للعائلات.
              </p>
            </div>
            <Link to="/impact" className="px-10 py-5 bg-slate-900 text-white rounded-2xl font-black hover:bg-red-600 transition-all shadow-2xl shadow-slate-900/20 group">
              شاهد التفاصيل الكاملة
              <ChevronRight size={20} className="inline-block mr-2 group-hover:translate-x-[-4px] transition-transform" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'توزيع السلال الغذائية', stats: '5,000+ عائلة', image: 'https://picsum.photos/seed/food-aid-home/400/300?grayscale' },
              { title: 'توفير المستلزمات الطبية', stats: '12 مستشفى ميداني', image: 'https://picsum.photos/seed/medical-aid-home/400/300?grayscale' },
              { title: 'كسوة الشتاء للأطفال', stats: '8,500 طفل', image: 'https://picsum.photos/seed/winter-aid-home/400/300?grayscale' }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-[3rem] overflow-hidden shadow-xl border border-slate-100 group hover:shadow-2xl transition-all duration-500"
              >
                <div className="relative h-48 overflow-hidden">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale group-hover:grayscale-0" referrerPolicy="no-referrer" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                    <p className="text-white font-black text-xl">{item.stats}</p>
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-black text-slate-900 group-hover:text-red-600 transition-colors">{item.title}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Before & After: The Loss of Home */}
      <section className="bg-slate-900 py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-black text-white tracking-tight">غزة.. ما قبل وما بعد</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              لم ندمر فقط المباني، بل دمرنا ذكريات، وشوارع، وحياة كانت تنبض بالجمال. اسحب الشريط للمقارنة.
            </p>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto"
          >
            <BeforeAfterSlider 
              beforeImage="https://picsum.photos/seed/gaza-city-view/1200/800"
              afterImage="https://picsum.photos/seed/gaza-destruction-ruins/1200/800?grayscale"
              beforeLabel="قبل العدوان"
              afterLabel="بعد العدوان"
            />
          </motion.div>
        </div>
      </section>

      {/* Interactive Solidarity: Light a Candle */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-[4rem] p-12 md:p-20 border border-slate-100 shadow-2xl text-center space-y-10 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent" />
          
          <div className="max-w-2xl mx-auto space-y-6 relative z-10">
            <div className="w-24 h-24 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center mx-auto shadow-inner mb-8">
              <Flame size={48} className={`${candleLit ? 'animate-bounce' : 'animate-pulse'}`} />
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">أوقد شمعة تضامن</h2>
            <p className="text-lg text-slate-500 leading-relaxed">
              بضغطة زر واحدة، أرسل رسالة صامتة لأهلنا في غزة والضاحية بأنك معهم، وأن نور الأمل لن ينطفئ أبداً.
            </p>
            
            <div className="pt-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLightCandle}
                disabled={candleLit}
                className={`px-12 py-6 rounded-[2.5rem] font-black text-xl transition-all shadow-2xl flex items-center justify-center gap-4 mx-auto group ${
                  candleLit 
                  ? 'bg-emerald-500 text-white shadow-emerald-500/20' 
                  : 'bg-slate-900 text-white hover:bg-red-600 shadow-slate-900/20'
                }`}
              >
                {candleLit ? <Sparkles size={28} /> : <Flame size={28} className="group-hover:text-amber-400 transition-colors" />}
                {candleLit ? 'تم إيقاد الشمعة بنجاح' : 'أوقد شمعة الآن'}
              </motion.button>
              <p className="mt-6 text-sm font-bold text-slate-400 uppercase tracking-widest">
                تم إيقاد <span className="text-red-600">{candleCount.toLocaleString()}</span> شمعة حول العالم
              </p>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl" />
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-red-500/5 rounded-full blur-3xl" />
        </motion.div>
      </section>

      <SolidarityWall />

      {/* Resource Hub Section */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-end gap-8"
          >
            <div className="space-y-4">
              <h2 className="text-4xl font-black tracking-tight">مركز الموارد والنشاط</h2>
              <p className="text-slate-500 max-w-xl text-lg font-medium">
                حمل وشارك المواد الإعلامية والتقارير الموثقة للمساهمة في نشر الحقيقة في مجتمعك.
              </p>
            </div>
            <button className="px-10 py-5 bg-red-600 text-white rounded-2xl font-black hover:bg-red-700 transition-all shadow-2xl shadow-red-900/20 group">
              تصفح كل الموارد
              <ChevronRight size={20} className="inline-block mr-2 group-hover:translate-x-[-4px] transition-transform" />
            </button>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'مجموعة ملصقات "لن ننسى"', type: 'PDF / PNG', size: '24 MB', icon: Camera },
              { title: 'تقرير الإحصائيات الشهري', type: 'PDF', size: '4.2 MB', icon: BarChart3 },
              { title: 'خرائط مناطق النزوح المحدثة', type: 'High-Res Image', size: '12 MB', icon: MapIcon }
            ].map((item, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-xl hover:shadow-2xl transition-all flex items-center gap-6 group"
              >
                <div className="w-20 h-20 bg-slate-50 text-slate-400 rounded-3xl flex items-center justify-center group-hover:bg-red-50 group-hover:text-red-600 transition-colors shadow-inner">
                  <item.icon size={36} />
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-black text-slate-900 mb-1 group-hover:text-red-600 transition-colors">{item.title}</h4>
                  <p className="text-xs text-slate-400 uppercase font-black tracking-widest">{item.type} • {item.size}</p>
                </div>
                <button className="p-4 bg-slate-50 text-slate-600 rounded-2xl hover:bg-red-600 hover:text-white transition-all shadow-sm">
                  <ArrowLeft size={24} className="rotate-180" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="bg-slate-900 py-24 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8 relative z-10"
          >
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">لماذا منصة توثيق؟</h2>
            <div className="space-y-6">
              {[
                { title: 'دقة البيانات', desc: 'نعتمد على مصادر ميدانية موثوقة وفريق تدقيق متخصص.' },
                { title: 'الشفافية الكاملة', desc: 'جميع البيانات متاحة للجمهور والباحثين مع توثيق المصادر.' },
                { title: 'التحديث المستمر', desc: 'يتم تحديث الخرائط والإحصائيات على مدار الساعة.' }
              ].map((item, idx) => (
                <motion.div 
                  key={idx} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex gap-6 group"
                >
                  <div className="flex-shrink-0 w-14 h-14 bg-red-600 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg group-hover:scale-110 transition-transform">
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="text-xl font-black text-white mb-2 group-hover:text-red-500 transition-colors">{item.title}</h4>
                    <p className="text-slate-400 leading-relaxed font-medium">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-video rounded-[3rem] overflow-hidden shadow-2xl border border-white/10 group cursor-pointer relative">
              <img 
                src="https://picsum.photos/seed/destroyed-hospital/800/600?grayscale" 
                alt="Mission" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center group-hover:bg-slate-900/20 transition-colors">
                <motion.div 
                  whileHover={{ scale: 1.1 }}
                  className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-red-600 shadow-2xl"
                >
                  <Play size={40} fill="currentColor" />
                </motion.div>
              </div>
            </div>
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-red-600/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-600/20 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-slate-900 rounded-[4rem] p-12 md:p-20 text-center space-y-8 relative overflow-hidden shadow-2xl"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl" />
          
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">ابقَ على اطلاع</h2>
            <p className="text-lg text-slate-400 leading-relaxed">
              اشترك في نشرتنا الإخبارية لتصلك آخر التحديثات الميدانية والتقارير الموثقة مباشرة عبر بريدك الإلكتروني.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 pt-4">
              <input 
                type="email" 
                placeholder="بريدك الإلكتروني" 
                className="flex-1 bg-white/5 border border-white/10 p-5 rounded-2xl outline-none focus:ring-2 focus:ring-red-600 transition-all text-white font-medium"
              />
              <button className="px-10 py-5 bg-red-600 text-white rounded-2xl font-black hover:bg-red-700 transition-all shadow-2xl shadow-red-900/40">
                اشترك الآن
              </button>
            </form>
            <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">نحن نحترم خصوصيتك. يمكنك إلغاء الاشتراك في أي وقت.</p>
          </div>
        </motion.div>
      </section>

      {/* Contact Us Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 mb-12">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-slate-950 rounded-[4rem] p-12 md:p-20 text-white grid grid-cols-1 lg:grid-cols-2 gap-16 items-center shadow-2xl relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-20">
            <img src="https://picsum.photos/seed/gaza-map-dark/1200/800?grayscale" alt="Map" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div className="space-y-12 relative z-10">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-6xl font-black tracking-tight">تواصل معنا</h2>
              <p className="text-xl text-slate-400 leading-relaxed font-medium">
                هل لديك معلومات تود توثيقها؟ أو ترغب في المساهمة في فريقنا الميداني؟ نحن هنا للاستماع إليك.
              </p>
            </div>
            <div className="space-y-8">
              <motion.a 
                whileHover={{ x: -10 }}
                href="https://wa.me/1234567890" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-6 group"
              >
                <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-3xl flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-all shadow-inner">
                  <MessageCircle size={32} />
                </div>
                <div>
                  <h4 className="font-black text-2xl">واتساب</h4>
                  <p className="text-slate-500 font-bold">تواصل مباشر وسريع</p>
                </div>
              </motion.a>
              <motion.div 
                whileHover={{ x: -10 }}
                className="flex items-center gap-6 group cursor-pointer"
              >
                <div className="w-16 h-16 bg-blue-500/10 text-blue-500 rounded-3xl flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-all shadow-inner">
                  <Mail size={32} />
                </div>
                <div>
                  <h4 className="font-black text-2xl">البريد الإلكتروني</h4>
                  <p className="text-slate-500 font-bold">contact@tawtheeq.org</p>
                </div>
              </motion.div>
            </div>
          </div>
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-xl p-10 rounded-[3rem] border border-white/10 space-y-8 relative z-10 shadow-2xl"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 mr-2">الاسم</label>
                <input type="text" placeholder="اسمك الكامل" className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl outline-none focus:ring-2 focus:ring-red-600 transition-all font-medium" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 mr-2">البريد</label>
                <input type="email" placeholder="example@mail.com" className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl outline-none focus:ring-2 focus:ring-red-600 transition-all font-medium" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400 mr-2">الموضوع</label>
              <input type="text" placeholder="كيف يمكننا مساعدتك؟" className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl outline-none focus:ring-2 focus:ring-red-600 transition-all font-medium" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400 mr-2">الرسالة</label>
              <textarea placeholder="اكتب رسالتك هنا..." rows={4} className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl outline-none focus:ring-2 focus:ring-red-600 transition-all resize-none font-medium"></textarea>
            </div>
            <button className="w-full py-6 bg-red-600 text-white rounded-2xl font-black text-lg hover:bg-red-700 transition-all shadow-2xl shadow-red-900/40 flex items-center justify-center gap-3 group">
              إرسال الرسالة
              <ArrowLeft size={24} className="group-hover:translate-x-[-4px] transition-transform" />
            </button>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
