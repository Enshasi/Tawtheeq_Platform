import React, { useEffect, useState } from 'react';
import { Search, User, MapPin, Calendar, ChevronRight, Info, Heart, Quote, X, Share2, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function RegistryView() {
  const [martyrs, setMartyrs] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedMartyr, setSelectedMartyr] = useState<any>(null);

  useEffect(() => {
    const fetchMartyrs = async () => {
      try {
        const res = await fetch(`/api/v1/public/martyrs?search=${search}`);
        const data = await res.json();
        setMartyrs(data);
      } catch (error) {
        console.error('Error fetching martyrs:', error);
      } finally {
        setLoading(false);
      }
    };
    const debounce = setTimeout(fetchMartyrs, 300);
    return () => clearTimeout(debounce);
  }, [search]);

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="relative max-w-2xl">
        <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        <input
          type="text"
          placeholder="ابحث بالاسم أو المنطقة..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pr-12 pl-4 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all outline-none text-lg"
        />
      </div>

      {/* Martyrs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full py-12 text-center text-slate-500">جاري البحث...</div>
        ) : martyrs.length > 0 ? (
          martyrs.map((martyr) => (
            <motion.div 
              key={martyr.id} 
              onClick={() => setSelectedMartyr(martyr)}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:border-red-200 transition-shadow duration-300 group cursor-pointer relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
              
              <div className="relative z-10 space-y-6">
                <div className="flex items-start justify-between">
                  <div className="w-20 h-20 bg-slate-100 rounded-3xl flex items-center justify-center text-slate-400 group-hover:bg-red-600 group-hover:text-white transition-all duration-500 shadow-inner">
                    <User size={40} />
                  </div>
                  <div className="p-3 bg-red-50 text-red-600 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <Heart size={20} fill="currentColor" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-black text-2xl text-slate-900 group-hover:text-red-600 transition-colors leading-tight">{martyr.name}</h3>
                  <div className="flex flex-wrap gap-3">
                    <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold flex items-center gap-1.5">
                      <MapPin size={12} />
                      {martyr.region}
                    </span>
                    <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold flex items-center gap-1.5">
                      <Info size={12} />
                      {martyr.age} عام
                    </span>
                  </div>
                </div>

                {/* Human Story Snippet */}
                <div className="relative p-5 bg-slate-50 rounded-[1.5rem] border border-slate-100 group-hover:bg-white group-hover:border-red-50 transition-colors">
                  <Quote size={24} className="absolute -top-3 -right-3 text-red-100 group-hover:text-red-200 transition-colors" />
                  <p className="text-slate-500 text-sm leading-relaxed italic">
                    {martyr.details || "كان يحلم بمستقبل مشرق، يحب الحياة ويطمح لخدمة مجتمعه، لكن الحرب سرقت أحلامه مبكراً..."}
                  </p>
                </div>

                <div className="pt-4 flex justify-between items-center border-t border-slate-50">
                  <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    <Calendar size={12} />
                    {martyr.death_date}
                  </div>
                  <div className="flex items-center gap-1 text-red-600 text-xs font-bold">
                    اقرأ القصة
                    <ChevronRight size={14} className="group-hover:translate-x-[-4px] transition-transform" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="col-span-full py-12 text-center text-slate-500">لا توجد نتائج مطابقة لبحثك.</div>
        )}
      </div>

      {/* Martyr Detail Modal */}
      <AnimatePresence>
        {selectedMartyr && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMartyr(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row"
            >
              <button 
                onClick={() => setSelectedMartyr(null)}
                className="absolute top-6 left-6 z-20 p-2 bg-white/10 hover:bg-white/20 text-white md:text-slate-400 md:hover:bg-slate-100 rounded-full transition-colors"
              >
                <X size={24} />
              </button>

              {/* Image Section */}
              <div className="w-full md:w-2/5 h-64 md:h-auto bg-slate-100 relative">
                <img 
                  src={`https://picsum.photos/seed/gaza-martyr-${selectedMartyr.id}/600/800?grayscale`} 
                  alt={selectedMartyr.name}
                  className="w-full h-full object-cover grayscale"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent md:hidden" />
                <div className="absolute bottom-6 right-6 text-white md:hidden">
                  <h2 className="text-2xl font-black">{selectedMartyr.name}</h2>
                </div>
              </div>

              {/* Details Section */}
              <div className="flex-1 p-8 md:p-12 space-y-8 overflow-y-auto max-h-[70vh] md:max-h-none">
                <div className="hidden md:block space-y-2">
                  <h2 className="text-3xl font-black text-slate-900">{selectedMartyr.name}</h2>
                  <div className="flex gap-3">
                    <span className="px-3 py-1 bg-red-50 text-red-600 rounded-full text-xs font-bold">{selectedMartyr.region}</span>
                    <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold">{selectedMartyr.age} عام</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">تاريخ الاستشهاد</p>
                    <p className="text-sm font-bold text-slate-700 flex items-center gap-2">
                      <Calendar size={14} className="text-red-500" />
                      {selectedMartyr.death_date}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">المنطقة الجغرافية</p>
                    <p className="text-sm font-bold text-slate-700 flex items-center gap-2">
                      <MapPin size={14} className="text-red-500" />
                      {selectedMartyr.region}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">تفاصيل القصة</p>
                  <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 italic text-slate-600 leading-relaxed relative">
                    <Quote size={32} className="absolute -top-4 -right-4 text-red-100" />
                    {selectedMartyr.details || "كان يحلم بمستقبل مشرق، يحب الحياة ويطمح لخدمة مجتمعه، لكن الحرب سرقت أحلامه مبكراً. سيبقى ذكراه خالداً في قلوبنا وفي سجلات الحقيقة."}
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button className="flex-1 py-4 bg-red-600 text-white rounded-2xl font-bold text-sm hover:bg-red-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-red-900/20">
                    <Share2 size={18} />
                    مشاركة القصة
                  </button>
                  <button className="p-4 bg-slate-100 text-slate-600 rounded-2xl hover:bg-slate-200 transition-all">
                    <ExternalLink size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
