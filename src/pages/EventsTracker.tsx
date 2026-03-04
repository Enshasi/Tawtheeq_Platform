import React, { useEffect, useState } from 'react';
import { Bell, MapPin, Calendar, Clock, ChevronRight, Info, AlertCircle, Bomb, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';

export default function EventsTracker() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch('/api/v1/public/events');
        const data = await res.json();
        setEvents(data);
      } catch (error) {
        console.error('Error fetching events:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
        <div className="space-y-2">
          <h1 className="text-4xl font-black text-slate-900 tracking-tight flex items-center gap-4">
            <Bell size={36} className="text-red-600" />
            الأحداث الميدانية
          </h1>
          <p className="text-slate-500 text-lg">توثيق زمني وجغرافي لأهم الأحداث الميدانية.</p>
        </div>
        <div className="flex gap-3">
          <div className="px-4 py-2 bg-green-50 text-green-700 rounded-full text-xs font-bold border border-green-100 flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            تحديث حي ومباشر
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="relative space-y-8">
        <div className="absolute top-0 bottom-0 right-8 w-px bg-slate-200 hidden md:block" />

        {loading ? (
          <div className="text-center py-20 text-slate-500">جاري تحميل الأحداث...</div>
        ) : events.length > 0 ? (
          events.map((event, idx) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative pr-0 md:pr-20"
            >
              {/* Timeline Dot */}
              <div className="absolute top-8 right-6 w-4 h-4 rounded-full bg-red-600 border-4 border-white shadow-lg hidden md:block z-10" />

              <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="w-full md:w-64 aspect-video bg-slate-100 rounded-2xl overflow-hidden flex-shrink-0">
                    <img 
                      src={`https://picsum.photos/seed/${event.id}/400/300`} 
                      alt={event.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-1 space-y-4">
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-red-50 text-red-600 rounded-full text-xs font-bold border border-red-100 flex items-center gap-1.5">
                        <Bomb size={12} />
                        {event.type === 'bombing' ? 'قصف جوي' : 'اشتباك بري'}
                      </span>
                      <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold flex items-center gap-1.5">
                        <Clock size={12} />
                        {event.timestamp}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 group-hover:text-red-600 transition-colors">{event.title}</h3>
                    <p className="text-slate-500 leading-relaxed text-lg">{event.description}</p>
                    <div className="flex items-center gap-4 pt-4 text-sm text-slate-400 font-medium">
                      <div className="flex items-center gap-1.5">
                        <MapPin size={16} />
                        <span>محور الشمال - غزة</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <ShieldAlert size={16} />
                        <span>موثق ميدانياً</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="text-center py-20 text-slate-500">لا توجد أحداث موثقة حالياً.</div>
        )}
      </div>

      {/* Load More */}
      <div className="text-center pt-12">
        <button className="px-12 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-xl shadow-slate-200">
          عرض المزيد من الأحداث
        </button>
      </div>
    </div>
  );
}
