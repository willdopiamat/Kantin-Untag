import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Trash2, Plus, Minus, ShoppingBag, Store, MapPin } from 'lucide-react';
import ConfirmModal from '../components/ConfirmModal';

export default function K06Cart() {
  const {
    cart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    cartSubtotal,
    cartServiceFee,
    cartDiscount,
    cartTotal,
    navigate,
    goBack
  } = useApp();

  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    title: '',
    message: '',
    confirmText: 'Ya, Hapus',
    onConfirm: null
  });

  const kioskName = cart[0]?.kioskName || 'Kantin 1';
  const kioskCode = cart[0]?.kioskCode || 'Kios A-01';
  const kioskId = cart[0]?.kioskId || 'kios-1';

  const handleClearCartClick = () => {
    setConfirmModal({
      isOpen: true,
      title: 'Kosongkan Keranjang Pesanan?',
      message: `Semua menu (${cart.length} item) akan dihapus dari keranjang pesanan Anda.`,
      confirmText: 'Ya, Kosongkan',
      onConfirm: () => {
        clearCart();
        setConfirmModal(prev => ({ ...prev, isOpen: false }));
      }
    });
  };

  const handleRemoveItemClick = (item) => {
    setConfirmModal({
      isOpen: true,
      title: 'Hapus Menu dari Pesanan?',
      message: `Apakah Anda yakin ingin menghapus "${item.name}" dari keranjang pesanan?`,
      confirmText: 'Ya, Hapus',
      onConfirm: () => {
        removeFromCart(item.id);
        setConfirmModal(prev => ({ ...prev, isOpen: false }));
      }
    });
  };

  const handleDecreaseQuantity = (item) => {
    if (item.quantity <= 1) {
      handleRemoveItemClick(item);
    } else {
      updateCartQuantity(item.id, -1);
    }
  };

  return (
    <div className="flex flex-col flex-1 pb-10 overflow-y-auto bg-white">
      {/* Top Header */}
      <div className="px-6 lg:px-10 pt-4 pb-2 flex items-center justify-between border-b border-stone-100">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={goBack}
            aria-label="Kembali"
            className="w-9 h-9 rounded-full bg-[#FAF9F7] hover:bg-stone-200 border border-stone-200 flex items-center justify-center text-stone-700 transition-all cursor-pointer"
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
          <h1 className="font-bold text-[22px] lg:text-[28px] text-[#292524] tracking-tight">
            Keranjang
          </h1>
        </div>
        {cart.length > 0 && (
          <button
            onClick={handleClearCartClick}
            className="text-xs lg:text-sm text-[#C73532] hover:underline font-semibold flex items-center gap-1 cursor-pointer"
          >
            <Trash2 size={13} />
            <span>Hapus Semua</span>
          </button>
        )}
      </div>

      <div className="px-6 lg:px-10 py-4 flex flex-col gap-4">
        {cart.length === 0 ? (
          /* Empty Cart State */
          <div className="py-16 flex flex-col items-center justify-center text-center px-4 bg-[#FAF9F7] rounded-[20px] border border-dashed border-stone-200 my-4">
            <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-[#FCECE9] flex items-center justify-center text-[#C73532] mb-3">
              <ShoppingBag size={28} />
            </div>
            <h2 className="text-base lg:text-lg font-bold text-stone-800">
              Keranjang masih kosong
            </h2>
            <p className="text-xs lg:text-sm text-stone-500 mt-1 max-w-[240px] leading-relaxed">
              Belum ada makanan yang dipilih. Silakan jelajahi kios kantin favoritmu.
            </p>
            <button
              onClick={() => navigate('K03')}
              className="mt-5 px-5 py-2.5 bg-[#C73532] hover:bg-[#B32D2A] text-white text-xs lg:text-sm font-semibold rounded-xl shadow-sm transition-all"
            >
              Mulai Pilih Menu
            </button>
          </div>
        ) : (
          <>
            {/* Desktop layout: cart items + summary side by side */}
            <div className="flex flex-col lg:flex-row lg:gap-8">
              <div className="flex flex-col gap-4 lg:flex-1">
                {/* Active Kiosk Indicator */}
                <div className="flex items-center gap-2 text-xs lg:text-sm font-semibold text-[#292524] bg-[#FAF9F7] px-3.5 py-2 lg:py-3 rounded-xl border border-stone-200">
                  <Store size={15} className="text-[#C73532]" />
                  <span>{kioskName} · {kioskCode}</span>
                </div>

                {/* Cart Items List */}
                <div className="flex flex-col gap-3">
                  {cart.map((item) => {
                    const addonsPrice = (item.addons || []).reduce((sum, a) => sum + (a.price || 3000), 0);
                    const itemTotalPrice = (item.price + addonsPrice) * item.quantity;

                    return (
                      <div
                        key={item.id}
                        className="p-3.5 lg:p-5 rounded-[16px] border border-stone-200 bg-white flex flex-col gap-3 shadow-xs"
                      >
                        <div className="flex gap-3 lg:gap-4">
                          {/* Image */}
                          <div className="w-[72px] h-[72px] lg:w-[90px] lg:h-[90px] rounded-xl overflow-hidden shrink-0 border border-stone-200 bg-stone-100">
                            <img
                              src={item.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80"}
                              alt={item.name}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80';
                              }}
                            />
                          </div>

                          {/* Details */}
                          <div className="flex flex-col flex-1 min-w-0">
                            <div className="flex items-start justify-between">
                              <h2 className="font-bold text-sm lg:text-base text-[#292524] truncate">
                                {item.name}
                              </h2>
                              <button
                                type="button"
                                onClick={() => handleRemoveItemClick(item)}
                                className="text-stone-500 hover:text-red-600 transition-colors p-1 cursor-pointer"
                                title="Hapus menu ini"
                                aria-label={`Hapus ${item.name} dari keranjang`}
                              >
                                <Trash2 size={15} aria-hidden="true" />
                              </button>
                            </div>

                            {/* Spice / Sweetness & Addons */}
                            <div className="flex flex-wrap gap-1 mt-1 text-[11px] lg:text-xs text-[#625B56]">
                              <span className="bg-stone-100 px-1.5 py-0.5 rounded text-stone-700 font-medium">
                                {item.spiceLevel}
                              </span>
                              {item.addons && item.addons.map((a) => (
                                <span key={a.name || a} className="bg-[#FCECE9] text-[#C73532] px-1.5 py-0.5 rounded font-medium">
                                  +{a.name || a}
                                </span>
                              ))}
                            </div>

                            {item.note && (
                              <p className="text-[11px] lg:text-xs text-stone-600 italic mt-1 truncate">
                                "{item.note}"
                              </p>
                            )}

                            <div className="flex items-center justify-between mt-2">
                              <span className="font-bold text-xs lg:text-sm text-[#C73532]">
                                Rp{itemTotalPrice.toLocaleString('id-ID')}
                              </span>

                              {/* Stepper */}
                              <div className="flex items-center gap-2 bg-[#FAF9F7] px-2 py-1 rounded-lg border border-stone-200">
                                <button
                                  type="button"
                                  onClick={() => handleDecreaseQuantity(item)}
                                  className="text-stone-600 hover:text-stone-900 p-0.5 cursor-pointer"
                                  title="Kurangi jumlah"
                                  aria-label={`Kurangi jumlah ${item.name}`}
                                >
                                  <Minus size={13} aria-hidden="true" />
                                </button>
                                <span className="w-4 text-center font-bold text-xs lg:text-sm text-[#292524]">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateCartQuantity(item.id, 1)}
                                  className="text-stone-600 hover:text-stone-900 p-0.5 cursor-pointer"
                                  title="Tambah jumlah"
                                  aria-label={`Tambah jumlah ${item.name}`}
                                >
                                  <Plus size={13} aria-hidden="true" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Add More Menu Button */}
                <button
                  onClick={() => navigate('K04', { kioskId })}
                  className="w-full h-[46px] lg:h-[50px] rounded-[12px] bg-[#FCECE9] hover:bg-[#F9D6D1] text-[#C73532] font-semibold text-xs lg:text-sm flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <Plus size={15} />
                  <span> Tambah menu lain</span>
                </button>
              </div>

              {/* Right side: Summary (desktop) */}
              <div className="flex flex-col gap-4 lg:w-[380px] lg:sticky lg:top-4 lg:self-start mt-4 lg:mt-0">
                {/* Pickup Notice Card */}
                <div className="bg-[#FAF9F7] rounded-[14px] p-4 lg:p-5 border border-stone-200/90 flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 text-xs lg:text-sm font-bold text-[#292524]">
                    <MapPin size={14} className="text-[#C73532]" />
                    <span>Ambil sendiri</span>
                  </div>
                  <p className="text-xs lg:text-sm text-[#625B56] leading-relaxed">
                    Ambil pesanan langsung di {kioskName} ({kioskCode}) saat jeda kelas.
                  </p>
                </div>

                {/* Payment Summary */}
                <div className="bg-white rounded-[16px] p-4 lg:p-5 border border-stone-200 flex flex-col gap-2.5">
                  <h2 className="text-sm lg:text-base font-bold text-[#292524] border-b border-stone-100 pb-2">
                    Ringkasan pembayaran
                  </h2>

                  <div className="flex items-center justify-between text-xs lg:text-sm text-[#625B56]">
                    <span>Subtotal menu</span>
                    <span className="font-semibold text-stone-800">
                      Rp{cartSubtotal.toLocaleString('id-ID')}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs lg:text-sm text-[#625B56]">
                    <span>Biaya layanan kantin</span>
                    <span className="font-semibold text-stone-800">
                      Rp{cartServiceFee.toLocaleString('id-ID')}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs lg:text-sm text-emerald-700">
                    <span>Diskon mahasiswa Untag</span>
                    <span className="font-semibold">
                      -Rp{cartDiscount.toLocaleString('id-ID')}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm lg:text-base font-bold text-[#292524] pt-2 border-t border-stone-100">
                    <span>Total tagihan</span>
                    <span className="text-[#C73532] text-base lg:text-lg">
                      Rp{cartTotal.toLocaleString('id-ID')}
                    </span>
                  </div>
                </div>

                {/* Checkout Action Button */}
                <button
                  onClick={() => navigate('K07')}
                  className="w-full h-[50px] lg:h-[54px] bg-[#C73532] hover:bg-[#B32D2A] active:scale-[0.99] text-white font-semibold rounded-[12px] text-sm lg:text-base transition-all shadow-md flex items-center justify-between px-5 cursor-pointer mt-1"
                >
                  <span>Lanjut checkout</span>
                  <span className="font-bold">
                    Rp{cartTotal.toLocaleString('id-ID')} →
                  </span>
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Double Confirmation Modal Pop-up untuk Hapus Pesanan */}
      <ConfirmModal
        isOpen={confirmModal.isOpen}
        title={confirmModal.title}
        message={confirmModal.message}
        confirmText={confirmModal.confirmText}
        onConfirm={confirmModal.onConfirm}
        onCancel={() => setConfirmModal(prev => ({ ...prev, isOpen: false }))}
      />
    </div>
  );
}
