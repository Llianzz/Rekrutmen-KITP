import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, LogIn, ArrowLeft } from "lucide-react";
import { api } from "../../services/api";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false); // State pelengkap loading interaktif

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setIsLoading(true);

    try {
      const res = await api.post("/login", { email, password });
      localStorage.setItem("token", res.data.token);
      navigate("/beranda");
    } catch (err: any) {
      const msg = err?.response?.data?.message || "Email atau password salah.";
      setErrorMsg(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0D278D] relative flex items-center justify-center font-['Poppins'] overflow-hidden px-4">
      
      {/* ================= BACKGROUND ACCENTS (LUXURY BLUR EFFECTS) ================= */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#08185A] via-[#0D278D] to-[#0A1E6E] z-0" />
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-blue-500/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-25%] right-[-10%] w-[600px] h-[600px] bg-[#FEB700]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.04] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none" />

      {/* ================= BUTTON KEMBALI KE BERANDA ================= */}
      <button
  /* 🚀 FIX: Tambahkan parameter ?status=logout agar mendarat di Beranda versi sebelum login */
        onClick={() => navigate("/beranda?status=logout")}
        className="absolute top-6 left-6 md:top-10 md:left-10 z-20 flex items-center gap-2 text-white/80 hover:text-[#FEB700] font-semibold text-sm transition-colors duration-300 group cursor-pointer"
      >
        <ArrowLeft size={18} className="transform group-hover:-translate-x-1 transition-transform" />
        <span>Kembali ke Beranda</span>
      </button>

      {/* ================= MAIN CARD CONTAINER WITH ENTRANCE ANIMATION ================= */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, type: "spring", bounce: 0.2 }}
        className="w-full max-w-md bg-white/95 backdrop-blur-xl p-8 md:p-10 rounded-[2.5rem] shadow-[0_25px_70px_-15px_rgba(8,24,90,0.5)] border border-white/20 relative z-10"
      >
        
        {/* BRAND HEADER */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-black text-[#0D278D] tracking-tight">
            Selamat <span className="text-[#FEB700]">Datang</span>
          </h2>
          <p className="text-gray-400 text-xs font-medium tracking-wide uppercase mt-2">
            Portal Rekrutmen Tenaga Non-PNS
          </p>
        </div>

        {/* ERROR ANNOUNCEMENT BOX */}
        {errorMsg && (
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-xl"
          >
            <p className="text-red-600 text-xs font-semibold leading-relaxed">{errorMsg}</p>
          </motion.div>
        )}

        {/* LOGIN FORM INTEGRATION */}
        <form onSubmit={handleLogin} className="space-y-5">
          
          {/* INPUT EMAIL */}
          <div className="relative group/input">
            <label className="text-xs font-bold text-[#0D278D] block mb-2 tracking-wide uppercase pl-1">
              Alamat Email
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400 group-focus-within/input:text-[#0D278D] transition-colors">
                <Mail size={18} strokeWidth={2.2} />
              </span>
              <input
                type="email"
                placeholder="nama@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-gray-50/50 border-2 border-gray-100 text-sm font-medium rounded-2xl pl-12 pr-4 py-3.5 outline-none transition-all duration-300 focus:bg-white focus:border-[#0D278D] focus:shadow-[0_4px_20px_rgba(13,39,141,0.06)]"
                required
              />
            </div>
          </div>

          {/* INPUT PASSWORD */}
          <div className="relative group/input">
            <div className="flex justify-between items-center mb-2 pl-1">
              <label className="text-xs font-bold text-[#0D278D] tracking-wide uppercase">
                Kata Sandi
              </label>
              {/* Tempat lo naro handle forgot password nanti bro */}
              <span className="text-xs font-semibold text-gray-400 hover:text-[#0D278D] cursor-pointer transition-colors">
                Lupa Sandi?
              </span>
            </div>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400 group-focus-within/input:text-[#0D278D] transition-colors">
                <Lock size={18} strokeWidth={2.2} />
              </span>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-gray-50/50 border-2 border-gray-100 text-sm font-medium rounded-2xl pl-12 pr-4 py-3.5 outline-none transition-all duration-300 focus:bg-white focus:border-[#0D278D] focus:shadow-[0_4px_20px_rgba(13,39,141,0.06)]"
                required
              />
            </div>
          </div>

          {/* ACTION BUTTON WITH PREMIUM MICRO-INTERACTION */}
          <div className="pt-3">
            <button
              type="submit"
              disabled={isLoading}
              className="group/btn w-full bg-[#0D278D] text-white py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 cursor-pointer shadow-[0_10px_30px_rgba(13,39,141,0.2)] hover:bg-[#FEB700] hover:text-[#0D278D] hover:shadow-[0_10px_30px_rgba(254,183,0,0.3)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>{isLoading ? "Memproses..." : "Masuk ke Akun"}</span>
              {!isLoading && (
                <LogIn size={16} className="transform group-hover/btn:translate-x-0.5 transition-transform duration-300" />
              )}
            </button>
          </div>

          {/* FOOTER TEXT */}
          <p className="text-xs text-center text-gray-400 font-medium pt-3">
            Belum memiliki akun pelamar?{" "}
            <span
              onClick={() => navigate("/register")}
              className="text-[#0D278D] font-bold cursor-pointer hover:text-[#FEB700] border-b border-transparent hover:border-[#FEB700] pb-0.5 transition-all duration-300"
            >
              Daftar Sekarang
            </span>
          </p>

        </form>
      </motion.div>
    </div>
  );
}