import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Star, Clock, MapPin, Plus, ShoppingBag, X } from 'lucide-react';

export default function K04KioskDetail() {
  const { currentKiosk, navigate, goBack, cart, setSelectedMenu } = useApp();
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [showCartPopup, setShowCartPopup] = useState(false);

  const categories = ['Semua', 'Makanan', 'Minuman'];

  const filteredMenus = currentKiosk.menus.filter(m => {
    if (activeCategory === 'Semua') return true;
    const cat = (m.category || '').toLowerCase();
    if (activeCategory.toLowerCase() === 'makanan') return cat.includes('makan');
    if (activeCategory.toLowerCase() === 'minuman') return cat.includes('minum');
    return cat === activeCategory.toLowerCase();
  });

  const cartItemsCount = cart
    .filter(item => item.kioskId === currentKiosk.id)
    .reduce((sum, item) => sum + item.quantity, 0);

  const prevCountRef = useRef(cartItemsCount);

  // Munculkan popup saat item keranjang bertambah/berubah, lalu otomatis hilang dalam 4 detik
  useEffect(() => {
    if (cartItemsCount > 0 && cartItemsCount !== prevCountRef.current) {
      setShowCartPopup(true);
      const timer = setTimeout(() => {
        setShowCartPopup(false);
      }, 4000);
      return () => clearTimeout(timer);
    }
    prevCountRef.current = cartItemsCount;
  }, [cartItemsCount]);

  const handleOpenMenu = (menu) => {
    setSelectedMenu(menu);
    navigate('K05', { menu });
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
          Halaman kios
        </h1>
      </div>

      <div className="px-6 lg:px-10 py-4 flex flex-col gap-4">
        {/* Kiosk Hero Card matching Figma */}
        <div className="bg-[#FCECE9] rounded-[18px] p-5 lg:p-8 border border-[#F8D2CC] flex flex-col gap-2 relative overflow-hidden shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs lg:text-sm font-bold text-[#C73532] uppercase tracking-wider bg-white/70 px-2.5 py-1 rounded-md">
              {currentKiosk.code}
            </span>
            <span className="text-xs lg:text-sm font-semibold text-emerald-800 bg-emerald-100/80 px-2.5 py-0.5 rounded-full border border-emerald-200">
              ● {currentKiosk.status}
            </span>
          </div>

          <h2 className="text-[24px] lg:text-[30px] font-bold text-[#292524] mt-1">
            {currentKiosk.name} · {currentKiosk.owner}
          </h2>
          <p className="text-xs lg:text-sm text-[#625B56] leading-relaxed">
            {currentKiosk.description}
          </p>

          <div className="flex flex-wrap items-center gap-y-1 gap-x-3 text-xs lg:text-sm text-[#625B56] mt-2 pt-2 border-t border-[#F8D2CC]/70">
            <span className="flex items-center gap-1 text-amber-800 font-bold">
              <Star size={13} className="fill-amber-500 text-amber-500" aria-hidden="true" />
              {currentKiosk.rating} ({currentKiosk.reviewCount} ulasan)
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock size={13} />
              {currentKiosk.hours} ({currentKiosk.prepTime})
            </span>
          </div>
        </div>

        {/* Menu Category Filter */}
        <div className="bg-[#FAF9F7] rounded-[14px] p-3.5 lg:p-5 border border-stone-200 flex flex-col gap-2">
          <span className="text-xs lg:text-sm font-bold text-[#292524]">Kategori Menu</span>
          <div className="flex gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 lg:px-5 lg:py-2 rounded-full text-xs lg:text-sm font-semibold transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#C73532] text-white shadow-sm'
                    : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Menu List Header */}
        <div className="flex items-center justify-between pt-1">
          <h3 className="text-[17px] lg:text-[22px] font-bold text-[#292524]">
            Daftar Menu Kios
          </h3>
          <span className="text-xs lg:text-sm text-stone-500">
            {filteredMenus.length} menu tersedia
          </span>
        </div>

        {/* Menu Cards - Grid on desktop */}
        {filteredMenus.length === 0 ? (
          <div className="py-10 flex flex-col items-center justify-center text-center px-4 bg-[#FAF9F7] rounded-2xl border border-dashed border-stone-200">
            <div className="text-3xl mb-2">🍽️</div>
            <p className="text-sm font-bold text-stone-800">
              Tidak ada menu {activeCategory.toLowerCase()}
            </p>
            <p className="text-xs text-stone-500 mt-1 max-w-[240px]">
              Kios ini saat ini belum menyediakan menu dalam kategori {activeCategory}.
            </p>
            <button
              onClick={() => setActiveCategory('Semua')}
              className="mt-3 px-4 py-1.5 bg-[#FCECE9] text-[#C73532] text-xs font-semibold rounded-xl hover:bg-[#FADCD7] transition-all cursor-pointer"
            >
              Lihat Semua Menu
            </button>
          </div>
        ) : (
          <div className="flex flex-col lg:grid lg:grid-cols-2 gap-3 lg:gap-4">
            {filteredMenus.map((menu) => (
              <div
                key={menu.id}
                onClick={() => handleOpenMenu(menu)}
                className="bg-white border border-stone-200/90 hover:border-[#C73532] rounded-[16px] p-3.5 lg:p-5 flex gap-3.5 lg:gap-4 items-center cursor-pointer transition-all hover:shadow-md group"
              >
                {/* Menu Image */}
                <div className="w-[76px] h-[76px] lg:w-[96px] lg:h-[96px] rounded-[14px] overflow-hidden shrink-0 border border-stone-200 bg-stone-100 relative group-hover:scale-105 transition-all">
                  <img
                    src={menu.image}
                    alt={menu.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = menu.category === 'Minuman'
                        ? 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80'
                        : 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80';
                    }}
                  />
                  {menu.isFavorite && (
                    <span className="absolute top-1 left-1 bg-[#C73532] text-white text-[9px] lg:text-[10px] font-bold px-1.5 py-0.5 rounded shadow-sm">
                      Favorit
                    </span>
                  )}
                </div>

                {/* Menu Info */}
                <div className="flex flex-col flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <h4 className="font-bold text-[15px] lg:text-[17px] text-[#292524] group-hover:text-[#C73532] truncate transition-colors">
                      {menu.name}
                    </h4>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${
                      menu.category === 'Makanan'
                        ? 'bg-amber-50 text-amber-800 border-amber-200'
                        : 'bg-cyan-50 text-cyan-800 border-cyan-200'
                    }`}>
                      {menu.category}
                    </span>
                  </div>
                  <p className="text-xs lg:text-sm text-[#625B56] line-clamp-1 mt-0.5">
                    {menu.desc}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="font-bold text-[14px] lg:text-[16px] text-[#C73532]">
                      Rp{menu.price.toLocaleString('id-ID')}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenMenu(menu);
                      }}
                      className="h-8 lg:h-9 px-3 lg:px-4 rounded-lg bg-[#FCECE9] hover:bg-[#C73532] text-[#C73532] hover:text-white text-xs lg:text-sm font-semibold flex items-center gap-1 transition-all"
                    >
                      <Plus size={14} />
                      <span>Pilih</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Popup Notifikasi Keranjang Sementara (otomatis hilang beberapa detik) */}
      {showCartPopup && cartItemsCount > 0 && (
        <div className="fixed bottom-20 lg:bottom-8 left-1/2 -translate-x-1/2 w-[92%] max-w-[360px] lg:max-w-[440px] z-40 transition-all duration-300 animate-in slide-in-from-bottom-5 fade-in">
          <div className="bg-[#C73532] text-white rounded-[16px] p-3 lg:p-3.5 flex items-center justify-between shadow-2xl shadow-red-950/30 border border-red-400/30">
            <button
              onClick={() => navigate('K06')}
              className="flex items-center gap-2.5 flex-1 min-w-0 text-left cursor-pointer"
            >
              <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
                <ShoppingBag size={17} className="text-white" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[11px] text-white/80 leading-none">
                  Keranjang diperbarui
                </span>
                <span className="text-xs lg:text-sm font-bold text-white truncate mt-0.5">
                  {cartItemsCount} item · Lihat Keranjang →
                </span>
              </div>
            </button>
            <button
              type="button"
              onClick={() => setShowCartPopup(false)}
              className="w-7 h-7 rounded-lg hover:bg-white/20 text-white/90 hover:text-white flex items-center justify-center shrink-0 transition-colors ml-2 cursor-pointer"
              title="Tutup Notifikasi"
              aria-label="Tutup notifikasi keranjang"
            >
              <X size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
