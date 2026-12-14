import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Plus, Minus, Check, Sparkles } from 'lucide-react';

export default function K05MenuModal() {
  const { selectedMenu, currentKiosk, addToCart, goBack, navigate } = useApp();

  // If no menu selected, fallback to first menu of current kiosk
  const menu = selectedMenu || currentKiosk.menus[0];
  const isDrink = menu.category === 'Minuman';

  const defaultOption = isDrink ? 'Normal' : 'Sedang';
  const [optionLevel, setOptionLevel] = useState(defaultOption);
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState('');
  const [selectedAddons, setSelectedAddons] = useState([]);

  const options = isDrink 
    ? ['Normal', 'Sedikit gula', 'Tanpa gula'] 
    : ['Tidak pedas', 'Sedang', 'Pedas'];

  const toggleAddon = (addon) => {
    if (selectedAddons.some(a => a.name === addon.name)) {
      setSelectedAddons(selectedAddons.filter(a => a.name !== addon.name));
    } else {
      setSelectedAddons([...selectedAddons, addon]);
    }
  };

  const addonsTotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const itemUnitPrice = menu.price + addonsTotal;
  const totalPrice = itemUnitPrice * quantity;

  const handleAddToCart = () => {
    addToCart({
      menuId: menu.id,
      name: menu.name,
      price: menu.price,
      quantity: quantity,
      spiceLevel: optionLevel,
      note: note.trim(),
      addons: selectedAddons,
      kioskId: currentKiosk.id,
      kioskName: currentKiosk.name,
      kioskCode: currentKiosk.code,
      image: menu.image
    });
    navigate('K04');
  };

  return (
    <div className="animate-modal-up flex flex-col flex-1 pb-8 overflow-y-auto bg-white">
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
          Detail menu
        </h1>
      </div>

      {/* Desktop: side-by-side layout */}
      <div className="px-6 lg:px-10 py-4 flex flex-col lg:flex-row lg:gap-10">
        {/* Left side: Image + Info */}
        <div className="flex flex-col gap-5 lg:w-2/5 lg:sticky lg:top-4 lg:self-start">
          {/* Menu Image & Badges */}
          <div className="flex justify-center">
            <div className="w-[160px] h-[160px] lg:w-[280px] lg:h-[280px] rounded-[24px] overflow-hidden border-2 border-[#FCECE9] shadow-md relative group">
              <img
                src={menu.image}
                alt={menu.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = menu.category === 'Minuman'
                    ? 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80'
                    : 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80';
                }}
              />
              {menu.isFavorite && (
                <span className="absolute top-2 left-2 bg-[#C73532] text-white text-[10px] lg:text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                  <Sparkles size={11} />
                  Favorit
                </span>
              )}
            </div>
          </div>

          {/* Title, Price, Description */}
          <div className="flex flex-col gap-1.5 text-center lg:text-left">
            <h2 className="text-[24px] lg:text-[28px] font-bold text-[#292524] tracking-tight">
              {menu.name}
            </h2>
            <div className="text-[20px] lg:text-[24px] font-bold text-[#C73532]">
              Rp{menu.price.toLocaleString('id-ID')}
            </div>
            <p className="text-xs lg:text-sm text-[#625B56] leading-relaxed max-w-[340px] mx-auto lg:mx-0 mt-1">
              {menu.desc}
            </p>
          </div>
        </div>

        {/* Right side: Options */}
        <div className="flex flex-col gap-5 lg:flex-1 mt-5 lg:mt-0">
          {/* Level Selector: Pedas untuk Makanan, Kemanisan untuk Minuman */}
          <div className="flex flex-col gap-2 pt-2 border-t border-stone-100 lg:border-t-0">
            <div className="flex items-center justify-between">
              <span className="text-xs lg:text-sm font-bold text-[#292524]">
                {isDrink ? 'Tingkat kemanisan' : 'Tingkat pedas'}
              </span>
              <span className="text-[11px] text-stone-600">
                {isDrink ? 'Takaran gula' : 'Pilihan cabai'}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {options.map((level) => {
                const isSelected = optionLevel === level;
                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setOptionLevel(level)}
                    className={`h-[42px] lg:h-[46px] rounded-[12px] text-xs lg:text-sm font-semibold flex items-center justify-center transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#C73532] text-white shadow-sm'
                        : 'bg-[#FAF9F7] text-[#292524] border border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    {level}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Addons Selection */}
          {menu.addons && menu.addons.length > 0 && (
            <div className="bg-[#FAF9F7] rounded-[16px] p-4 lg:p-5 border border-stone-200 flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs lg:text-sm font-bold text-[#292524]">
                  Tambahan Menu
                </span>
                <span className="text-[11px] lg:text-xs text-[#625B56]">
                  Opsional
                </span>
              </div>
              <div className="flex flex-col gap-2">
                {menu.addons.map((addon) => {
                  const isChecked = selectedAddons.some(a => a.name === addon.name);
                  return (
                    <button
                      key={addon.name}
                      type="button"
                      onClick={() => toggleAddon(addon)}
                      className={`w-full p-2.5 lg:p-3 rounded-xl border flex items-center justify-between text-left transition-all ${
                        isChecked
                          ? 'bg-[#FCECE9] border-[#C73532] text-[#292524]'
                          : 'bg-white border-stone-200 text-[#625B56] hover:bg-stone-50'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className={`w-4 h-4 lg:w-5 lg:h-5 rounded-md border flex items-center justify-center ${
                          isChecked ? 'bg-[#C73532] border-[#C73532] text-white' : 'border-stone-300 bg-white'
                        }`}>
                          {isChecked && <Check size={12} strokeWidth={3} />}
                        </div>
                        <span className="text-xs lg:text-sm font-medium text-[#292524]">{addon.name}</span>
                      </div>
                      <span className="text-xs lg:text-sm font-semibold text-[#C73532]">
                        +Rp{addon.price.toLocaleString('id-ID')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Optional Notes */}
          <div className="flex flex-col gap-2">
            <label htmlFor="menu-note" className="text-xs lg:text-sm font-bold text-[#292524]">
              Catatan untuk kios (opsional)
            </label>
            <div className="rounded-[12px] border border-stone-300 focus-within:border-[#C73532] focus-within:ring-2 focus-within:ring-[#FCECE9] p-3 bg-white transition-all">
              <textarea
                id="menu-note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={isDrink ? "Misal: es batu sedikit (less ice), sedotan kertas, dll." : "Misal: sambal dipisah, jangan pakai daun bawang, dll."}
                rows={2}
                className="w-full text-xs lg:text-sm font-medium text-[#292524] placeholder-stone-400 outline-none resize-none bg-transparent"
              />
            </div>
          </div>

          {/* Quantity Counter */}
          <div className="flex items-center justify-between py-2 border-y border-stone-100">
            <span className="text-sm lg:text-base font-bold text-[#292524]">
              Jumlah pesanan
            </span>
            <div className="flex items-center gap-3 bg-[#FAF9F7] px-3 py-1.5 rounded-xl border border-stone-200">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
                aria-label="Kurangi jumlah pesanan"
                className={`w-7 h-7 lg:w-8 lg:h-8 rounded-lg flex items-center justify-center transition-all ${
                  quantity <= 1 ? 'text-stone-300' : 'text-stone-700 hover:bg-stone-200 cursor-pointer'
                }`}
              >
                <Minus size={15} aria-hidden="true" />
              </button>
              <span className="w-6 text-center font-bold text-sm lg:text-base text-[#292524]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity(quantity + 1)}
                aria-label="Tambah jumlah pesanan"
                className="w-7 h-7 lg:w-8 lg:h-8 rounded-lg text-stone-700 hover:bg-stone-200 flex items-center justify-center transition-all cursor-pointer"
              >
                <Plus size={15} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Add to Cart Submit Button */}
          <button
            onClick={handleAddToCart}
            className="w-full h-[50px] lg:h-[54px] bg-[#C73532] hover:bg-[#B32D2A] active:scale-[0.99] text-white font-semibold rounded-[12px] text-sm lg:text-base transition-all shadow-md flex items-center justify-between px-5 cursor-pointer mt-1"
          >
            <span>Tambah ke keranjang</span>
            <span className="bg-white/20 px-2.5 py-1 rounded-md text-xs lg:text-sm font-bold">
              Rp{totalPrice.toLocaleString('id-ID')}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
