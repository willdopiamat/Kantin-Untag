import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import qrisImage from '../assets/qris.png';

export default function K08Payment() {
  const { cartTotal, checkoutDraft, confirmOrder, goBack, showToast } = useApp();
  const [timeLeft, setTimeLeft] = useState(599); // 10 minutes
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleCompletePayment = () => {
    try {
      setIsProcessing(true);
      setTimeout(() => {
        try {
          setIsProcessing(false);
          confirmOrder();
        } catch (error) {
          setIsProcessing(false);
          console.error('[Payment] Galat konfirmasi pesanan:', error);
          showToast('Gagal memproses pembayaran. Silakan coba lagi.', 'error');
        }
      }, 600);
    } catch (error) {
      setIsProcessing(false);
      console.error('[Payment] Galat:', error);
      showToast('Terjadi kesalahan saat memproses pembayaran', 'error');
    }
  };

  return (
    <div className="flex flex-col flex-1 pb-8 overflow-y-auto bg-white">
      {/* Top Header */}
      <div className="px-5 lg:px-10 pt-3 pb-3 flex items-center gap-3 border-b border-stone-100">
        <button
          type="button"
          onClick={goBack}
          aria-label="Kembali"
          className="w-9 h-9 rounded-full bg-[#FAF9F7] hover:bg-stone-200 border border-stone-200 flex items-center justify-center text-stone-700 transition-all cursor-pointer"
        >
          <ArrowLeft size={18} aria-hidden="true" />
        </button>
        <h1 className="font-bold text-[20px] lg:text-[26px] text-[#292524] tracking-tight">
          Pembayaran {checkoutDraft.paymentMethod}
        </h1>
      </div>

      <div className="px-5 lg:px-10 py-4 flex flex-col gap-4 items-center lg:max-w-2xl lg:mx-auto lg:w-full">
        {/* Total Amount Box */}
        <div className="w-full bg-[#FAF9F7] rounded-[18px] p-4 lg:p-6 border border-stone-200 text-center flex flex-col gap-1">
          <span className="text-xs lg:text-sm text-[#625B56] font-medium">Total Tagihan</span>
          <div className="text-[28px] lg:text-[36px] font-extrabold text-[#C73532]">
            Rp{cartTotal.toLocaleString('id-ID')}
          </div>
          <span className="text-[11px] lg:text-sm text-stone-500">
            Metode: <strong className="text-stone-800">{checkoutDraft.paymentMethod}</strong>
          </span>
        </div>

        {checkoutDraft.paymentMethod === 'QRIS' ? (
          /* QRIS View */
          <div className="w-full flex flex-col items-center gap-3">
            {/* Timer countdown */}
            <div className="flex items-center gap-1.5 bg-[#FCECE9] text-[#C73532] text-xs lg:text-sm font-bold px-3 py-1.5 rounded-full border border-[#F8D2CC]">
              <Clock size={13} />
              <span>Selesaikan dalam {formatTime(timeLeft)}</span>
            </div>

            {/* QR Code Container */}
            <div className="p-4 lg:p-6 bg-white border-2 border-stone-800 rounded-[22px] shadow-md flex flex-col items-center w-full max-w-[290px] lg:max-w-[340px]">
              <div className="flex items-center justify-between w-full pb-2 mb-3 border-b border-stone-200 text-[10px] lg:text-xs font-bold text-stone-700 uppercase tracking-widest">
                <div className="flex items-center gap-1.5">
                  <span className="px-1.5 py-0.5 bg-[#C73532] text-white rounded text-[9px] font-black">QRIS</span>
                  <span className="text-stone-800 font-extrabold">PEMBAYARAN</span>
                </div>
                <span className="text-[#C73532] font-black">UNTAG-SBY</span>
              </div>

              {/* QR Code Display from User Upload */}
              <div className="w-[200px] h-[200px] lg:w-[230px] lg:h-[230px] bg-white p-2 border-2 border-stone-900 rounded-2xl flex items-center justify-center shadow-inner">
                <img
                  src={qrisImage}
                  alt="QRIS Pembayaran Kantin Untag Surabaya"
                  className="w-full h-full object-contain rounded-lg"
                  onError={(e) => { e.target.src = '/qris.png'; }}
                />
              </div>

              <div className="mt-3 text-center w-full">
                <p className="text-xs lg:text-sm font-bold text-[#292524] tracking-tight">
                  KANTIN UNTAG SURABAYA
                </p>
                <p className="text-[10px] lg:text-[11px] text-stone-500 font-mono mt-0.5">
                  NMID: ID1020039482910
                </p>
              </div>

              <span className="text-[11px] lg:text-xs text-stone-500 mt-2.5 font-medium text-center bg-stone-50 px-3 py-1.5 rounded-lg border border-stone-200 w-full">
                Scan dengan GoPay, OVO, Dana, BCA, Livin, dll.
              </span>
            </div>

            {/* Supported Banks / Wallets logos */}
            <div className="flex items-center justify-center gap-1.5 lg:gap-2 text-[10px] lg:text-xs text-stone-500 font-semibold flex-wrap">
              <span className="bg-stone-100 px-2 py-0.5 rounded">BCA</span>
              <span className="bg-stone-100 px-2 py-0.5 rounded">Mandiri</span>
              <span className="bg-stone-100 px-2 py-0.5 rounded">GoPay</span>
              <span className="bg-stone-100 px-2 py-0.5 rounded">OVO</span>
              <span className="bg-stone-100 px-2 py-0.5 rounded">ShopeePay</span>
            </div>
          </div>
        ) : (
          /* Cash View */
          <div className="w-full p-5 lg:p-8 bg-[#FAF9F7] rounded-[18px] border border-stone-200 flex flex-col gap-3 text-center">
            <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center mx-auto">
              <AlertCircle size={24} />
            </div>
            <h2 className="font-bold text-sm lg:text-lg text-[#292524]">
              Bayar Tunai di Kasir Kios
            </h2>
            <p className="text-xs lg:text-sm text-[#625B56] leading-relaxed">
              Silakan siapkan uang pas sebesar <strong>Rp{cartTotal.toLocaleString('id-ID')}</strong> saat mengambil pesanan di kios kantin.
            </p>
          </div>
        )}

        {/* Action Button */}
        <div className="w-full mt-2 flex flex-col gap-2">
          <button
            onClick={handleCompletePayment}
            disabled={isProcessing}
            className="w-full h-[50px] lg:h-[54px] bg-[#C73532] hover:bg-[#B32D2A] active:scale-[0.99] text-white font-semibold rounded-[14px] text-sm lg:text-base transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
          >
            {isProcessing ? (
              <span className="animate-pulse">Memverifikasi transaksi...</span>
            ) : (
              <>
                <CheckCircle2 size={18} />
                <span>Saya Sudah Membayar</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
