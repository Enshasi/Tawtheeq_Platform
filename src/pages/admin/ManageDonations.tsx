import React, { useState, useEffect } from 'react';
import { DollarSign, Users, TrendingUp, Search, Filter, CheckCircle2, XCircle, Clock, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';

export default function ManageDonations() {
  const [donations, setDonations] = useState<any[]>([]);
  const [stats, setStats] = useState({ totalAmount: 0, totalCount: 0 });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const fetchData = async () => {
    setLoading(true);
    try {
      const [donationsRes, statsRes] = await Promise.all([
        fetch('/api/v1/admin/donations'),
        fetch('/api/v1/public/donations/stats')
      ]);
      const donationsData = await donationsRes.json();
      const statsData = await statsRes.json();
      setDonations(donationsData);
      setStats(statsData);
    } catch (error) {
      console.error('Error fetching donation data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const updateStatus = async (id: number, status: string) => {
    try {
      const res = await fetch(`/api/v1/admin/donations/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        fetchData();
      }
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const filteredDonations = donations.filter(d => 
    (d.donor_name || 'فاعل خير').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Stats Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl">
              <DollarSign size={24} />
            </div>
            <div className="flex items-center gap-1 text-emerald-600 text-xs font-bold">
              <TrendingUp size={14} />
              +24%
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-black text-slate-900">${(stats.totalAmount || 0).toLocaleString()}</h3>
            <p className="text-slate-500 text-sm font-medium">إجمالي التبرعات المحصلة</p>
          </div>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl w-fit">
            <Users size={24} />
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-black text-slate-900">{stats.totalCount}</h3>
            <p className="text-slate-500 text-sm font-medium">إجمالي عدد التحويلات</p>
          </div>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl w-fit">
            <Clock size={24} />
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-black text-slate-900">
              {donations.filter(d => d.status === 'pending').length}
            </h3>
            <p className="text-slate-500 text-sm font-medium">طلبات قيد المراجعة</p>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="relative w-full md:w-96">
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="البحث باسم المتبرع..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pr-12 pl-4 py-3.5 bg-white border border-slate-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-red-500 outline-none text-sm"
          />
        </div>
        <button className="px-6 py-3.5 bg-white border border-slate-200 rounded-2xl text-slate-600 font-bold text-sm hover:bg-slate-50 flex items-center gap-2 shadow-sm">
          <Filter size={18} />
          تصفية حسب الحالة
        </button>
      </div>

      {/* Donations List */}
      <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">المتبرع</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">المبلغ</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">الحالة</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">التاريخ</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest text-left">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr><td colSpan={5} className="px-8 py-20 text-center text-slate-400">جاري تحميل البيانات...</td></tr>
              ) : filteredDonations.length > 0 ? (
                filteredDonations.map((donation) => (
                  <tr key={donation.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 font-bold">
                          {(donation.donor_name || 'ف')[0]}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900">{donation.donor_name || 'فاعل خير'}</p>
                          {donation.message && (
                            <div className="flex items-center gap-1 text-[10px] text-slate-400 mt-0.5">
                              <MessageSquare size={10} />
                              <span className="truncate max-w-[150px]">{donation.message}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className="text-sm font-black text-slate-900">${(donation.amount || 0).toLocaleString()}</span>
                    </td>
                    <td className="px-8 py-6">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold border ${
                        donation.status === 'completed' ? 'bg-green-50 text-green-700 border-green-100' :
                        donation.status === 'pending' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                        'bg-red-50 text-red-700 border-red-100'
                      }`}>
                        {donation.status === 'completed' ? 'مكتمل' : 
                         donation.status === 'pending' ? 'قيد المراجعة' : 'ملغي'}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-xs text-slate-500 font-medium">
                      {new Date(donation.created_at).toLocaleDateString('ar-EG')}
                    </td>
                    <td className="px-8 py-6 text-left">
                      <div className="flex items-center justify-end gap-2">
                        {donation.status === 'pending' && (
                          <>
                            <button 
                              onClick={() => updateStatus(donation.id, 'completed')}
                              className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all"
                              title="تأكيد الاستلام"
                            >
                              <CheckCircle2 size={18} />
                            </button>
                            <button 
                              onClick={() => updateStatus(donation.id, 'cancelled')}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-xl transition-all"
                              title="إلغاء الطلب"
                            >
                              <XCircle size={18} />
                            </button>
                          </>
                        )}
                        <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-xl transition-all">
                          <Search size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan={5} className="px-8 py-20 text-center text-slate-400">لا توجد تبرعات مسجلة حالياً.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
