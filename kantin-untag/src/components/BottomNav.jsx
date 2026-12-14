import React from 'react';
import { Home, Compass, ShoppingBag, Receipt } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function BottomNav({ isDesktop = false }) {
  const { currentScreen, navigate, cart } = useApp();

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navItems = [
    { id: 'K02', label: 'Beranda', icon: Home },
    { id: 'K03', label: 'Jelajah', icon: Compass },
    { id: 'K06', label: 'Keranjang', icon: ShoppingBag, badge: totalCartItems },
    { id: 'K09', label: 'Pesanan', icon: Receipt },
  ];

  // Desktop horizontal nav
  if (isDesktop) {
    return (
      <nav aria-label="Navigasi utama" className="flex items-center gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            currentScreen === item.id ||
            (item.id === 'K09' && (currentScreen === 'K09' || currentScreen === 'K10')) ||
            (item.id === 'K03' && currentScreen === 'K04');

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl transition-all duration-200 cursor-pointer relative ${
                isActive
                  ? 'bg-[#FCECE9] text-[#C73532]'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              <div className="relative">
                <Icon
                  size={18}
                  className={`transition-all duration-200 ${
                    isActive ? 'stroke-[2.5]' : 'stroke-[1.8]'
                  }`}
                />
                {item.badge > 0 && (
                  <span className="animate-badge-pop absolute -top-1.5 -right-2.5 bg-[#C73532] text-white text-[10px] font-extrabold rounded-full min-w-[16px] h-[16px] flex items-center justify-center px-1 shadow-xs border border-white">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className={`text-sm tracking-tight leading-none transition-all duration-200 ${
                isActive ? 'font-bold text-[#C73532]' : 'font-medium'
              }`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    );
  }

  // Mobile bottom nav
  return (
    <div className="h-[68px] px-3 flex items-center justify-around select-none w-full">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = 
          currentScreen === item.id || 
          (item.id === 'K09' && (currentScreen === 'K09' || currentScreen === 'K10')) ||
          (item.id === 'K03' && currentScreen === 'K04');

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => navigate(item.id)}
            aria-current={isActive ? 'page' : undefined}
            className={`flex flex-col items-center justify-center w-16 h-12 rounded-2xl transition-all duration-200 active:scale-90 relative cursor-pointer ${
              isActive 
                ? 'text-[#C73532]' 
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            {/* Active background pill */}
            <div className={`p-1 rounded-xl transition-all duration-200 ${
              isActive ? 'bg-[#FCECE9]' : 'bg-transparent'
            }`}>
              <div className="relative">
                <Icon
                  size={20}
                  className={`transition-all duration-200 ${
                    isActive ? 'stroke-[2.5] scale-110' : 'stroke-[1.8]'
                  }`}
                />
                {item.badge > 0 && (
                  <span className="animate-badge-pop absolute -top-1.5 -right-2.5 bg-[#C73532] text-white text-[10px] font-extrabold rounded-full min-w-[16px] h-[16px] flex items-center justify-center px-1 shadow-xs border border-white">
                    {item.badge}
                  </span>
                )}
              </div>
            </div>

            <span className={`text-[10px] mt-0.5 tracking-tight leading-none transition-all duration-200 ${
              isActive ? 'font-bold text-[#C73532]' : 'font-medium'
            }`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
