import React, { useState } from 'react';
import { Plus, Save, MapPin, Users, AlertCircle, CheckCircle2, Trash2 } from 'lucide-react';

export default function AdminView() {
  const [activeTab, setActiveTab] = useState<'martyr' | 'zone' | 'event'>('martyr');
  const [status, setStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  const [martyrForm, setMartyrForm] = useState({
    name: '', age: '', gender: 'male', region: '', death_date: '', details: ''
  });

  const [zoneForm, setZoneForm] = useState({
    name: '', type: 'occupied', geometry: '', area: '', color: '#ef4444'
  });

  const [eventForm, setEventForm] = useState({
    title: '', type: 'bombing', location: '', timestamp: '', description: ''
  });

  const handleSubmit = async (e: React.FormEvent, endpoint: string, data: any) => {
    e.preventDefault();
    try {
      let payload = { ...data };
      if (endpoint === 'events') {
        payload.location = JSON.parse(data.location);
      }
      const res = await fetch(`/api/v1/admin/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        setStatus({ type: 'success', message: 'تم الحفظ بنجاح' });
        // Reset form
        if (endpoint === 'martyrs') setMartyrForm({ name: '', age: '', gender: 'male', region: '', death_date: '', details: '' });
        if (endpoint === 'events') setEventForm({ title: '', type: 'bombing', location: '', timestamp: '', description: '' });
      } else {
        setStatus({ type: 'error', message: 'حدث خطأ أثناء الحفظ' });
      }
    } catch (error) {
      setStatus({ type: 'error', message: endpoint === 'events' ? 'خطأ في تنسيق الموقع (JSON)' : 'فشل الاتصال بالخادم' });
    }
    setTimeout(() => setStatus(null), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Tabs */}
      <div className="flex p-1 bg-slate-100 rounded-2xl gap-1">
        {[
          { id: 'martyr', label: 'إضافة شهيد', icon: Users },
          { id: 'zone', label: 'إضافة منطقة', icon: MapPin },
          { id: 'event', label: 'توثيق حدث', icon: AlertCircle },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-all duration-200 ${
              activeTab === tab.id 
                ? 'bg-white text-red-600 shadow-sm font-bold' 
                : 'text-slate-500 hover:bg-white/50'
            }`}
          >
            <tab.icon size={18} />
            <span className="text-sm">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Status Message */}
      {status && (
        <div className={`p-4 rounded-xl flex items-center gap-3 animate-in fade-in slide-in-from-top-2 ${
          status.type === 'success' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-700 border border-red-100'
        }`}>
          {status.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
          <span className="text-sm font-medium">{status.message}</span>
        </div>
      )}

      {/* Forms */}
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
        {activeTab === 'martyr' && (
          <form onSubmit={(e) => handleSubmit(e, 'martyrs', martyrForm)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">الاسم الكامل</label>
                <input
                  type="text"
                  required
                  value={martyrForm.name}
                  onChange={(e) => setMartyrForm({ ...martyrForm, name: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">العمر</label>
                <input
                  type="number"
                  required
                  value={martyrForm.age}
                  onChange={(e) => setMartyrForm({ ...martyrForm, age: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">الجنس</label>
                <select
                  value={martyrForm.gender}
                  onChange={(e) => setMartyrForm({ ...martyrForm, gender: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none"
                >
                  <option value="male">ذكر</option>
                  <option value="female">أنثى</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">المنطقة</label>
                <input
                  type="text"
                  required
                  value={martyrForm.region}
                  onChange={(e) => setMartyrForm({ ...martyrForm, region: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">تاريخ الاستشهاد</label>
                <input
                  type="date"
                  required
                  value={martyrForm.death_date}
                  onChange={(e) => setMartyrForm({ ...martyrForm, death_date: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">تفاصيل إضافية</label>
              <textarea
                value={martyrForm.details}
                onChange={(e) => setMartyrForm({ ...martyrForm, details: e.target.value })}
                rows={4}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none resize-none"
              />
            </div>
            <button type="submit" className="w-full py-4 bg-red-600 text-white rounded-2xl font-bold hover:bg-red-700 transition-colors flex items-center justify-center gap-2">
              <Save size={20} />
              حفظ البيانات
            </button>
          </form>
        )}

        {activeTab === 'zone' && (
          <div className="text-center py-12 space-y-4">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
              <MapPin size={40} />
            </div>
            <h3 className="text-xl font-bold">محرر الخرائط المتقدم</h3>
            <p className="text-slate-500 max-w-md mx-auto">
              يمكنك رسم المناطق الجغرافية مباشرة على الخريطة في الإصدار المتقدم. حالياً، يمكنك إضافة البيانات الوصفية للمناطق.
            </p>
            <div className="pt-6">
              <button className="px-8 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-colors">
                فتح المحرر الرسومي
              </button>
            </div>
          </div>
        )}

        {activeTab === 'event' && (
          <form onSubmit={(e) => handleSubmit(e, 'events', eventForm)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">عنوان الحدث</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: قصف مدرسة النصيرات"
                  value={eventForm.title}
                  onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">نوع الحدث</label>
                <select
                  value={eventForm.type}
                  onChange={(e) => setEventForm({ ...eventForm, type: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none"
                >
                  <option value="bombing">قصف جوي</option>
                  <option value="clash">اشتباكات ميدانية</option>
                  <option value="massacre">مجزرة</option>
                  <option value="displacement">نزوح قسري</option>
                  <option value="other">أخرى</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">الموقع (إحداثيات JSON)</label>
                <input
                  type="text"
                  required
                  placeholder='{"lat": 31.5, "lng": 34.4}'
                  value={eventForm.location}
                  onChange={(e) => setEventForm({ ...eventForm, location: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none font-mono text-xs"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">التوقيت</label>
                <input
                  type="datetime-local"
                  required
                  value={eventForm.timestamp}
                  onChange={(e) => setEventForm({ ...eventForm, timestamp: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">وصف الحدث</label>
              <textarea
                value={eventForm.description}
                onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })}
                rows={4}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none resize-none"
              />
            </div>
            <button type="submit" className="w-full py-4 bg-red-600 text-white rounded-2xl font-bold hover:bg-red-700 transition-colors flex items-center justify-center gap-2">
              <Save size={20} />
              توثيق الحدث
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
