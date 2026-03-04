import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Bell, ExternalLink, Zap } from 'lucide-react';

const news = [
  "عاجل: استمرار القصف المدفعي على المناطق الشرقية لمدينة غزة",
  "توثيق: ارتفاع عدد الشهداء الموثقين في سجلنا إلى أكثر من 30 ألفاً",
  "ميداني: نزوح مئات العائلات من وسط القطاع باتجاه المناطق الجنوبية",
  "تقرير: انهيار كامل للمنظومة الصحية في شمال غزة نتيجة نقص الوقود",
  "تنبيه: تحديث جديد للخريطة التفاعلية يوضح مناطق السيطرة الجديدة",
  "إنساني: وصول قافلة مساعدات محدودة إلى مراكز الإيواء في دير البلح"
];

export default function NewsTicker() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div 
      className="bg-slate-900/95 backdrop-blur-md text-white py-3 overflow-hidden border-b border-white/10 relative z-[60] shadow-2xl"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 flex items-center gap-6">
        <div className="flex items-center gap-3 bg-red-600 px-4 py-1.5 rounded-full text-[10px] font-black whitespace-nowrap shadow-lg shadow-red-600/20 border border-red-500 animate-pulse">
          <Zap size={14} fill="currentColor" />
          تحديثات حية
        </div>
        
        <div className="relative flex-1 overflow-hidden h-7">
          <motion.div
            animate={{ x: isPaused ? undefined : ["100%", "-100%"] }}
            transition={{
              x: {
                repeat: Infinity,
                duration: 60, // Slower: 60 seconds
                ease: "linear",
              },
            }}
            style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
            className="absolute whitespace-nowrap flex gap-16 items-center text-sm font-medium tracking-wide"
          >
            {news.map((item, idx) => (
              <motion.div 
                key={idx} 
                whileHover={{ scale: 1.05, color: "#ef4444" }}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <span className="w-2 h-2 bg-red-600 rounded-full shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
                <span className="group-hover:underline decoration-red-600 underline-offset-4 transition-all">
                  {item}
                </span>
                <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity text-red-500" />
              </motion.div>
            ))}
            {/* Duplicate for seamless loop */}
            {news.map((item, idx) => (
              <motion.div 
                key={`dup-${idx}`} 
                whileHover={{ scale: 1.05, color: "#ef4444" }}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <span className="w-2 h-2 bg-red-600 rounded-full shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
                <span className="group-hover:underline decoration-red-600 underline-offset-4 transition-all">
                  {item}
                </span>
                <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity text-red-500" />
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className="hidden md:flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest border-r border-white/10 pr-6 mr-2">
          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
          متصل الآن
        </div>
      </div>
    </div>
  );
}
