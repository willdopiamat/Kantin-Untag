import React from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';

/**
 * ErrorBoundary — Komponen penanganan galat global.
 * Menangkap error render di seluruh tree anak dan menampilkan
 * UI fallback yang ramah pengguna.
 */
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo });

    // Log ke konsol (bisa diganti ke layanan pelaporan error)
    console.error('[ErrorBoundary] Galat tertangkap:', error);
    console.error('[ErrorBoundary] Info komponen:', errorInfo?.componentStack);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      // Jika ada fallback kustom dari parent
      if (this.props.fallback) {
        return this.props.fallback({
          error: this.state.error,
          resetError: this.handleReset,
        });
      }

      return (
        <div className="min-h-screen bg-[#F0EEEB] flex items-center justify-center p-6 font-sans antialiased">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 flex flex-col items-center gap-5 text-center">
            {/* Ikon Peringatan */}
            <div className="w-16 h-16 rounded-full bg-red-100 text-[#C73532] flex items-center justify-center">
              <AlertTriangle size={32} />
            </div>

            {/* Judul */}
            <h1 className="text-2xl font-extrabold text-[#292524] tracking-tight">
              Terjadi Kesalahan
            </h1>

            {/* Pesan Deskriptif */}
            <p className="text-sm text-[#625B56] leading-relaxed max-w-sm">
              Maaf, terjadi galat yang tidak terduga pada aplikasi KantinUntag.
              Silakan coba muat ulang halaman atau kembali ke beranda.
            </p>

            {/* Detail Error (hanya tampil di development) */}
            {import.meta.env.DEV && this.state.error && (
              <details className="w-full text-left bg-red-50 border border-red-200 rounded-xl p-3 text-xs text-red-800">
                <summary className="font-semibold cursor-pointer mb-1">
                  Detail Galat (Mode Pengembangan)
                </summary>
                <pre className="whitespace-pre-wrap break-words mt-2 font-mono text-[11px] leading-relaxed">
                  {this.state.error.toString()}
                  {this.state.errorInfo?.componentStack}
                </pre>
              </details>
            )}

            {/* Tombol Aksi */}
            <div className="flex flex-col sm:flex-row gap-2.5 w-full mt-1">
              <button
                onClick={this.handleReset}
                className="flex-1 h-12 bg-[#FCECE9] hover:bg-[#FADCD7] text-[#C73532] font-semibold rounded-xl text-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <RefreshCw size={16} />
                <span>Coba Lagi</span>
              </button>
              <button
                onClick={this.handleReload}
                className="flex-1 h-12 bg-[#C73532] hover:bg-[#B32D2A] text-white font-semibold rounded-xl text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <Home size={16} />
                <span>Muat Ulang</span>
              </button>
            </div>

            {/* Footer */}
            <p className="text-[11px] text-stone-400 mt-2">
              Kantin Untag Surabaya • Universitas 17 Agustus 1945
            </p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
