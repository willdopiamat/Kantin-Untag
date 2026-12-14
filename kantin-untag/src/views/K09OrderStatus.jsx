import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ArrowLeft, CheckCircle2, ChefHat, Sparkles, RefreshCw, MessageSquarePlus, PhoneCall, HelpCircle, Trash2 } from 'lucide-react';
import ConfirmModal from '../components/ConfirmModal';

export default function K09OrderStatus() {
  const { currentOrder, advanceOrderStatus, cancelOrder, navigate, goBack, setReviewOrder, showToast } = useApp();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);

  const order = currentOrder;

  const statusSteps = [
    { key: 'confirmed', label: 'Diterima', icon: CheckCircle2, desc: 'Pesanan telah masuk ke kios' },
    { key: 'cooking', label: 'Dimasak', icon: ChefHat, desc: 'Makanan sedang disiapkan kios' },
    { key: 'ready', label: 'Siap Diambil', icon: Sparkles, desc: 'Silakan ambil di meja kios' },
    { key: 'completed', label: 'Selesai', icon: CheckCircle2, desc: 'Pesanan telah diterima' }
  ];

  const currentStepIndex = statusSteps.findIndex(s => s.key === order.status);

  const getStatusBadge = () => {
    switch (order.status) {
      case 'confirmed':
        return <span className="bg-amber-100 text-amber-800 text-xs lg:text-sm font-bold px-3 py-1 rounded-full border border-amber-300">Menunggu Konfirmasi</span>;
      case 'cooking':
        return <span className="bg-orange-100 text-orange-800 text-xs lg:text-sm font-bold px-3 py-1 rounded-full border border-orange-300">Sedang Dimasak</span>;
      case 'ready':
        return <span className="bg-emerald-100 text-emerald-800 text-xs lg:text-sm font-bold px-3 py-1 rounded-full border border-emerald-300 animate-pulse">Siap Diambil 🎉</span>;
      case 'completed':
        return <span className="bg-stone-100 text-stone-800 text-xs lg:text-sm font-bold px-3 py-1 rounded-full border border-stone-300">Pesanan Selesai</span>;
      default:
        return null;
    }
  };

  const handleRefreshStatus = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      advanceOrderStatus(order.id);
      showToast('Status pesanan berhasil diperbarui');
    }, 600);
  };

  const handleOpenReview = () => {
    setReviewOrder(order);
    navigate('K11');
  };

  return (
    <div className="flex flex-col flex-1 pb-10 overflow-y-auto bg-white">
      {/* Top Header */}
      <div className="px-5 lg:px-10 pt-3 pb-3 flex items-center justify-between border-b border-stone-100">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={goBack}
            aria-label="Kembali"
            className="w-9 h-9 rounded-full bg-[#FAF9F7] hover:bg-stone-200 border border-stone-200 flex items-center justify-center text-stone-700 transition-all cursor-pointer"
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
          <h1 className="font-bold text-[20px] lg:text-[26px] text-[#292524] tracking-tight">
            Status Pesanan
          </h1>
        </div>
        <button
          onClick={() => navigate('K10')}
          className="text-xs lg:text-sm text-[#C73532] font-semibold hover:underline"
        >
          Riwayat
        </button>
      </div>

      <div className="px-5 lg:px-10 py-4 flex flex-col lg:flex-row lg:gap-8">
        {/* Left: Status + Ticket */}
        <div className="flex flex-col gap-4 lg:flex-1">
          {/* Order Status Badge & Message */}
          <div className="flex flex-col items-center gap-1.5 text-center py-1">
            {getStatusBadge()}
            <h2 className="text-[19px] lg:text-[24px] font-extrabold text-[#292524] tracking-tight mt-1">
              {order.status === 'ready'
                ? 'Pesanan Siap Diambil di Kios!'
                : order.status === 'cooking'
                  ? 'Koki Sedang Menyiapkan Makanan'
                  : order.status === 'completed'
                    ? 'Pesanan Selesai Dinikmati'
                    : 'Pesanan Diterima oleh Kios'}
            </h2>
            <p className="text-xs lg:text-sm text-[#625B56] max-w-[280px] lg:max-w-[400px]">
              Tunjukkan kode tiket atau barcode di bawah ini kepada kasir saat pengambilan makanan.
            </p>
          </div>

          {/* Realistic Pickup Ticket Card */}
          <div className="bg-[#FAF9F7] rounded-[22px] border-2 border-stone-200 p-4 lg:p-6 flex flex-col gap-3.5 shadow-sm relative overflow-hidden">
            {/* Top Ticket Header */}
            <div className="flex items-center justify-between pb-3 border-b border-dashed border-stone-300">
              <div>
                <span className="text-[11px] lg:text-xs font-semibold text-stone-500 uppercase tracking-wider">
                  Nomor Antrean
                </span>
                <div className="text-[22px] lg:text-[28px] font-black text-[#C73532] tracking-tight">
                  #{order.id}
                </div>
              </div>
              <div className="text-right">
                <span className="text-[11px] lg:text-xs font-semibold text-stone-500 uppercase tracking-wider">
                  Waktu Ambil
                </span>
                <div className="text-xs lg:text-sm font-bold text-stone-800">
                  {order.pickupTime}
                </div>
              </div>
            </div>

            {/* Location & Kiosk Info */}
            <div className="flex flex-col gap-0.5 text-xs lg:text-sm">
              <span className="text-[#625B56]">Lokasi Pengambilan:</span>
              <span className="font-bold text-[#292524] text-sm lg:text-base">
                {order.pickupLocation} ({order.kioskName})
              </span>
              <span className="text-[11px] lg:text-xs text-[#C73532] font-semibold">
                {order.takeawayType} • {order.paymentStatus}
              </span>
            </div>

            {/* Visual Barcode / QR Ticket */}
            <div className="bg-white p-3 rounded-xl border border-stone-200 flex flex-col items-center gap-1.5">
              <div className="flex items-center gap-1.5 h-9 lg:h-12 w-full justify-center">
                {[3, 1, 4, 2, 5, 2, 1, 3, 4, 2, 6, 1, 3, 2, 4, 1, 5, 2, 3].map((w, i) => (
                  <div key={i} className="bg-stone-900 h-full rounded-xs" style={{ width: `${w * 2}px` }}></div>
                ))}
              </div>
              <span className="font-mono text-[11px] lg:text-sm tracking-widest text-stone-600 font-bold">
                {order.id}-UNTAG
              </span>
            </div>
          </div>
        </div>

        {/* Right: Timeline + Details */}
        <div className="flex flex-col gap-4 lg:w-[400px] mt-4 lg:mt-0">
          {/* Step Progression Timeline */}
          <div className="bg-white rounded-[18px] p-4 lg:p-5 border border-stone-200 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs lg:text-sm font-bold text-[#292524]">
                Alur Pesanan
              </span>
              <button
                onClick={handleRefreshStatus}
                disabled={isRefreshing || order.status === 'completed'}
                className="text-[11px] lg:text-xs font-semibold text-[#C73532] flex items-center gap-1 hover:underline cursor-pointer disabled:text-stone-400"
              >
                <RefreshCw size={12} className={isRefreshing ? 'animate-spin' : ''} />
                <span>{order.status === 'completed' ? 'Status Terkini' : 'Perbarui Status'}</span>
              </button>
            </div>

            <div className="flex flex-col gap-3.5 relative pl-3 before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-[2px] before:bg-stone-200">
              {statusSteps.map((step, idx) => {
                const isPassed = idx <= currentStepIndex;
                const isCurrent = idx === currentStepIndex;
                const Icon = step.icon;

                return (
                  <div key={step.key} className="flex items-start gap-3 relative z-10">
                    <div className={`w-7 h-7 lg:w-8 lg:h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${isPassed
                      ? 'bg-[#C73532] text-white shadow-xs'
                      : 'bg-stone-100 text-stone-400 border border-stone-200'
                      }`}>
                      <Icon size={14} />
                    </div>
                    <div className="flex flex-col">
                      <span className={`text-xs lg:text-sm font-bold ${isCurrent ? 'text-[#C73532]' : isPassed ? 'text-stone-900' : 'text-stone-500'}`}>
                        {step.label} {isCurrent && '●'}
                      </span>
                      <span className="text-[11px] lg:text-xs text-stone-500">
                        {step.desc}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Ordered Items Preview */}
          <div className="bg-[#FAF9F7] rounded-[16px] p-4 lg:p-5 border border-stone-200 flex flex-col gap-2">
            <span className="text-xs lg:text-sm font-bold text-[#292524]">
              Rincian Item
            </span>
            <div className="divide-y divide-stone-200">
              {order.items.map((item, idx) => (
                <div key={idx} className="py-2 flex items-center justify-between text-xs lg:text-sm">
                  <div>
                    <span className="font-bold text-[#C73532] mr-2">{item.quantity}x</span>
                    <span className="font-medium text-stone-800">{item.name}</span>
                  </div>
                  <span className="font-semibold text-stone-700">
                    Rp{(item.price * item.quantity).toLocaleString('id-ID')}
                  </span>
                </div>
              ))}
            </div>
            <div className="pt-2 border-t border-stone-200 flex items-center justify-between text-xs lg:text-sm font-bold text-stone-900">
              <span>Total Tagihan</span>
              <span className="text-sm lg:text-base text-[#C73532]">
                Rp{order.total.toLocaleString('id-ID')}
              </span>
            </div>
          </div>

          {/* Action Button */}
          {order.status === 'completed' ? (
            <button
              onClick={handleOpenReview}
              className="w-full h-[48px] lg:h-[52px] bg-[#C73532] hover:bg-[#B32D2A] text-white font-semibold rounded-[14px] text-xs lg:text-sm transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageSquarePlus size={16} />
              <span>Beri Ulasan Kios</span>
            </button>
          ) : (
            <div className="flex flex-col gap-2">
              <div className="flex gap-2">
                <button
                  onClick={() => showToast('Menghubungi kios via WhatsApp/Telepon Kampus...')}
                  className="flex-1 h-10 lg:h-12 rounded-xl border border-stone-300 hover:border-stone-400 text-xs lg:text-sm font-semibold text-stone-700 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <PhoneCall size={14} className="text-stone-600" />
                  <span>Hubungi Kios</span>
                </button>
                <button
                  onClick={() => showToast('Pusat Bantuan Layanan Kantin: 0812-3456-7890')}
                  className="h-10 lg:h-12 px-4 rounded-xl border border-stone-300 hover:border-stone-400 text-xs lg:text-sm font-semibold text-stone-700 flex items-center justify-center gap-1 cursor-pointer"
                >
                  <HelpCircle size={14} />
                  <span>Bantuan</span>
                </button>
              </div>

              {/* Tombol Batalkan / Hapus Pesanan Aktif */}
              <button
                type="button"
                onClick={() => setIsCancelModalOpen(true)}
                className="w-full py-2 text-xs font-semibold text-red-600 hover:text-red-700 hover:bg-red-50 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer mt-1"
              >
                <Trash2 size={13} />
                <span>Batalkan Pesanan Ini</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Double Confirmation Modal Pop-up untuk Batalkan/Hapus Pesanan */}
      <ConfirmModal
        isOpen={isCancelModalOpen}
        title={`Batalkan Pesanan #${order.id}?`}
        message="Apakah Anda yakin ingin membatalkan pesanan ini? Pesanan yang dibatalkan akan dihapus dari antrean kios."
        confirmText="Ya, Batalkan Pesanan"
        onConfirm={() => {
          setIsCancelModalOpen(false);
          cancelOrder(order.id);
        }}
        onCancel={() => setIsCancelModalOpen(false)}
      />
    </div>
  );
}
