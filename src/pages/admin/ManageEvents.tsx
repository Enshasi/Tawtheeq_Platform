import React from 'react';
import { Bell, Plus, Calendar, MapPin, AlertCircle } from 'lucide-react';

export default function ManageEvents() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-black text-slate-900">إدارة الأحداث الميدانية</h1>
        <button className="px-6 py-3 bg-red-600 text-white rounded-xl font-bold text-sm hover:bg-red-700 transition-all flex items-center gap-2 shadow-lg shadow-red-900/20">
          <Plus size={18} />
          توثيق حدث جديد
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
          <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest">آخر الأحداث الموثقة</h3>
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-[10px] font-bold">محدث الآن</span>
          </div>
        </div>
        <div className="divide-y divide-slate-100">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="p-6 flex items-center gap-6 hover:bg-slate-50 transition-colors">
              <div className="w-16 h-16 bg-slate-100 rounded-xl flex-shrink-0 overflow-hidden">
                <img src={`https://picsum.photos/seed/event-${i}/100/100`} alt="Event" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="flex-1 space-y-1">
                <h4 className="font-bold text-slate-900">قصف مدفعي في منطقة {i === 1 ? 'الرمال' : 'الشجاعية'}</h4>
                <div className="flex items-center gap-4 text-xs text-slate-400 font-medium">
                  <div className="flex items-center gap-1">
                    <Calendar size={12} />
                    <span>2024-03-03</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin size={12} />
                    <span>غزة</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-slate-100 text-slate-600 rounded-lg text-xs font-bold hover:bg-slate-200">تعديل</button>
                <button className="px-4 py-2 bg-red-50 text-red-600 rounded-lg text-xs font-bold hover:bg-red-100">حذف</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
