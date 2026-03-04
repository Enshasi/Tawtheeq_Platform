import React, { useState } from 'react';
import { 
  Settings as SettingsIcon, 
  Bell, 
  Shield, 
  Globe, 
  Database, 
  Save,
  User,
  Lock,
  Eye,
  EyeOff
} from 'lucide-react';
import { motion } from 'motion/react';

export default function Settings() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-2xl font-black text-slate-900">إعدادات المنصة</h1>
        <p className="text-slate-500 text-sm mt-1">تخصيص إعدادات النظام، الأمان، والتنبيهات.</p>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {/* Profile Settings */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-50 pb-4">
            <User className="text-red-600" size={24} />
            <h3 className="text-lg font-black text-slate-900">الملف الشخصي للمسؤول</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400 mr-2">الاسم الكامل</label>
              <input type="text" defaultValue="المسؤول الرئيسي" className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-red-600 transition-all font-medium" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400 mr-2">البريد الإلكتروني</label>
              <input type="email" defaultValue="admin@tawtheeq.ps" className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-red-600 transition-all font-medium" />
            </div>
          </div>
        </div>

        {/* Security Settings */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-50 pb-4">
            <Lock className="text-red-600" size={24} />
            <h3 className="text-lg font-black text-slate-900">الأمان وكلمة المرور</h3>
          </div>
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400 mr-2">كلمة المرور الحالية</label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="••••••••" 
                  className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-red-600 transition-all font-medium" 
                />
                <button 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 mr-2">كلمة المرور الجديدة</label>
                <input type="password" placeholder="••••••••" className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-red-600 transition-all font-medium" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 mr-2">تأكيد كلمة المرور</label>
                <input type="password" placeholder="••••••••" className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-red-600 transition-all font-medium" />
              </div>
            </div>
          </div>
        </div>

        {/* Platform Configuration */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-50 pb-4">
            <Globe className="text-red-600" size={24} />
            <h3 className="text-lg font-black text-slate-900">إعدادات المنصة العامة</h3>
          </div>
          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
              <div>
                <p className="font-bold text-slate-900">وضع الصيانة</p>
                <p className="text-xs text-slate-500">إيقاف الموقع مؤقتاً لإجراء تحديثات.</p>
              </div>
              <div className="w-12 h-6 bg-slate-200 rounded-full relative cursor-pointer">
                <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-all" />
              </div>
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
              <div>
                <p className="font-bold text-slate-900">التوثيق التلقائي</p>
                <p className="text-xs text-slate-500">تفعيل جلب البيانات التلقائي من المصادر الموثوقة.</p>
              </div>
              <div className="w-12 h-6 bg-red-600 rounded-full relative cursor-pointer">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full transition-all" />
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-4">
          <button className="px-8 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black hover:bg-slate-200 transition-all">
            إلغاء التغييرات
          </button>
          <button className="px-8 py-4 bg-red-600 text-white rounded-2xl font-black hover:bg-red-700 transition-all shadow-xl shadow-red-900/20 flex items-center gap-2">
            <Save size={20} />
            حفظ الإعدادات
          </button>
        </div>
      </div>
    </div>
  );
}
