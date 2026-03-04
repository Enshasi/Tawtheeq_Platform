import React from 'react';
import MapView from '../components/MapView.tsx';
import { Info, Map as MapIcon, Layers, Filter } from 'lucide-react';

export default function InteractiveMap() {
  return (
    <div className="h-[calc(100vh-80px)] flex flex-col md:flex-row overflow-hidden bg-white">
      {/* Map Sidebar */}
      <aside className="w-full md:w-80 border-l border-slate-200 flex flex-col bg-slate-50 overflow-y-auto">
        <div className="p-6 border-b border-slate-200 bg-white">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Layers size={22} className="text-red-600" />
            طبقات الخريطة
          </h2>
          <p className="text-xs text-slate-500 mt-1">تحكم في البيانات المعروضة على الخريطة</p>
        </div>

        <div className="p-6 space-y-8">
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">مناطق السيطرة</h3>
            <div className="space-y-3">
              {[
                { label: 'مناطق محتلة', color: 'bg-red-500', count: 12 },
                { label: 'مناطق آمنة', color: 'bg-green-500', count: 8 },
                { label: 'مناطق اشتباك', color: 'bg-amber-500', count: 5 },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-white rounded-xl border border-slate-200 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${item.color}`} />
                    <span className="text-sm font-medium">{item.label}</span>
                  </div>
                  <span className="text-xs font-bold text-slate-400">{item.count}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">تصفية الأحداث</h3>
            <div className="space-y-2">
              {['قصف جوي', 'اشتباك بري', 'استهداف مدنيين', 'تدمير بنية تحتية'].map((type, idx) => (
                <label key={idx} className="flex items-center gap-3 p-3 hover:bg-white rounded-xl cursor-pointer transition-colors group">
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-slate-300 text-red-600 focus:ring-red-500" />
                  <span className="text-sm text-slate-600 group-hover:text-slate-900">{type}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100 flex gap-3">
            <Info size={20} className="text-blue-600 flex-shrink-0" />
            <p className="text-xs text-blue-800 leading-relaxed">
              يتم تحديث الخريطة بناءً على التقارير الميدانية الموثقة. قد يكون هناك تأخير بسيط في عرض الأحداث الجارية.
            </p>
          </div>
        </div>
      </aside>

      {/* Map Content */}
      <div className="flex-1 relative">
        <MapView />
      </div>
    </div>
  );
}
