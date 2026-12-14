import React, { useRef, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import BottomNav from './components/BottomNav';
import Toast from './components/Toast';
import ErrorBoundary from './components/ErrorBoundary';

// Views
import K01Login from './views/K01Login';
import K02Home from './views/K02Home';
import K03Explore from './views/K03Explore';
import K04KioskDetail from './views/K04KioskDetail';
import K05MenuModal from './views/K05MenuModal';
import K06Cart from './views/K06Cart';
import K07Checkout from './views/K07Checkout';
import K08Payment from './views/K08Payment';
import K09OrderStatus from './views/K09OrderStatus';
import K10History from './views/K10History';
import K11ReviewModal from './views/K11ReviewModal';

function ScreenRenderer() {
  const { currentScreen, navigate, globalError, clearError } = useApp();

  const renderActiveScreen = () => {
    switch (currentScreen) {
      case 'K01':
        return <K01Login />;
      case 'K02':
        return <K02Home />;
      case 'K03':
        return <K03Explore />;
      case 'K04':
        return <K04KioskDetail />;
      case 'K05':
        return <K05MenuModal />;
      case 'K06':
        return <K06Cart />;
      case 'K07':
        return <K07Checkout />;
      case 'K08':
        return <K08Payment />;
      case 'K09':
        return <K09OrderStatus />;
      case 'K10':
        return <K10History />;
      case 'K11':
        return <K11ReviewModal />;
      default:
        return <K02Home />;
    }
  };

  return (
    <ErrorBoundary
      fallback={({ error, resetError }) => (
        <ScreenErrorFallback
          error={error}
          onRetry={resetError}
          onGoHome={() => { resetError(); navigate('K02'); }}
        />
      )}
    >
      <div key={currentScreen} className="animate-page-enter flex-1 flex flex-col w-full">
        {/* Banner galat global (non-fatal) */}
        {globalError && (
          <div role="alert" className="mx-4 mt-2 p-3 bg-red-50 border border-red-200 rounded-xl flex items-center justify-between gap-2 animate-in fade-in slide-in-from-top-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-red-600 text-xs" aria-hidden="true">⚠️</span>
              <p className="text-xs font-medium text-red-800 truncate">
                {globalError.context}: {globalError.message}
              </p>
            </div>
            <button
              type="button"
              onClick={clearError}
              aria-label="Tutup pesan galat"
              className="text-red-600 hover:text-red-800 text-xs font-bold shrink-0 px-1"
            >
              ✕
            </button>
          </div>
        )}
        {renderActiveScreen()}
      </div>
    </ErrorBoundary>
  );
}

/**
 * UI fallback untuk galat level layar (screen-level error).
 * Ditampilkan saat ErrorBoundary menangkap crash di salah satu view.
 */
function ScreenErrorFallback({ error, onRetry, onGoHome }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-white">
      <div className="w-14 h-14 rounded-full bg-red-100 text-[#C73532] flex items-center justify-center mb-4">
        <span className="text-2xl">⚠️</span>
      </div>
      <h2 className="text-lg font-bold text-[#292524] mb-1">
        Halaman Gagal Dimuat
      </h2>
      <p className="text-sm text-[#625B56] max-w-xs mb-5 leading-relaxed">
        Terjadi galat saat memuat halaman ini. Silakan coba lagi atau kembali ke beranda.
      </p>
      {import.meta.env.DEV && error && (
        <details className="w-full max-w-sm text-left bg-red-50 border border-red-200 rounded-xl p-2.5 text-[11px] text-red-700 mb-4">
          <summary className="font-semibold cursor-pointer">Detail Galat</summary>
          <pre className="whitespace-pre-wrap break-words mt-1 font-mono">
            {error.toString()}
          </pre>
        </details>
      )}
      <div className="flex gap-2 w-full max-w-xs">
        <button
          onClick={onRetry}
          className="flex-1 h-10 bg-[#FCECE9] text-[#C73532] font-semibold rounded-xl text-sm"
        >
          Coba Lagi
        </button>
        <button
          onClick={onGoHome}
          className="flex-1 h-10 bg-[#C73532] text-white font-semibold rounded-xl text-sm shadow-sm"
        >
          Ke Beranda
        </button>
      </div>
    </div>
  );
}

function MobileAppShell() {
  const { currentScreen } = useApp();
  const mainScrollRef = useRef(null);

  // Smooth scroll to top whenever screen changes
  useEffect(() => {
    if (mainScrollRef.current) {
      mainScrollRef.current.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  }, [currentScreen]);

  // Bottom navigation is shown on primary browsing screens
  const showBottomNav = currentScreen !== 'K01' && currentScreen !== 'K08' && currentScreen !== 'K11';

  return (
    <div className="fixed inset-0 h-[100dvh] w-full bg-[#F0EEEB] flex items-center justify-center font-sans antialiased select-none overflow-hidden">
      <Toast />

      {/* Responsive Container: Locked viewport on mobile, floating card on desktop */}
      <div className="w-full max-w-[430px] lg:max-w-[1440px] h-full lg:h-[94vh] lg:max-h-[960px] bg-white lg:rounded-2xl lg:shadow-2xl flex flex-col overflow-hidden relative transition-all duration-300">
        {/* Desktop Top Bar - Terkunci di bagian atas pada Desktop */}
        <header className="hidden lg:flex items-center justify-between px-10 py-4 border-b border-stone-200 bg-white shrink-0 z-30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#C73532] text-white flex items-center justify-center font-bold text-base shadow-sm">
              KU
            </div>
            <span className="font-bold text-2xl text-[#C73532] tracking-tight">
              KantinUntag
            </span>
          </div>
          {showBottomNav && <BottomNav isDesktop={true} />}
        </header>

        {/* Scrollable Screen Content - Satu-satunya area yang dapat di-scroll */}
        <main
          ref={mainScrollRef}
          className="flex-1 flex flex-col overflow-y-auto overflow-x-hidden relative bg-white scroll-smooth"
        >
          <ScreenRenderer />
        </main>

        {/* Bottom Navigation Bar - Terkunci di bagian bawah pada Handphone/Tablet */}
        {showBottomNav && (
          <nav aria-label="Navigasi utama" className="lg:hidden shrink-0 z-30 w-full bg-white/95 backdrop-blur-md border-t border-stone-200/80 shadow-lg">
            <BottomNav />
          </nav>
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <MobileAppShell />
      </AppProvider>
    </ErrorBoundary>
  );
}
