import React from 'react';
import { Map as MapIcon, Plus, Layers, Info } from 'lucide-react';

export default function ManageZones() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-black text-slate-900">إدارة المناطق الجغرافية</h1>
        <button className="px-6 py-3 bg-red-600 text-white rounded-xl font-bold text-sm hover:bg-red-700 transition-all flex items-center gap-2 shadow-lg shadow-red-900/20">
          <Plus size={18} />
          إضافة منطقة
        </button>
      </div>

      <div className="bg-white p-12 rounded-[2.5rem] border border-slate-200 shadow-sm text-center space-y-6">
        <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
          <MapIcon size={48} />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-bold">محرر الخرائط المتقدم</h3>
          <p className="text-slate-500 max-w-md mx-auto">
            هذه الوحدة تسمح لك برسم حدود مناطق السيطرة (Polygons) مباشرة على الخريطة وحساب المساحات تلقائياً.
          </p>
        </div>
        <div className="pt-6">
          <button className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-xl shadow-slate-200">
            فتح المحرر الرسومي
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'مناطق محتلة', count: 12, color: 'bg-red-500' },
          { label: 'مناطق آمنة', count: 8, color: 'bg-green-500' },
          { label: 'مناطق اشتباك', count: 5, color: 'bg-amber-500' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${item.color}`} />
              <span className="text-sm font-bold text-slate-700">{item.label}</span>
            </div>
            <span className="text-xl font-black text-slate-900">{item.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
