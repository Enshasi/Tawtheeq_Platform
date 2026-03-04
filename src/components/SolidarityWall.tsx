import React from 'react';
import { motion } from 'motion/react';
import { Heart, Globe, MessageCircle } from 'lucide-react';

const messages = [
  { name: "أحمد من الأردن", message: "قلوبنا معكم يا أهلنا في غزة، النصر قريب بإذن الله.", date: "منذ ساعتين" },
  { name: "Sarah from London", message: "We stand with the people of Gaza. Justice for all.", date: "منذ 5 ساعات" },
  { name: "فاطمة من تونس", message: "كل الدعم والمحبة من تونس الخضراء إلى غزة العزة.", date: "منذ يوم" },
  { name: "Carlos from Madrid", message: "Stop the war. Peace for Gaza.", date: "منذ يومين" },
  { name: "محمد من مصر", message: "يا رب احفظ غزة وأهلها، أنتم في دعائنا دائماً.", date: "منذ 3 أيام" },
  { name: "Yuki from Tokyo", message: "Sending hope and light to Gaza.", date: "منذ 4 أيام" }
];

export default function SolidarityWall() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-16">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-50 text-red-600 rounded-full text-xs font-bold uppercase tracking-widest border border-red-100">
          <Globe size={14} />
          تضامن عالمي
        </div>
        <h2 className="text-4xl md:text-5xl font-black tracking-tight">جدار التضامن الرقمي</h2>
        <p className="text-slate-500 max-w-2xl mx-auto text-lg">
          رسائل حب ودعم تصلنا من كل أنحاء العالم لتؤكد أن غزة ليست وحدها.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {messages.map((msg, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center font-bold">
                {msg.name[0]}
              </div>
              <div>
                <h4 className="font-bold text-slate-900">{msg.name}</h4>
                <p className="text-xs text-slate-400">{msg.date}</p>
              </div>
            </div>
            <p className="text-slate-600 leading-relaxed italic">"{msg.message}"</p>
            <div className="mt-6 flex justify-end">
              <Heart size={16} className="text-red-200 group-hover:text-red-500 transition-colors" fill="currentColor" />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="text-center">
        <button className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-red-600 transition-all flex items-center gap-3 mx-auto shadow-xl shadow-slate-900/10">
          <MessageCircle size={20} />
          أضف رسالة تضامن
        </button>
      </div>
    </section>
  );
}
