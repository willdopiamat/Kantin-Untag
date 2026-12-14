import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Clock, Utensils, QrCode, Banknote, ShieldCheck, ChevronRight } from 'lucide-react';

export default function K07Checkout() {
  const { 
    cart, 
    cartSubtotal, 
    cartServiceFee, 
    cartDiscount, 
    cartTotal, 
    checkoutDraft, 
    setCheckoutDraft, 
    navigate, 
    goBack,
    showToast 
  } = useApp();

  const [pickupTime, setPickupTime] = useState(checkoutDraft.pickupTime || 'Sekarang (10–15 menit)');
  const [takeawayType, setTakeawayType] = useState(checkoutDraft.takeawayType || 'Ambil di kantin');
  const [paymentMethod, setPaymentMethod] = useState(checkoutDraft.paymentMethod || 'QRIS');

  const kioskName = cart[0]?.kioskName || 'Kantin 1';
  const kioskCode = cart[0]?.kioskCode || 'Kios A-01';

  const handleProceedToPayment = () => {
    try {
      // Validasi keranjang tidak kosong
      if (cart.length === 0) {
        showToast('Keranjang kosong. Tambahkan menu terlebih dahulu.', 'error');
        navigate('K03');
        return;
      }

      // Validasi metode pembayaran
      if (!paymentMethod) {
        showToast('Pilih metode pembayaran terlebih dahulu', 'error');
        return;
      }

      // Validasi waktu ambil
      if (!pickupTime) {
        showToast('Pilih waktu pengambilan terlebih dahulu', 'error');
        return;
      }

      setCheckoutDraft({
        pickupTime,
        takeawayType,
        paymentMethod,
        kioskId: cart[0]?.kioskId || 'kios-1'
      });
      navigate('K08');
    } catch (error) {
      console.error('[Checkout] Galat:', error);
      showToast('Gagal melanjutkan ke pembayaran. Silakan coba lagi.', 'error');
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
          Checkout
        </h1>
      </div>

      <div className="px-6 lg:px-10 py-4 flex flex-col lg:flex-row lg:gap-8">
        {/* Left: Options */}
        <div className="flex flex-col gap-4 lg:flex-1">
          {/* Pickup Location Card */}
          <div className="bg-[#FCECE9] rounded-[16px] p-4 lg:p-5 border border-[#F8D2CC] flex flex-col gap-1.5 shadow-xs">
            <div className="text-xs lg:text-sm font-bold text-[#C73532] uppercase tracking-wider">
              Ambil di {kioskName}
            </div>
            <div className="text-sm lg:text-base font-bold text-[#292524]">
              {kioskName} · Kantin Pusat ({kioskCode})
            </div>
            <p className="text-xs lg:text-sm text-[#625B56] leading-relaxed">
              Estimasi siap 10–15 menit setelah pesanan dikonfirmasi oleh kios.
            </p>
          </div>

          {/* Pickup Time Selector */}
          <div className="bg-[#FAF9F7] rounded-[16px] p-4 lg:p-5 border border-stone-200 flex flex-col gap-2.5">
            <span className="text-xs lg:text-sm font-bold text-[#292524] flex items-center gap-1.5">
              <Clock size={14} className="text-[#C73532]" aria-hidden="true" />
              <span>Waktu ambil pesanan</span>
            </span>
            <div className="grid grid-cols-2 gap-2">
              {[
                'Sekarang (10–15 menit)',
                'Jadwalkan 12.30'
              ].map((timeOption) => {
                const isSelected = pickupTime === timeOption;
                return (
                  <button
                    key={timeOption}
                    type="button"
                    onClick={() => setPickupTime(timeOption)}
                    className={`p-2.5 lg:p-3 rounded-xl border text-xs lg:text-sm font-semibold flex items-center justify-center text-center transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#C73532] text-white border-[#C73532] shadow-sm'
                        : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'
                    }`}
                  >
                    {timeOption}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Takeaway Type Selector */}
          <div className="bg-[#FAF9F7] rounded-[16px] p-4 lg:p-5 border border-stone-200 flex flex-col gap-2.5">
            <span className="text-xs lg:text-sm font-bold text-[#292524] flex items-center gap-1.5">
              <Utensils size={14} className="text-[#C73532]" aria-hidden="true" />
              <span>Cara terima makanan</span>
            </span>
            <div className="grid grid-cols-2 gap-2">
              {[
                'Ambil di kantin',
                'Bungkus bawa pulang'
              ].map((typeOption) => {
                const isSelected = takeawayType === typeOption;
                return (
                  <button
                    key={typeOption}
                    type="button"
                    onClick={() => setTakeawayType(typeOption)}
                    className={`p-2.5 lg:p-3 rounded-xl border text-xs lg:text-sm font-semibold flex items-center justify-center text-center transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#C73532] text-white border-[#C73532] shadow-sm'
                        : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'
                    }`}
                  >
                    {typeOption}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Payment Method Selector */}
          <div className="flex flex-col gap-2.5">
            <span className="text-xs lg:text-sm font-bold text-[#292524]">
              Pilih metode pembayaran
            </span>

            {/* QRIS Option */}
            <button
              type="button"
              onClick={() => setPaymentMethod('QRIS')}
              className={`w-full p-4 lg:p-5 rounded-[16px] border flex items-center justify-between text-left transition-all cursor-pointer ${
                paymentMethod === 'QRIS'
                  ? 'bg-[#FCECE9] border-[#C73532] shadow-sm'
                  : 'bg-[#FAF9F7] border-stone-200 hover:bg-stone-100'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-white border border-stone-200 flex items-center justify-center text-[#C73532] shrink-0">
                  <QrCode size={20} />
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <span className="text-sm lg:text-base font-bold text-[#292524]">QRIS Instant</span>
                    <span className="text-[10px] lg:text-xs bg-red-100 text-[#C73532] font-bold px-1.5 py-0.5 rounded">
                      Rekomendasi
                    </span>
                  </div>
                  <span className="text-xs lg:text-sm text-[#625B56] mt-0.5">
                    Bayar otomatis via GoPay, OVO, Dana, BCA, Livin, dll.
                  </span>
                </div>
              </div>
              <ChevronRight size={18} className={paymentMethod === 'QRIS' ? 'text-[#C73532]' : 'text-stone-400'} />
            </button>

            {/* Cash Option */}
            <button
              type="button"
              onClick={() => setPaymentMethod('Tunai')}
              className={`w-full p-4 lg:p-5 rounded-[16px] border flex items-center justify-between text-left transition-all cursor-pointer ${
                paymentMethod === 'Tunai'
                  ? 'bg-[#FCECE9] border-[#C73532] shadow-sm'
                  : 'bg-[#FAF9F7] border-stone-200 hover:bg-stone-100'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-white border border-stone-200 flex items-center justify-center text-stone-700 shrink-0">
                  <Banknote size={20} />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm lg:text-base font-bold text-[#292524]">Bayar Tunai di Kios</span>
                  <span className="text-xs lg:text-sm text-[#625B56] mt-0.5">
                    Bayar langsung ke kasir saat mengambil makanan.
                  </span>
                </div>
              </div>
              <ChevronRight size={18} className={paymentMethod === 'Tunai' ? 'text-[#C73532]' : 'text-stone-400'} />
            </button>
          </div>
        </div>

        {/* Right: Order Summary (desktop sidebar) */}
        <div className="flex flex-col gap-4 lg:w-[380px] lg:sticky lg:top-4 lg:self-start mt-4 lg:mt-0">
          {/* Order Items Summary */}
          <div className="bg-white rounded-[16px] p-4 lg:p-5 border border-stone-200 flex flex-col gap-2">
            <span className="text-xs lg:text-sm font-bold text-[#292524]">
              Item yang dipesan ({cart.length})
            </span>
            <div className="divide-y divide-stone-100">
              {cart.map((item) => (
                <div key={item.id} className="py-2 flex items-center justify-between text-xs lg:text-sm">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#C73532]">{item.quantity}x</span>
                    <span className="font-medium text-stone-800">{item.name}</span>
                  </div>
                  <span className="font-semibold text-stone-700">
                    Rp{(item.price * item.quantity).toLocaleString('id-ID')}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-sm lg:text-base font-bold text-[#292524]">
              <span>Total Bayar</span>
              <span className="text-[#C73532]">
                Rp{cartTotal.toLocaleString('id-ID')}
              </span>
            </div>
          </div>

          {/* Proceed Action Button */}
          <button
            onClick={handleProceedToPayment}
            className="w-full h-[52px] lg:h-[56px] bg-[#C73532] hover:bg-[#B32D2A] active:scale-[0.99] text-white font-semibold rounded-[12px] text-sm lg:text-base transition-all shadow-md flex items-center justify-between px-5 cursor-pointer mt-1"
          >
            <span>Konfirmasi & Lanjut Bayar</span>
            <span className="font-bold">
              Rp{cartTotal.toLocaleString('id-ID')} →
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
