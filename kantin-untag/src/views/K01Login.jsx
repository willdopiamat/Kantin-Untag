import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UtensilsCrossed, Eye, EyeOff, ShieldCheck } from 'lucide-react';

export default function K01Login() {
  const { navigate, setAuth, showToast } = useApp();
  const [email, setEmail] = useState('ipin@mahasiswa.untag-sby.ac.id');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e?.preventDefault();
    // Validasi email kosong
    if (!email || email.trim() === '') {
      setError('Email tidak boleh kosong');
      return;
    }
    // Validasi format email
    if (!email.includes('@')) {
      setError('Masukkan email kampus yang valid (@mahasiswa.untag-sby.ac.id)');
      return;
    }
    // Validasi domain email kampus
    if (!email.endsWith('@mahasiswa.untag-sby.ac.id')) {
      setError('Hanya email kampus (@mahasiswa.untag-sby.ac.id) yang diperbolehkan');
      return;
    }
    // Validasi kata sandi kosong
    if (!password || password.trim() === '') {
      setError('Kata sandi tidak boleh kosong');
      return;
    }
    // Validasi panjang kata sandi minimum
    if (password.length < 6) {
      setError('Kata sandi minimal 6 karakter');
      return;
    }

    try {
      setError('');
      setAuth({
        isLoggedIn: true,
        user: {
          name: 'ipin',
          nim: '1462500118',
          email: email,
          group: 'Mahasiswa Untag'
        }
      });
      showToast('Berhasil masuk! Selamat datang di Kantin Untag');
      navigate('K02');
    } catch (err) {
      setError('Gagal masuk. Silakan coba lagi.');
      console.error('[Login] Galat:', err);
    }
  };

  const handleQuickLogin = () => {
    setEmail('ipin@mahasiswa.untag-sby.ac.id');
    setPassword('demo12345');
    setAuth({
      isLoggedIn: true,
      user: {
        name: 'ipin',
        nim: '1462500118',
        email: 'ipin@mahasiswa.untag-sby.ac.id',
        group: 'Mahasiswa Untag'
      }
    });
    showToast('Masuk dengan Akun Kampus SSO');
    navigate('K02');
  };

  return (
    <div className="flex flex-col lg:flex-row flex-1 overflow-y-auto bg-white">
      {/* Desktop Left Side - Branding Panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#C73532] to-[#9B2825] flex-col items-center justify-center p-12 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-40 h-40 rounded-full bg-white/20"></div>
          <div className="absolute bottom-32 right-16 w-64 h-64 rounded-full bg-white/10"></div>
        </div>
        <div className="relative z-10 flex flex-col items-center text-center gap-6">
          <div className="w-24 h-24 bg-white/20 rounded-3xl flex items-center justify-center backdrop-blur-sm">
            <UtensilsCrossed size={48} className="text-white" />
          </div>
          <p className="text-5xl font-extrabold leading-tight tracking-tight">
            Kantin<br/>Untag
          </p>
          <p className="text-lg text-white/80 max-w-sm leading-relaxed">
            Pesan makanan dari kampus, ambil tanpa antre. Platform kantin digital Universitas 17 Agustus 1945 Surabaya.
          </p>
        </div>
      </div>

      {/* Form Side */}
      <div className="flex flex-col flex-1 p-6 lg:p-12 lg:justify-center lg:items-center bg-white">
        <div className="w-full lg:max-w-md">
          {/* Brand Icon Box - mobile only */}
          <div className="w-[64px] h-[64px] bg-[#FCECE9] rounded-[20px] flex items-center justify-center mb-6 shadow-sm lg:hidden">
            <div className="w-[38px] h-[38px] bg-[#C73532] rounded-[14px] flex items-center justify-center text-white shadow-xs">
              <UtensilsCrossed size={20} />
            </div>
          </div>

          {/* Heading */}
          <div className="mb-2">
            <h1 className="text-[30px] lg:text-[36px] font-extrabold text-[#292524] leading-[1.15] tracking-tight">
              Selamat Datang<br />di Kantin Untag
            </h1>
          </div>

          <p className="text-[14px] lg:text-[16px] text-[#625B56] leading-[22px] lg:leading-[26px] mb-8">
            Makan enak di sela kuliah.<br />
            Pesan dulu, ambil tanpa buru-buru.
          </p>

          {/* Form */}
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            {/* Email Field */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="login-email" className="text-xs lg:text-sm font-semibold text-[#625B56]">
                Email kampus
              </label>
              <div className="h-[50px] lg:h-[54px] px-4 rounded-[12px] border border-stone-300 focus-within:border-[#C73532] focus-within:ring-2 focus-within:ring-[#FCECE9] flex items-center bg-white transition-all">
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@mahasiswa.untag-sby.ac.id"
                  className="w-full text-sm lg:text-base font-medium text-[#292524] placeholder-stone-400 outline-none bg-transparent"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="login-password" className="text-xs lg:text-sm font-semibold text-[#625B56]">
                Kata sandi
              </label>
              <div className="h-[50px] lg:h-[54px] px-4 rounded-[12px] border border-stone-300 focus-within:border-[#C73532] focus-within:ring-2 focus-within:ring-[#FCECE9] flex items-center bg-white justify-between transition-all">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi"
                  className="w-full text-sm lg:text-base font-medium text-[#292524] placeholder-stone-400 outline-none bg-transparent"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                  aria-pressed={showPassword}
                  className="text-stone-500 hover:text-stone-700 ml-2 p-1 cursor-pointer"
                >
                  {showPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-xs font-medium text-[#B42318] bg-red-50 p-2.5 rounded-lg border border-red-200">
                {error}
              </p>
            )}

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => showToast('Tautan atur ulang kata sandi telah dikirim ke email kampus')}
                className="text-xs lg:text-sm font-medium text-[#C73532] hover:underline"
              >
                Lupa kata sandi?
              </button>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-2.5 mt-2">
              <button
                type="submit"
                className="w-full h-[48px] lg:h-[52px] bg-[#C73532] hover:bg-[#B32D2A] active:scale-[0.99] text-white font-semibold rounded-[12px] text-sm lg:text-base transition-all shadow-sm flex items-center justify-center cursor-pointer"
              >
                Masuk
              </button>

              <button
                type="button"
                onClick={handleQuickLogin}
                className="w-full h-[48px] lg:h-[52px] bg-[#FCECE9] hover:bg-[#FADCD7] text-[#C73532] font-semibold rounded-[12px] text-sm lg:text-base transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShieldCheck size={18} />
                <span>Masuk Cepat SSO Kampus</span>
              </button>
            </div>
          </form>

          {/* Footer Links */}
          <div className="mt-8 pt-4 border-t border-stone-100 flex flex-col items-center gap-2 text-center">
            <button
              onClick={() => showToast('Pendaftaran akun otomatis terhubung dengan SSO Untag Surabaya')}
              className="text-xs lg:text-sm text-[#625B56] hover:text-[#292524]"
            >
              Belum punya akun? <span className="font-semibold text-[#C73532]">Daftar Akun Kampus</span>
            </button>

            <p className="text-[11px] lg:text-xs text-stone-600">
              Kantin Untag Surabaya • Universitas 17 Agustus 1945
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
