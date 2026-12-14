import React, { useState, useMemo, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Search, ArrowLeft, Star, Clock, Filter, X } from 'lucide-react';

export default function K03Explore() {
  const { kiosks, navigate, goBack, exploreFilter, setExploreFilter, exploreSearch, setExploreSearch } = useApp();
  const [searchQuery, setSearchQuery] = useState(exploreSearch || '');
  const [selectedCategory, setSelectedCategory] = useState(exploreFilter || 'Semua');

  const categories = ['Semua', 'Makanan', 'Minuman'];

  // Sinkronisasi jika filter/search diubah dari navigasi luar (misal: Beranda)
  useEffect(() => {
    if (exploreFilter) {
      setSelectedCategory(exploreFilter);
    }
  }, [exploreFilter]);

  useEffect(() => {
    if (exploreSearch !== undefined) {
      setSearchQuery(exploreSearch);
    }
  }, [exploreSearch]);

  const filteredKiosks = useMemo(() => {
    return kiosks.filter(kiosk => {
      // Pemisahan tegas: Makanan vs Minuman
      const matchCategory = 
        selectedCategory === 'Semua' || 
        kiosk.category.toLowerCase() === selectedCategory.toLowerCase();
      
      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchCategory;

      const matchSearch = 
        kiosk.name.toLowerCase().includes(q) ||
        kiosk.owner.toLowerCase().includes(q) ||
        kiosk.cuisine.toLowerCase().includes(q) ||
        kiosk.menus.some(m => {
          const matchMenuCat = 
            selectedCategory === 'Semua' || 
            m.category.toLowerCase() === selectedCategory.toLowerCase();
          return matchMenuCat && (m.name.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q));
        });

      return matchCategory && matchSearch;
    });
  }, [kiosks, searchQuery, selectedCategory]);

  return (
    <div className="flex flex-col flex-1 pb-6 overflow-y-auto bg-white">
      {/* Top Header */}
      <div className="px-6 lg:px-10 pt-4 pb-2 flex items-center gap-3">
        <button
          type="button"
          onClick={goBack}
          aria-label="Kembali"
          className="w-9 h-9 rounded-full bg-[#FAF9F7] hover:bg-stone-200 border border-stone-200 flex items-center justify-center text-stone-700 transition-all cursor-pointer"
        >
          <ArrowLeft size={18} aria-hidden="true" />
        </button>
        <h1 className="font-bold text-[24px] lg:text-[30px] text-[#292524] tracking-tight">
          Jelajah kios
        </h1>
      </div>

      <div className="px-6 lg:px-10 py-2 flex flex-col gap-4">
        <p className="text-sm lg:text-base text-[#625B56]">
          Cari teman makan siangmu di Kantin Untag.
        </p>

        {/* Desktop layout: search + filter side by side */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          {/* Live Search Input */}
          <div className="relative lg:flex-1">
            <div className="h-[48px] lg:h-[52px] px-4 rounded-[12px] border border-stone-300 focus-within:border-[#C73532] focus-within:ring-2 focus-within:ring-[#FCECE9] flex items-center bg-white transition-all shadow-sm">
              <Search size={18} className="text-[#C73532] mr-3 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari kios atau makanan..."
                aria-label="Cari kios atau makanan"
                className="w-full text-sm lg:text-base font-medium text-[#292524] placeholder-stone-400 outline-none bg-transparent"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Hapus pencarian"
                  className="text-stone-500 hover:text-stone-700 p-1 cursor-pointer"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="flex gap-2 overflow-x-auto pb-1 pt-1 no-scrollbar lg:shrink-0">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setExploreFilter(cat);
                  }}
                  className={`px-5 py-2.5 rounded-full text-xs lg:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#C73532] text-white shadow-sm'
                      : 'bg-[#FAF9F7] hover:bg-stone-100 text-stone-600 border border-stone-200'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Kiosks Counter */}
        <div className="flex items-center justify-between pt-1">
          <p className="text-xs lg:text-sm font-semibold text-[#625B56]">
            {filteredKiosks.length} kios di Kantin Pusat
          </p>
          {searchQuery && (
            <span className="text-[11px] lg:text-xs text-stone-600">
              Hasil untuk "{searchQuery}"
            </span>
          )}
        </div>

        {/* Kiosk Items - Grid on desktop */}
        {filteredKiosks.length === 0 ? (
          <div className="py-12 flex flex-col items-center justify-center text-center px-4 bg-[#FAF9F7] rounded-2xl border border-dashed border-stone-200">
            <div className="text-4xl mb-3">🔍</div>
            <p className="text-sm lg:text-base font-bold text-stone-800">
              Tidak ada kios atau menu yang cocok
            </p>
            <p className="text-xs lg:text-sm text-stone-500 mt-1 max-w-[220px]">
              Coba gunakan kata kunci lain seperti "Ayam", "Bakso", atau "Teh".
            </p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('Semua'); }}
              className="mt-4 px-4 py-2 bg-[#FCECE9] text-[#C73532] text-xs lg:text-sm font-semibold rounded-xl"
            >
              Reset Pencarian
            </button>
          </div>
        ) : (
          <div className="flex flex-col lg:grid lg:grid-cols-2 gap-3 lg:gap-4">
            {filteredKiosks.map((kiosk) => (
              <div
                key={kiosk.id}
                onClick={() => navigate('K04', { kioskId: kiosk.id })}
                className="bg-white border border-stone-200 hover:border-[#C73532] rounded-[16px] p-3.5 lg:p-5 flex gap-3.5 lg:gap-4 items-center cursor-pointer transition-all hover:shadow-md group"
              >
                {/* Logo / Image Frame */}
                <div className="w-[64px] h-[64px] lg:w-[80px] lg:h-[80px] rounded-[14px] bg-[#FAF9F7] border border-stone-200 overflow-hidden shrink-0 relative group-hover:scale-105 transition-all">
                  <img
                    src={kiosk.image}
                    alt={kiosk.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-stone-900/30 flex items-center justify-center text-white font-bold text-xs lg:text-sm">
                    {kiosk.logoText}
                  </div>
                </div>

                {/* Details */}
                <div className="flex flex-col flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h2 className="font-bold text-[15px] lg:text-[17px] text-[#292524] group-hover:text-[#C73532] truncate transition-colors">
                      {kiosk.name}
                    </h2>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className={`text-[10px] lg:text-[11px] font-bold px-2 py-0.5 rounded-full border ${
                        kiosk.category === 'Makanan'
                          ? 'text-amber-800 bg-amber-50 border-amber-200'
                          : 'text-cyan-800 bg-cyan-50 border-cyan-200'
                      }`}>
                        {kiosk.category}
                      </span>
                      <span className="text-[11px] lg:text-xs font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                        {kiosk.status}
                      </span>
                    </div>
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
                    <span className="flex items-center gap-1">
                      <Clock size={11} />
                      {kiosk.prepTime}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
