import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Clock, Store, RefreshCw, Star, ChevronRight } from 'lucide-react';

export default function K10History() {
  const { orders, reorder, navigate, goBack, setReviewOrder } = useApp();
  const [filter, setFilter] = useState('Semua');

  const filteredOrders = orders.filter(order => {
    if (filter === 'Sedang Berjalan') return order.status !== 'completed';
    if (filter === 'Selesai') return order.status === 'completed';
    return true;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'confirmed':
        return <span className="text-[11px] lg:text-xs font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">Menunggu</span>;
      case 'cooking':
        return <span className="text-[11px] lg:text-xs font-bold text-orange-800 bg-orange-50 px-2 py-0.5 rounded-full border border-orange-200">Dimasak</span>;
      case 'ready':
        return <span className="text-[11px] lg:text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">Siap Diambil</span>;
      case 'completed':
        return <span className="text-[11px] lg:text-xs font-bold text-stone-600 bg-stone-100 px-2 py-0.5 rounded-full border border-stone-200">Selesai</span>;
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col flex-1 pb-10 overflow-y-auto bg-white">
      {/* Top Header */}
      <div className="px-6 lg:px-10 pt-4 pb-2 flex items-center gap-3 border-b border-stone-100">
        <button
          type="button"
          onClick={goBack}
          aria-label="Kembali"
          className="w-9 h-9 rounded-full bg-[#FAF9F7] hover:bg-stone-200 border border-stone-200 flex items-center justify-center text-stone-700 transition-all cursor-pointer"
        >
          <ArrowLeft size={18} aria-hidden="true" />
        </button>
        <h1 className="font-bold text-[22px] lg:text-[28px] text-[#292524] tracking-tight">
          Riwayat Pesanan
        </h1>
      </div>

      <div className="px-6 lg:px-10 py-4 flex flex-col gap-4">
        {/* Filter Chips */}
        <div className="flex gap-2">
          {['Semua', 'Sedang Berjalan', 'Selesai'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-3.5 py-1.5 lg:px-5 lg:py-2 rounded-full text-xs lg:text-sm font-semibold transition-all cursor-pointer ${
                filter === tab
                  ? 'bg-[#C73532] text-white shadow-xs'
                  : 'bg-[#FAF9F7] text-stone-600 border border-stone-200 hover:bg-stone-100'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Orders List - Grid on desktop */}
        {filteredOrders.length === 0 ? (
          <div className="py-16 text-center text-stone-500 text-xs lg:text-sm bg-[#FAF9F7] rounded-2xl border border-dashed border-stone-200">
            Tidak ada riwayat pesanan dalam kategori ini.
          </div>
        ) : (
          <div className="flex flex-col lg:grid lg:grid-cols-2 gap-3.5 lg:gap-4">
            {filteredOrders.map((order) => (
              <div
                key={order.id}
                className="bg-white border border-stone-200 rounded-[18px] p-4 lg:p-5 flex flex-col gap-3 shadow-xs hover:border-[#C73532]/50 transition-all"
              >
                {/* Header */}
                <div className="flex items-center justify-between pb-2.5 border-b border-stone-100">
                  <div className="flex items-center gap-2">
                    <Store size={15} className="text-[#C73532]" />
                    <span className="font-bold text-sm lg:text-base text-[#292524]">
                      {order.kioskName}
                    </span>
                    <span className="text-xs lg:text-sm text-stone-500 font-mono">
                      #{order.id}
                    </span>
                  </div>
                  {getStatusBadge(order.status)}
                </div>

                {/* Items preview */}
                <div className="flex flex-col gap-1 text-xs lg:text-sm text-[#625B56]">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between">
                      <span>{item.quantity}x {item.name} {item.spiceLevel ? `(${item.spiceLevel})` : ''}</span>
                      <span className="text-stone-800 font-medium">Rp{(item.price * item.quantity).toLocaleString('id-ID')}</span>
                    </div>
                  ))}
                </div>

                {/* Total and Date */}
                <div className="flex items-center justify-between pt-2 border-t border-stone-100 text-xs lg:text-sm">
                  <div className="flex items-center gap-1.5 text-stone-500">
                    <Clock size={13} />
                    <span>{order.orderTime}</span>
                  </div>
                  <div className="font-bold text-sm lg:text-base text-[#C73532]">
                    Total: Rp{order.total.toLocaleString('id-ID')}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 pt-1">
                  <button
                    onClick={() => navigate('K09', { orderId: order.id })}
                    className="flex-1 h-9 lg:h-10 rounded-xl border border-stone-300 hover:border-[#C73532] text-xs lg:text-sm font-semibold text-stone-700 hover:text-[#C73532] flex items-center justify-center gap-1.5 transition-all"
                  >
                    <span>Lihat Tiket</span>
                    <ChevronRight size={13} />
                  </button>

                  <button
                    onClick={() => reorder(order)}
                    className="flex-1 h-9 lg:h-10 rounded-xl bg-[#FCECE9] hover:bg-[#F9D6D1] text-[#C73532] text-xs lg:text-sm font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                  >
                    <RefreshCw size={13} />
                    <span>Pesan Lagi</span>
                  </button>

                  {order.status === 'completed' && (
                    <button
                      onClick={() => {
                        setReviewOrder(order);
                        navigate('K11');
                      }}
                      className="h-9 lg:h-10 px-3 rounded-xl border border-amber-300 bg-amber-50 text-amber-800 text-xs lg:text-sm font-semibold flex items-center justify-center gap-1 hover:bg-amber-100"
                    >
                      <Star size={13} className="fill-amber-500 text-amber-500" />
                      <span>Ulas</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
