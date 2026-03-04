import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, AlertTriangle, Send, CheckCircle2, MessageSquare } from 'lucide-react';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function FeedbackModal({ isOpen, onClose }: FeedbackModalProps) {
  const [type, setType] = useState<'inaccuracy' | 'improvement'>('inaccuracy');
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setLoading(false);
    setSubmitted(true);
    
    // Reset after some time and close
    setTimeout(() => {
      setSubmitted(false);
      onClose();
      setMessage('');
      setEmail('');
    }, 3000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center">
                  <AlertTriangle size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900">الإبلاغ عن خطأ أو اقتراح</h3>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">نحن نقدر دقة البيانات</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-slate-200 rounded-xl transition-colors text-slate-400"
              >
                <X size={24} />
              </button>
            </div>

            {/* Body */}
            <div className="p-8">
              {submitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-6"
                >
                  <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 size={40} />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-2xl font-black text-slate-900">شكراً لمساهمتك!</h4>
                    <p className="text-slate-500 font-medium">تم استلام ملاحظاتك وسيقوم فريقنا بمراجعتها في أقرب وقت ممكن.</p>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Type Selection */}
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setType('inaccuracy')}
                      className={`p-4 rounded-2xl border-2 transition-all text-right flex flex-col gap-1 ${
                        type === 'inaccuracy' 
                        ? 'border-red-600 bg-red-50 text-red-600' 
                        : 'border-slate-100 bg-slate-50 text-slate-500 hover:border-slate-200'
                      }`}
                    >
                      <span className="font-black">خطأ في البيانات</span>
                      <span className="text-[10px] opacity-70">تصحيح معلومة أو تاريخ</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setType('improvement')}
                      className={`p-4 rounded-2xl border-2 transition-all text-right flex flex-col gap-1 ${
                        type === 'improvement' 
                        ? 'border-blue-600 bg-blue-50 text-blue-600' 
                        : 'border-slate-100 bg-slate-50 text-slate-500 hover:border-slate-200'
                      }`}
                    >
                      <span className="font-black">اقتراح تحسين</span>
                      <span className="text-[10px] opacity-70">إضافة ميزة أو تحسين واجهة</span>
                    </button>
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 mr-2">تفاصيل الملاحظة</label>
                    <textarea
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={type === 'inaccuracy' ? "يرجى وصف الخطأ وتزويدنا بالمعلومات الصحيحة..." : "كيف يمكننا تحسين المنصة؟"}
                      rows={4}
                      className="w-full bg-slate-50 border border-slate-200 p-5 rounded-2xl outline-none focus:ring-2 focus:ring-red-600 transition-all resize-none font-medium text-sm"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 mr-2">البريد الإلكتروني (اختياري)</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="للتواصل معك في حال الحاجة لمزيد من التفاصيل"
                      className="w-full bg-slate-50 border border-slate-200 p-5 rounded-2xl outline-none focus:ring-2 focus:ring-red-600 transition-all font-medium text-sm"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading || !message.trim()}
                    className="w-full py-6 bg-slate-900 text-white rounded-2xl font-black text-lg hover:bg-red-600 transition-all shadow-2xl shadow-slate-900/20 flex items-center justify-center gap-3 disabled:opacity-50 group"
                  >
                    {loading ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                      >
                        <X size={24} className="animate-spin" />
                      </motion.div>
                    ) : (
                      <>
                        إرسال الملاحظات
                        <Send size={20} className="group-hover:translate-x-[-4px] transition-transform" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
