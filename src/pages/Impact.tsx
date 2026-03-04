import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Heart, CheckCircle2, Users, Home, Utensils, Hospital, ArrowLeft, Quote, Globe, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

const ImpactCounter = ({ value, label, suffix = "" }: { value: number, label: string, suffix?: string }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = value / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [value]);

  return (
    <div className="text-center space-y-2">
      <div className="text-4xl md:text-5xl font-black text-red-600 tracking-tighter">
        {count.toLocaleString()}{suffix}
      </div>
      <p className="text-slate-500 font-bold text-sm uppercase tracking-widest">{label}</p>
    </div>
  );
};

const impactItems = [
  {
    title: "توزيع السلال الغذائية",
    description: "تم توزيع أكثر من 5000 سلة غذائية متكاملة للعائلات النازحة في مراكز الإيواء جنوب قطاع غزة.",
    image: "https://picsum.photos/seed/food-aid/800/600?grayscale",
    category: "إغاثة غذائية",
    icon: Utensils,
    stats: "5,000+ عائلة"
  },
  {
    title: "توفير المستلزمات الطبية",
    description: "دعم المستشفيات الميدانية بالأدوية والمستلزمات الجراحية الطارئة لإنقاذ حياة الجرحى.",
    image: "https://picsum.photos/seed/medical-aid/800/600?grayscale",
    category: "دعم طبي",
    icon: Hospital,
    stats: "12 مستشفى ميداني"
  },
  {
    title: "ترميم الخيام ومراكز الإيواء",
    description: "تجهيز وتدعيم الخيام لمواجهة الظروف الجوية القاسية وتوفير الحد الأدنى من الكرامة للنازحين.",
    image: "https://picsum.photos/seed/shelter-aid/800/600?grayscale",
    category: "إيواء",
    icon: Home,
    stats: "1,200 خيمة"
  },
  {
    title: "كسوة الشتاء للأطفال",
    description: "توزيع ملابس شتوية وأغطية لآلاف الأطفال الذين يعيشون في العراء والخيام.",
    image: "https://picsum.photos/seed/winter-aid/800/600?grayscale",
    category: "كسوة",
    icon: Heart,
    stats: "8,500 طفل"
  },
  {
    title: "مشاريع المياه الصالحة للشرب",
    description: "تشغيل محطات تحلية مياه متنقلة وتوزيع مياه صالحة للشرب في مناطق النزوح المكتظة.",
    image: "https://picsum.photos/seed/water-aid/800/600?grayscale",
    category: "مياه",
    icon: Users,
    stats: "20,000 لتر يومياً"
  },
  {
    title: "دعم نفسي للأطفال",
    description: "تنظيم فعاليات ترفيهية وجلسات دعم نفسي للأطفال للتخفيف من آثار الصدمات الناتجة عن القصف.",
    image: "https://picsum.photos/seed/kids-aid/800/600?grayscale",
    category: "دعم نفسي",
    icon: Users,
    stats: "3,000+ طفل"
  }
];

export default function Impact() {
  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 opacity-50">
          <img 
            src="https://picsum.photos/seed/impact-hero/1920/1080?grayscale" 
            alt="Impact Hero" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-slate-900/80 to-slate-900" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-full text-xs font-black uppercase tracking-widest shadow-lg shadow-red-900/20">
              <CheckCircle2 size={16} />
              أثر تبرعاتكم
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white tracking-tight leading-tight">
              عطاؤكم.. <br />
              <span className="text-red-500">يصنع الفرق</span>
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
              بفضل مساهماتكم الكريمة، استطعنا الوصول إلى آلاف العائلات وتقديم الدعم الضروري لهم وسط أصعب الظروف. هذه هي الحقيقة التي صنعتموها.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Impact Stats Summary */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-30">
        <div className="bg-white rounded-[3rem] p-10 shadow-2xl border border-slate-100 grid grid-cols-2 md:grid-cols-4 gap-8">
          <ImpactCounter value={50000} label="وجبة غذائية" suffix="+" />
          <ImpactCounter value={15000} label="مستفيد طبي" suffix="+" />
          <ImpactCounter value={2500} label="مأوى مؤقت" />
          <ImpactCounter value={12000} label="طفل مدعوم" suffix="+" />
        </div>
      </section>

      {/* Impact Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {impactItems.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-[3rem] overflow-hidden shadow-xl border border-slate-100 group hover:shadow-2xl transition-all duration-500"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale group-hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 right-6 px-4 py-2 bg-white/90 backdrop-blur-md rounded-2xl text-slate-900 text-xs font-black shadow-sm flex items-center gap-2">
                  <item.icon size={14} className="text-red-600" />
                  {item.category}
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                  <p className="text-white font-black text-2xl">{item.stats}</p>
                </div>
              </div>
              <div className="p-8 space-y-4">
                <h3 className="text-2xl font-black text-slate-900 group-hover:text-red-600 transition-colors">{item.title}</h3>
                <p className="text-slate-500 leading-relaxed text-sm">
                  {item.description}
                </p>
                <div className="pt-4 border-t border-slate-50 flex justify-between items-center">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">تم التنفيذ بنجاح</span>
                  <div className="w-8 h-8 bg-slate-50 rounded-full flex items-center justify-center text-red-600">
                    <CheckCircle2 size={16} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-slate-900 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-black text-white tracking-tight">رسائل من المستفيدين</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              كلمات شكر وامتنان من العائلات التي وصلت إليها مساعداتكم.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { name: 'أبو خليل، رب أسرة', quote: 'السلة الغذائية أنقذت أطفالي من الجوع في وقت لم نجد فيه ما نأكله. شكراً لكل من ساهم.' },
              { name: 'مريم، أم لثلاثة أطفال', quote: 'كسوة الشتاء أدخلت الدفء لقلوب أطفالي قبل أجسادهم. جزاكم الله كل خير.' }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-white/5 border border-white/10 p-10 rounded-[3rem] relative overflow-hidden group"
              >
                <Quote size={80} className="absolute -top-4 -right-4 text-white/5" />
                <div className="relative z-10 space-y-6">
                  <p className="text-xl text-slate-300 leading-relaxed italic font-medium">"{item.quote}"</p>
                  <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                    <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white font-black">
                      {item.name[0]}
                    </div>
                    <h4 className="font-black text-white">{item.name}</h4>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-black tracking-tight">شركاؤنا في الإغاثة</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">
            نعمل جنباً إلى جنب مع مؤسسات دولية ومحلية لضمان وصول المساعدات لمستحقيها.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all">
          {[
            { icon: Globe, name: 'منظمة الصحة العالمية' },
            { icon: Shield, name: 'الهلال الأحمر' },
            { icon: Users, name: 'الأونروا' },
            { icon: Heart, name: 'أطباء بلا حدود' }
          ].map((partner, idx) => (
            <div key={idx} className="flex flex-col items-center gap-4 group">
              <div className="w-20 h-20 bg-slate-100 rounded-3xl flex items-center justify-center text-slate-400 group-hover:text-red-600 group-hover:bg-red-50 transition-all">
                <partner.icon size={40} />
              </div>
              <span className="font-black text-xs text-slate-500 uppercase tracking-widest">{partner.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="bg-slate-900 rounded-[4rem] p-12 md:p-20 text-center space-y-8 relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-red-600/20 rounded-full blur-3xl" />
          <div className="relative z-10 space-y-6">
            <h2 className="text-4xl font-black text-white tracking-tight">المعاناة مستمرة.. وكذلك عطاؤكم</h2>
            <p className="text-lg text-slate-400 leading-relaxed">
              كل تبرع، مهما كان بسيطاً، يمثل شريان حياة لعائلة في غزة. ساهم معنا اليوم لنواصل هذه المهمة الإنسانية.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <Link to="/donations" className="px-12 py-5 bg-red-600 text-white rounded-[2rem] font-black text-xl hover:bg-red-700 transition-all shadow-2xl shadow-red-900/40 flex items-center gap-3">
                تبرع الآن
                <ArrowLeft size={24} />
              </Link>
              <Link to="/" className="px-12 py-5 bg-white/10 text-white backdrop-blur-md rounded-[2rem] font-black text-xl hover:bg-white/20 transition-all border border-white/10">
                العودة للرئيسية
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
