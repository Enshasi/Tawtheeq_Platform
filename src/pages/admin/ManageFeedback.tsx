import React, { useState } from 'react';
import { 
  MessageSquare, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Search,
  Filter,
  MoreVertical,
  Trash2,
  ExternalLink
} from 'lucide-react';
import { motion } from 'motion/react';

const mockFeedback = [
  { id: 1, type: 'data_error', user: 'أحمد س.', email: 'ahmed@example.com', message: 'تاريخ الاستشهاد غير دقيق في سجل الشهيد محمد علي، يرجى مراجعة المصادر الميدانية.', time: 'منذ ساعة', status: 'pending' },
  { id: 2, type: 'suggestion', user: 'ليلى م.', email: 'layla@example.com', message: 'يرجى إضافة خيار البحث بالمنطقة في صفحة السجل لتسهيل الوصول للمعلومات.', time: 'منذ 3 ساعات', status: 'in_progress' },
  { id: 3, type: 'data_error', user: 'خالد ر.', email: 'khaled@example.com', message: 'الصورة المرفقة لا تعود للشهيد المذكور، بل لشهيد آخر من نفس العائلة.', time: 'منذ يوم', status: 'resolved' },
  { id: 4, type: 'other', user: 'منى ع.', email: 'muna@example.com', message: 'شكراً لكم على هذا المجهود العظيم في توثيق الحقيقة.', time: 'منذ يومين', status: 'resolved' },
];

export default function ManageFeedback() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <span className="px-3 py-1 bg-amber-50 text-amber-600 rounded-full text-[10px] font-black uppercase tracking-widest">قيد الانتظار</span>;
      case 'in_progress':
        return <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-widest">جاري المعالجة</span>;
      case 'resolved':
        return <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-widest">تم الحل</span>;
      default:
        return null;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'data_error': return 'خطأ في البيانات';
      case 'suggestion': return 'اقتراح تحسين';
      case 'other': return 'أخرى';
      default: return type;
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900">إدارة بلاغات المستخدمين</h1>
          <p className="text-slate-500 text-sm mt-1">مراجعة ومعالجة ملاحظات واقتراحات الجمهور.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="بحث في البلاغات..." 
              className="pr-12 pl-4 py-2.5 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-red-600 transition-all text-sm w-64"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-all">
            <Filter size={20} />
          </button>
        </div>
      </div>

      {/* Feedback List */}
      <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-8 py-5 text-xs font-black text-slate-500 uppercase tracking-widest">المستخدم</th>
                <th className="px-8 py-5 text-xs font-black text-slate-500 uppercase tracking-widest">نوع البلاغ</th>
                <th className="px-8 py-5 text-xs font-black text-slate-500 uppercase tracking-widest">الرسالة</th>
                <th className="px-8 py-5 text-xs font-black text-slate-500 uppercase tracking-widest">الحالة</th>
                <th className="px-8 py-5 text-xs font-black text-slate-500 uppercase tracking-widest">التوقيت</th>
                <th className="px-8 py-5 text-xs font-black text-slate-500 uppercase tracking-widest">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {mockFeedback.map((item) => (
                <motion.tr 
                  key={item.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="hover:bg-slate-50/50 transition-colors group"
                >
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 font-black">
                        {item.user[0]}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">{item.user}</p>
                        <p className="text-xs text-slate-400">{item.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`text-xs font-bold ${item.type === 'data_error' ? 'text-red-600' : 'text-blue-600'}`}>
                      {getTypeLabel(item.type)}
                    </span>
                  </td>
                  <td className="px-8 py-6 max-w-md">
                    <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
                      {item.message}
                    </p>
                  </td>
                  <td className="px-8 py-6">
                    {getStatusBadge(item.status)}
                  </td>
                  <td className="px-8 py-6 text-xs text-slate-400 font-medium">
                    {item.time}
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 bg-white border border-slate-200 rounded-lg text-slate-400 hover:text-red-600 hover:border-red-100 transition-all">
                        <CheckCircle2 size={16} />
                      </button>
                      <button className="p-2 bg-white border border-slate-200 rounded-lg text-slate-400 hover:text-slate-900 transition-all">
                        <ExternalLink size={16} />
                      </button>
                      <button className="p-2 bg-white border border-slate-200 rounded-lg text-slate-400 hover:text-red-600 transition-all">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Empty State (Hidden) */}
      {mockFeedback.length === 0 && (
        <div className="flex flex-col items-center justify-center py-24 space-y-4 bg-white rounded-[2rem] border border-slate-200 border-dashed">
          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300">
            <MessageSquare size={40} />
          </div>
          <div className="text-center">
            <h3 className="text-lg font-black text-slate-900">لا توجد بلاغات حالياً</h3>
            <p className="text-slate-500 text-sm">سيظهر هنا أي بلاغ أو اقتراح يتم إرساله من قبل المستخدمين.</p>
          </div>
        </div>
      )}
    </div>
  );
}
