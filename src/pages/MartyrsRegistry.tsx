import React from 'react';
import RegistryView from '../components/RegistryView.tsx';
import { Users, Filter, Download, Share2 } from 'lucide-react';

export default function MartyrsRegistry() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
        <div className="space-y-2">
          <h1 className="text-4xl font-black text-slate-900 tracking-tight flex items-center gap-4">
            <Users size={36} className="text-red-600" />
            سجل الشهداء الرقمي
          </h1>
          <p className="text-slate-500 text-lg">قاعدة بيانات شاملة وموثقة لضحايا العدوان.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-6 py-3 bg-slate-100 text-slate-600 rounded-xl font-bold text-sm hover:bg-slate-200 transition-all flex items-center gap-2">
            <Download size={18} />
            تصدير البيانات
          </button>
          <button className="px-6 py-3 bg-red-600 text-white rounded-xl font-bold text-sm hover:bg-red-700 transition-all flex items-center gap-2 shadow-lg shadow-red-900/20">
            <Share2 size={18} />
            مشاركة السجل
          </button>
        </div>
      </div>

      {/* Main Registry */}
      <RegistryView />

      {/* Info Card */}
      <div className="bg-slate-900 text-white p-12 rounded-[3rem] relative overflow-hidden">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-black tracking-tight">كيف نجمع البيانات؟</h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              تعتمد المنصة على فريق ميداني متخصص يقوم بالتحقق من الأسماء والبيانات من خلال المستشفيات، السجلات الرسمية، وشهادات الأهالي المباشرة.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              {['تدقيق ميداني', 'سجلات رسمية', 'شهادات حية', 'توثيق بصري'].map((tag, idx) => (
                <span key={idx} className="px-4 py-2 bg-white/10 rounded-full text-xs font-bold border border-white/10">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="aspect-video bg-slate-800 rounded-3xl border border-white/10 flex items-center justify-center">
            <p className="text-slate-500 text-sm italic">فيديو توضيحي لآلية التوثيق</p>
          </div>
        </div>
      </div>
    </div>
  );
}
