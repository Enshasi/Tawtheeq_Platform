import React from 'react';
import { Shield, Info, Target, Heart, Mail, Globe, CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-32">
      {/* Mission Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-50 text-red-600 rounded-full text-xs font-bold uppercase tracking-widest border border-red-100">
            <Info size={14} />
            من نحن
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 leading-tight tracking-tighter">
            منصة مستقلة <br />
            <span className="text-red-600">لحفظ الحقيقة</span>
          </h1>
          <p className="text-xl text-slate-500 leading-relaxed">
            منصة "توثيق" هي مبادرة رقمية مستقلة تهدف إلى بناء قاعدة بيانات جغرافية وإحصائية شاملة للأحداث الميدانية والضحايا في غزة والضاحية الجنوبية لبيروت. نحن نؤمن بأن التوثيق الدقيق هو الخطوة الأولى نحو العدالة وحفظ الذاكرة الجماعية.
          </p>
          <div className="grid grid-cols-2 gap-8 pt-4">
            <div className="space-y-2">
              <h4 className="text-3xl font-black text-slate-900">100%</h4>
              <p className="text-sm text-slate-500 font-medium">بيانات موثقة</p>
            </div>
            <div className="space-y-2">
              <h4 className="text-3xl font-black text-slate-900">24/7</h4>
              <p className="text-sm text-slate-500 font-medium">تحديث مستمر</p>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-square bg-slate-100 rounded-[3rem] overflow-hidden shadow-2xl">
            <img 
              src="https://picsum.photos/seed/about/800/800" 
              alt="About" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-3xl shadow-xl border border-slate-100 max-w-xs space-y-4">
            <div className="flex items-center gap-3 text-red-600 font-bold">
              <Shield size={24} />
              <span>مهمتنا</span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
              توفير مرجع رقمي دقيق للحقائق الميدانية يخدم الباحثين، المنظمات الدولية، والأجيال القادمة.
            </p>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-black tracking-tight">قيمنا الأساسية</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">المبادئ التي تحكم عملنا وتضمن مصداقية المنصة.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'الدقة والمصداقية', desc: 'لا يتم نشر أي معلومة قبل التحقق منها عبر عدة مصادر ميدانية ورسمية.', icon: CheckCircle2, color: 'bg-emerald-50 text-emerald-600' },
            { title: 'الاستقلالية', desc: 'المنصة مبادرة مستقلة لا تتبع لأي جهة سياسية أو حزبية، وهدفها إنساني توثيقي بحت.', icon: Globe, color: 'bg-blue-50 text-blue-600' },
            { title: 'الشفافية', desc: 'نحن نوضح مصادرنا وآليات جمع البيانات لضمان أعلى مستويات الشفافية.', icon: Target, color: 'bg-amber-50 text-amber-600' }
          ].map((value, idx) => (
            <div key={idx} className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${value.color}`}>
                <value.icon size={28} />
              </div>
              <h3 className="text-2xl font-bold">{value.title}</h3>
              <p className="text-slate-500 leading-relaxed">{value.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-red-600 rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">ساهم معنا في التوثيق</h2>
            <p className="text-red-50 text-xl leading-relaxed">
              إذا كنت تملك معلومات موثقة، صوراً، أو بيانات لم تذكر في المنصة، يرجى التواصل معنا للمساهمة في إثراء السجل الرقمي.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 bg-white text-red-600 rounded-2xl font-bold text-lg hover:bg-red-50 transition-all flex items-center gap-3">
                <Mail size={20} />
                ارسل لنا بريداً
              </button>
              <button className="px-8 py-4 bg-red-700 text-white rounded-2xl font-bold text-lg hover:bg-red-800 transition-all border border-red-500">
                انضم لفريق المتطوعين
              </button>
            </div>
          </div>
          <div className="hidden lg:block relative">
            <div className="w-64 h-64 bg-white/10 rounded-full absolute -top-20 -right-20 blur-3xl" />
            <div className="w-64 h-64 bg-red-900/40 rounded-full absolute -bottom-20 -left-20 blur-3xl" />
            <Shield size={300} className="text-white opacity-10 mx-auto" />
          </div>
        </div>
      </section>
    </div>
  );
}
