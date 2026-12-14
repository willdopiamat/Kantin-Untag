import React from 'react';
import { useApp } from '../context/AppContext';
import { Search, Clock, MapPin, Star, ArrowRight, Sparkles, LogOut } from 'lucide-react';

export default function K02Home() {
  const { auth, kiosks, navigate, logout } = useApp();

  return (
    <div className="flex flex-col flex-1 pb-6 overflow-y-auto bg-white">
      {/* Top Header */}
      <div className="px-5 lg:px-10 pt-3 pb-2.5 flex items-center justify-between border-b border-stone-100/80">
        <div className="flex items-center gap-2 lg:hidden">
          <div className="w-8 h-8 rounded-lg bg-[#C73532] text-white flex items-center justify-center font-bold text-sm shadow-sm">
            KU
          </div>
          <span className="font-bold text-[20px] text-[#C73532] tracking-tight">
            KantinUntag
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 bg-[#FAF9F7] px-2.5 py-1 rounded-full border border-stone-200">
            <MapPin size={12} className="text-[#C73532]" />
            <span className="text-[10px] lg:text-xs font-semibold text-stone-700">Kantin Pusat</span>
          </div>
          <button
            type="button"
            onClick={logout}
            title="Keluar ke Halaman Login"
            aria-label="Keluar ke halaman login"
            className="w-7 h-7 lg:w-9 lg:h-9 rounded-full bg-[#FAF9F7] hover:bg-[#FCECE9] text-stone-600 hover:text-[#C73532] border border-stone-200 flex items-center justify-center transition-all cursor-pointer"
          >
            <LogOut size={13} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="px-6 lg:px-10 py-4 flex flex-col gap-5">
        {/* Desktop two-column layout for top section */}
        <div className="flex flex-col lg:flex-row lg:gap-8">
          <div className="flex flex-col gap-5 lg:flex-1">
            {/* Notice Banner */}
            <div className="bg-[#FCECE9] rounded-[14px] p-4 border border-[#F8D2CC]/60 flex flex-col gap-1 shadow-sm">
              <div className="flex items-center gap-1.5 text-[#C73532] font-semibold text-xs lg:text-sm tracking-tight">
                <Clock size={14} className="stroke-[2.5]" />
                <span>Kantin buka · 07.00–16.00</span>
              </div>
              <p className="text-xs lg:text-sm text-[#625B56] leading-relaxed">
                Pesan dulu sebelum jeda kuliah. Ambil langsung di kios tanpa antre panjang.
              </p>
            </div>

            {/* Greeting & Headline */}
            <div>
              <p className="text-sm lg:text-base text-[#625B56] mb-1 font-medium">
                Halo, {auth?.user?.name ? auth.user.name.split(' ')[0] : 'People'} 👋
              </p>
              <h1 className="text-[32px] lg:text-[42px] font-bold text-[#292524] leading-[1.18] tracking-tight">
                Mau makan apa<br />hari ini?
              </h1>
            </div>

            {/* Interactive Search Bar Trigger */}
            <button
              onClick={() => navigate('K03')}
              className="w-full h-[52px] lg:h-[56px] bg-white border border-stone-300 hover:border-[#C73532] rounded-[12px] px-4 flex items-center justify-between text-left shadow-sm group transition-all"
            >
              <div className="flex items-center gap-3 text-stone-400 group-hover:text-stone-600">
                <Search size={18} className="text-[#C73532]" />
                <span className="text-sm lg:text-base font-medium text-stone-500">Cari makanan atau minuman...</span>
              </div>
              <span className="text-xs lg:text-sm font-semibold text-[#C73532] bg-[#FCECE9] px-2.5 py-1 rounded-md">
                Cari
              </span>
            </button>
          </div>

          <div className="flex flex-col gap-5 lg:flex-1 mt-5 lg:mt-0">
            {/* Quick Categories Bar */}
            <div className="bg-[#FAF9F7] rounded-[14px] p-4 border border-stone-200/80 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-xs lg:text-sm font-bold text-[#292524] uppercase tracking-wider">Kategori Pilihan</span>
                <button onClick={() => navigate('K03')} className="text-xs lg:text-sm text-[#C73532] font-medium hover:underline">
                  Semua
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => navigate('K03', { filter: 'Makanan', search: 'Nasi' })}
                  className="bg-white hover:bg-[#FCECE9] border border-stone-200/80 hover:border-[#F8D2CC] rounded-xl p-3 lg:p-4 flex flex-col items-center gap-1.5 transition-all group"
                >
                  <span className="text-xl lg:text-2xl">🍚</span>
                  <span className="text-xs lg:text-sm font-semibold text-stone-800 group-hover:text-[#C73532]">Nasi</span>
                </button>
                <button
                  onClick={() => navigate('K03', { filter: 'Makanan', search: 'Mie' })}
                  className="bg-white hover:bg-[#FCECE9] border border-stone-200/80 hover:border-[#F8D2CC] rounded-xl p-3 lg:p-4 flex flex-col items-center gap-1.5 transition-all group"
                >
                  <span className="text-xl lg:text-2xl">🍜</span>
                  <span className="text-xs lg:text-sm font-semibold text-stone-800 group-hover:text-[#C73532]">Mie & Bakso</span>
                </button>
                <button
                  onClick={() => navigate('K03', { filter: 'Minuman', search: '' })}
                  className="bg-white hover:bg-[#FCECE9] border border-stone-200/80 hover:border-[#F8D2CC] rounded-xl p-3 lg:p-4 flex flex-col items-center gap-1.5 transition-all group"
                >
                  <span className="text-xl lg:text-2xl">🧋</span>
                  <span className="text-xs lg:text-sm font-semibold text-stone-800 group-hover:text-[#C73532]">Minuman</span>
                </button>
              </div>
            </div>

            {/* Promo Hero Card */}
            <div className="bg-gradient-to-br from-[#FCECE9] to-[#FADCD7] rounded-[16px] p-4 lg:p-6 border border-[#F8D2CC] flex flex-col gap-2 relative overflow-hidden">
              <div className="flex items-center gap-1.5 text-[#C73532] text-xs lg:text-sm font-bold">
                <Sparkles size={14} />
                <span>Jeda singkat, makan tetap nikmat.</span>
              </div>
              <p className="text-xs lg:text-sm text-[#625B56] leading-relaxed max-w-[85%]">
                Pesan dari ruang kelas, ambil di kios favorit tepat saat bel jeda berbunyi.
              </p>
              <button
                onClick={() => navigate('K03')}
                className="w-full mt-2 h-[44px] lg:h-[48px] bg-[#C73532] hover:bg-[#B32D2A] text-white rounded-[12px] font-semibold text-xs lg:text-sm transition-all flex items-center justify-center gap-2 shadow-sm"
              >
                <span>Jelajahi Semua Kios</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Kios Pilihan Header */}
        <div className="flex items-center justify-between pt-1">
          <h2 className="text-[18px] lg:text-[24px] font-bold text-[#292524] tracking-tight">
            Kios Pilihan
          </h2>
          <button
            onClick={() => navigate('K03', { filter: 'Semua', search: '' })}
            className="text-xs lg:text-sm font-semibold text-[#C73532] hover:underline flex items-center gap-1"
          >
            <span>Lihat semua ({kiosks.length})</span>
            <ArrowRight size={12} />
          </button>
        </div>

        {/* Kiosks List - Grid on desktop */}
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-3 lg:gap-4">
          {kiosks.map((kiosk) => (
            <div
              key={kiosk.id}
              onClick={() => navigate('K04', { kioskId: kiosk.id })}
              className="bg-white border border-stone-200/80 hover:border-[#C73532] rounded-[16px] p-3.5 lg:p-5 flex gap-3.5 lg:gap-4 items-center cursor-pointer transition-all hover:shadow-md group"
            >
              {/* Kiosk Avatar / Badge */}
              <div className="w-[64px] h-[64px] lg:w-[80px] lg:h-[80px] rounded-[14px] bg-[#FAF9F7] border border-stone-200 flex flex-col items-center justify-center shrink-0 relative overflow-hidden group-hover:scale-105 transition-all">
                <img
                  src={kiosk.image}
                  alt={kiosk.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-stone-900/30 flex items-center justify-center text-white font-bold text-xs lg:text-sm">
                  {kiosk.logoText}
                </div>
              </div>

              {/* Kiosk Details */}
              <div className="flex flex-col flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-[15px] lg:text-[17px] text-[#292524] group-hover:text-[#C73532] truncate transition-colors">
                    {kiosk.name}
                  </h3>
                  <span className="text-[11px] lg:text-xs font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 shrink-0">
                    {kiosk.status}
                  </span>
                </div>
                <p className="text-xs lg:text-sm text-[#625B56] truncate mt-0.5">
                  {kiosk.tagline}
                </p>
                <div className="flex items-center gap-2 mt-1.5 text-[11px] lg:text-xs text-[#625B56]">
                  <span className="flex items-center gap-1 text-amber-800 font-bold">
                    <Star size={12} className="fill-amber-500 text-amber-500" aria-hidden="true" />
                    {kiosk.rating}
                  </span>
                  <span>•</span>
                  <span>{kiosk.prepTime}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
