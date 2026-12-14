import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { KIOSKS_DATA, INITIAL_ORDERS } from '../data/mockData';

const AppContext = createContext();

export function AppProvider({ children }) {
  // Screen routing: 'K01', 'K02', 'K03', 'K04', 'K05', 'K06', 'K07', 'K08', 'K09', 'K10', 'K11'
  const [currentScreen, setCurrentScreen] = useState('K01');
  const [screenHistory, setScreenHistory] = useState(['K01']);
  
  // Selected items
  const [selectedKioskId, setSelectedKioskId] = useState('kios-1');
  const [selectedMenu, setSelectedMenu] = useState(null);
  const [reviewOrder, setReviewOrder] = useState(null);

  // Explore filtering
  const [exploreFilter, setExploreFilter] = useState('Semua');
  const [exploreSearch, setExploreSearch] = useState('');

  // Auth state (starts logged out so K01 Login screen is shown first)
  const [auth, setAuth] = useState({
    isLoggedIn: false,
    user: null
  });

  // ==============================
  // STATE GALAT (Error State)
  // ==============================
  const [globalError, setGlobalError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Fungsi untuk menangani galat secara terpusat
  const handleError = useCallback((error, context = 'Operasi') => {
    const errorMessage = error?.message || 'Terjadi kesalahan yang tidak diketahui';
    console.error(`[AppContext] Galat pada ${context}:`, error);

    setGlobalError({
      message: errorMessage,
      context,
      timestamp: new Date().toLocaleTimeString('id-ID'),
    });

    showToast(`Galat: ${errorMessage}`, 'error');
  }, []);

  // Fungsi untuk membersihkan galat
  const clearError = useCallback(() => {
    setGlobalError(null);
  }, []);

  // Cart state - Default initialized with Ayam Sambal Matah matching Figma K06 screen
  const [cart, setCart] = useState([
    {
      id: 'cart-init-1',
      menuId: 'm-101',
      name: 'Ayam sambal matah',
      price: 18000,
      quantity: 1,
      spiceLevel: 'Sedang',
      note: 'Sambal agak banyak',
      addons: [],
      kioskId: 'kios-1',
      kioskName: 'Kantin 1',
      kioskCode: 'Kios A-01',
      image: 'https://images.unsplash.com/photo-1625937286074-9ca519d5d9df?auto=format&fit=crop&w=600&q=80'
    }
  ]);

  // Orders
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [activeOrderId, setActiveOrderId] = useState('KU-8492');

  // Checkout temporary state
  const [checkoutDraft, setCheckoutDraft] = useState({
    pickupTime: 'Sekarang (10–15 menit)',
    takeawayType: 'Ambil di kantin',
    paymentMethod: 'QRIS',
    kioskId: 'kios-1'
  });

  // Toast notifications
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3200);
  };

  // ==============================
  // PENANGANAN GALAT GLOBAL (window-level)
  // ==============================
  useEffect(() => {
    // Menangkap error JavaScript yang tidak tertangani
    const handleUnhandledError = (event) => {
      console.error('[Global] Galat tidak tertangani:', event.error);
      showToast('Terjadi kesalahan sistem. Silakan muat ulang halaman.', 'error');
    };

    // Menangkap promise rejection yang tidak tertangani
    const handleUnhandledRejection = (event) => {
      console.error('[Global] Promise rejection tidak tertangani:', event.reason);
      showToast('Galat jaringan atau proses async gagal. Silakan coba lagi.', 'error');
    };

    window.addEventListener('error', handleUnhandledError);
    window.addEventListener('unhandledrejection', handleUnhandledRejection);

    return () => {
      window.removeEventListener('error', handleUnhandledError);
      window.removeEventListener('unhandledrejection', handleUnhandledRejection);
    };
  }, []);

  const navigate = (screen, data = {}) => {
    try {
      const validScreens = ['K01', 'K02', 'K03', 'K04', 'K05', 'K06', 'K07', 'K08', 'K09', 'K10', 'K11'];
      if (!validScreens.includes(screen)) {
        console.warn(`[Navigate] Layar tidak valid: "${screen}", mengarahkan ke K02`);
        showToast(`Halaman "${screen}" tidak ditemukan`, 'error');
        screen = 'K02';
      }

      if (data.kioskId) setSelectedKioskId(data.kioskId);
      if (data.menu) setSelectedMenu(data.menu);
      if (data.orderId) setActiveOrderId(data.orderId);
      if (data.reviewOrder) setReviewOrder(data.reviewOrder);
      if (data.filter) setExploreFilter(data.filter);
      if (data.search !== undefined) setExploreSearch(data.search);

      setScreenHistory(prev => [...prev, screen]);
      setCurrentScreen(screen);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      clearError(); // Bersihkan galat saat berpindah halaman
    } catch (error) {
      handleError(error, 'Navigasi');
      setCurrentScreen('K02'); // Fallback ke beranda
    }
  };

  const goBack = () => {
    try {
      if (screenHistory.length > 1) {
        const newHistory = [...screenHistory];
        newHistory.pop();
        const prevScreen = newHistory[newHistory.length - 1];
        setScreenHistory(newHistory);
        setCurrentScreen(prevScreen);
      } else {
        setCurrentScreen('K02');
      }
    } catch (error) {
      handleError(error, 'Kembali');
      setCurrentScreen('K02');
    }
  };

  // Cart actions (dengan penanganan galat)
  const addToCart = (item) => {
    try {
      // Validasi item
      if (!item || !item.menuId || !item.name || typeof item.price !== 'number') {
        showToast('Gagal menambahkan item: data menu tidak valid', 'error');
        return false;
      }

      if (item.price < 0) {
        showToast('Gagal menambahkan item: harga tidak valid', 'error');
        return false;
      }

      if (!item.quantity || item.quantity < 1) {
        item.quantity = 1;
      }

      // Check if adding from different kiosk
      if (cart.length > 0 && cart[0].kioskId !== item.kioskId) {
        const confirmSwitch = window.confirm(
          `Keranjang Anda berisi menu dari ${cart[0].kioskName}. Ganti keranjang dengan menu dari ${item.kioskName}?`
        );
        if (!confirmSwitch) return false;
        setCart([{ ...item, id: `cart-${Date.now()}` }]);
        showToast(`Keranjang diperbarui dengan menu ${item.name}`);
        return true;
      }

      // Check if item already exists with exact same options
      const existingIndex = cart.findIndex(c => 
        c.menuId === item.menuId && 
        c.spiceLevel === item.spiceLevel &&
        JSON.stringify(c.addons) === JSON.stringify(item.addons)
      );

      if (existingIndex > -1) {
        const newCart = [...cart];
        newCart[existingIndex].quantity += item.quantity;

        // Batas maksimum kuantitas
        if (newCart[existingIndex].quantity > 99) {
          showToast('Jumlah maksimal per item adalah 99', 'error');
          newCart[existingIndex].quantity = 99;
        }

        setCart(newCart);
      } else {
        setCart([...cart, { ...item, id: `cart-${Date.now()}` }]);
      }
      showToast(`✓ ${item.name} berhasil ditambahkan ke keranjang`);
      return true;
    } catch (error) {
      handleError(error, 'Tambah ke Keranjang');
      return false;
    }
  };

  const updateCartQuantity = (id, delta) => {
    try {
      if (!id) {
        showToast('Gagal mengubah jumlah: ID item tidak valid', 'error');
        return;
      }

      setCart(prev => {
        return prev.map(item => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            if (newQty > 99) {
              showToast('Jumlah maksimal per item adalah 99', 'error');
              return { ...item, quantity: 99 };
            }
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        }).filter(Boolean);
      });
    } catch (error) {
      handleError(error, 'Ubah Jumlah Item');
    }
  };

  const removeFromCart = (id) => {
    try {
      if (!id) {
        showToast('Gagal menghapus item: ID tidak valid', 'error');
        return;
      }
      setCart(prev => prev.filter(item => item.id !== id));
      showToast('Item dihapus dari keranjang', 'info');
    } catch (error) {
      handleError(error, 'Hapus dari Keranjang');
    }
  };

  const clearCart = () => {
    try {
      if (cart.length === 0) {
        showToast('Keranjang sudah kosong', 'info');
        return;
      }
      setCart([]);
      showToast('Keranjang dikosongkan', 'info');
    } catch (error) {
      handleError(error, 'Kosongkan Keranjang');
    }
  };

  // Cart calculations (dengan penanganan galat)
  const cartSubtotal = (() => {
    try {
      return cart.reduce((sum, item) => {
        const addonsTotal = (item.addons || []).reduce((aSum, a) => {
          if (typeof a === 'object' && a.price) return aSum + a.price;
          return aSum + 3000;
        }, 0);
        return sum + ((item.price + addonsTotal) * item.quantity);
      }, 0);
    } catch (error) {
      console.error('[Cart] Galat pada kalkulasi subtotal:', error);
      return 0;
    }
  })();

  const cartServiceFee = cart.length > 0 ? 1000 : 0;
  const cartDiscount = cart.length > 0 ? 1000 : 0; // Promo mahasiswa
  const cartTotal = Math.max(0, cartSubtotal + cartServiceFee - cartDiscount);

  // Create order from checkout (dengan penanganan galat)
  const confirmOrder = (paymentData) => {
    try {
      if (cart.length === 0) {
        showToast('Gagal membuat pesanan: keranjang kosong', 'error');
        return;
      }

      const activeKiosk = KIOSKS_DATA.find(k => k.id === (cart[0]?.kioskId || selectedKioskId)) || KIOSKS_DATA[0];

      if (!activeKiosk) {
        showToast('Gagal membuat pesanan: kios tidak ditemukan', 'error');
        return;
      }

      const newOrderId = `KU-${Math.floor(1000 + Math.random() * 9000)}`;

      const newOrder = {
        id: newOrderId,
        kioskId: activeKiosk.id,
        kioskName: activeKiosk.name,
        kioskCode: activeKiosk.code,
        pickupLocation: `Kantin Pusat · ${activeKiosk.code}`,
        orderTime: 'Baru saja',
        pickupTime: checkoutDraft.pickupTime,
        takeawayType: checkoutDraft.takeawayType,
        paymentMethod: checkoutDraft.paymentMethod,
        paymentStatus: checkoutDraft.paymentMethod === 'QRIS' ? 'Lunas (QRIS)' : 'Bayar di Kios',
        status: 'confirmed',
        items: [...cart],
        subtotal: cartSubtotal,
        serviceFee: cartServiceFee,
        discount: cartDiscount,
        total: cartTotal
      };

      setOrders([newOrder, ...orders]);
      setActiveOrderId(newOrderId);
      setCart([]); // Clear cart
      navigate('K09', { orderId: newOrderId });
      showToast(`Pesanan #${newOrderId} berhasil dibuat!`);
    } catch (error) {
      handleError(error, 'Konfirmasi Pesanan');
      showToast('Gagal membuat pesanan. Silakan coba lagi.', 'error');
    }
  };

  // Simulation controls to advance order status
  const advanceOrderStatus = (orderId) => {
    try {
      if (!orderId) {
        showToast('Gagal memperbarui status: ID pesanan tidak valid', 'error');
        return;
      }

      const statusFlow = ['confirmed', 'cooking', 'ready', 'completed'];
      setOrders(prev => prev.map(order => {
        if (order.id === orderId) {
          const currentIndex = statusFlow.indexOf(order.status);
          if (currentIndex === -1) {
            console.warn(`[Order] Status tidak dikenali: "${order.status}" untuk pesanan ${orderId}`);
            return { ...order, status: 'confirmed' };
          }
          const nextStatus = statusFlow[Math.min(statusFlow.length - 1, currentIndex + 1)];
          return { ...order, status: nextStatus };
        }
        return order;
      }));
    } catch (error) {
      handleError(error, 'Perbarui Status Pesanan');
    }
  };

  // Cancel order functionality
  const cancelOrder = (orderId) => {
    try {
      setOrders(prev => prev.filter(order => order.id !== orderId));
      showToast(`Pesanan #${orderId} telah dibatalkan`, 'info');
      navigate('K02');
    } catch (error) {
      handleError(error, 'Batalkan Pesanan');
    }
  };

  // Reorder functionality (dengan penanganan galat)
  const reorder = (pastOrder) => {
    try {
      if (!pastOrder || !pastOrder.items || pastOrder.items.length === 0) {
        showToast('Gagal memuat ulang pesanan: data pesanan tidak valid', 'error');
        return;
      }

      const newCartItems = pastOrder.items.map(item => ({
        ...item,
        id: `cart-${Date.now()}-${Math.random()}`
      }));
      setCart(newCartItems);
      navigate('K06');
      showToast(`Menu dari ${pastOrder.kioskName || 'Kios'} dimuat ke keranjang`);
    } catch (error) {
      handleError(error, 'Pesan Ulang');
    }
  };

  // Logout functionality (dengan penanganan galat)
  const logout = () => {
    try {
      setAuth({ isLoggedIn: false, user: null });
      setScreenHistory(['K01']);
      setCurrentScreen('K01');
      clearError();
      showToast('Anda telah keluar dari akun');
    } catch (error) {
      handleError(error, 'Keluar Akun');
      // Force logout
      setCurrentScreen('K01');
    }
  };

  const currentOrder = orders.find(o => o.id === activeOrderId) || orders[0];
  const currentKiosk = KIOSKS_DATA.find(k => k.id === selectedKioskId) || KIOSKS_DATA[0];

  return (
    <AppContext.Provider
      value={{
        currentScreen,
        screenHistory,
        navigate,
        goBack,
        auth,
        setAuth,
        logout,
        kiosks: KIOSKS_DATA,
        selectedKioskId,
        setSelectedKioskId,
        currentKiosk,
        selectedMenu,
        setSelectedMenu,
        cart,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        cartSubtotal,
        cartServiceFee,
        cartDiscount,
        cartTotal,
        checkoutDraft,
        setCheckoutDraft,
        confirmOrder,
        orders,
        activeOrderId,
        currentOrder,
        advanceOrderStatus,
        cancelOrder,
        reorder,
        reviewOrder,
        setReviewOrder,
        exploreFilter,
        setExploreFilter,
        exploreSearch,
        setExploreSearch,
        toast,
        showToast,
        // Galat (Error state)
        globalError,
        handleError,
        clearError,
        isLoading,
        setIsLoading
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp harus digunakan di dalam AppProvider');
  }
  return context;
}
