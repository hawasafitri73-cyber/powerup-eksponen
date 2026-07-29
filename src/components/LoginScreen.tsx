import React, { useState } from "react";
import { KarakterMaskot } from "./KarakterMaskot";
import { Sparkles, Gamepad2, ArrowRight, Loader2 } from "lucide-react";

interface LoginScreenProps {
  onLogin: (name: string, className: string, avatar: string) => Promise<void> | void;
}

const AVATARS = [
  { id: "algebot", name: "Alge-Bot", emoji: "🤖", bg: "bg-amber-100" },
  { id: "zombislim", name: "Zombi Slime", emoji: "🦠", bg: "bg-emerald-100" },
  { id: "cybershield", name: "Cyber Shield", emoji: "🛡️", bg: "bg-sky-100" },
  { id: "virusbuster", name: "Virus Buster", emoji: "⚡", bg: "bg-rose-100" },
];

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [name, setName] = useState("");
  const [className, setClassName] = useState("X-1");
  const [selectedAvatar, setSelectedAvatar] = useState("algebot");
  const [error, setError] = useState("");
  const [isSyncing, setIsSyncing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Hei! Masukkan nama kerenmu terlebih dahulu! 🛑");
      return;
    }
    setError("");
    setIsSyncing(true);
    try {
      const avatarEmoji = AVATARS.find((a) => a.id === selectedAvatar)?.emoji || "🤖";
      await onLogin(name.trim(), className.trim(), avatarEmoji);
    } catch (err) {
      setError("Gagal menghubungkan ke database petualang. Coba lagi!");
      console.error(err);
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-4 sm:p-6 overflow-hidden relative">
      {/* Background Ornaments */}
      <div className="absolute top-10 left-10 text-[--color-brand-pink]/10 font-mono text-9xl select-none font-extrabold hidden md:block">
        aⁿ
      </div>
      <div className="absolute bottom-10 right-10 text-[--color-brand-blue]/10 font-mono text-9xl select-none font-extrabold hidden md:block">
        log
      </div>

      <div className="w-full max-w-2xl z-10">
        {/* Welcome Mascot Banner */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-8 text-center md:text-left">
          <KarakterMaskot
            expression="happy"
            bubbleText="Halo teman-teman Kelas X SMA/SMK! Selamat datang di modul interaktif Eksponen & Logaritma! Bersiaplah menguasai sifat perpangkatan, bentuk akar, dan logaritma dengan seru!"
            size="lg"
          />
        </div>

        {/* Neo-brutalist Login Box */}
        <div className="neo-card bg-white p-6 sm:p-10 border-4 border-[--color-brand-coal] shadow-[6px_6px_0px_0px_var(--color-brand-coal)]">
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 bg-[--color-brand-yellow] text-[--color-brand-coal] px-4 py-1.5 rounded-full border-2 border-[--color-brand-coal] font-black text-xs sm:text-sm shadow-[2px_2px_0px_0px_var(--color-brand-coal)] uppercase tracking-wider mb-3 animate-bounce">
              <Gamepad2 className="w-4 h-4" /> Gamified Math MPI E-Module
            </div>
            <h1 className="font-display font-black text-3xl sm:text-4xl text-[--color-brand-coal] tracking-tight leading-none">
              POWER UP: <span className="text-[--color-brand-pink] underline decoration-[--color-brand-yellow] decoration-wavy">EXPOVERSE</span>
            </h1>
            <p className="font-sans font-bold text-slate-500 mt-2.5 text-xs sm:text-sm max-w-md mx-auto">
              Platform Belajar Interaktif Eksponen & Logaritma Kelas X SMA/SMK
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Input */}
            <div>
              <label className="block font-display font-black text-[--color-brand-coal] text-sm mb-2">
                NAMA PETUALANG MATEMATIKA:
              </label>
              <input
                type="text"
                placeholder="Masukkan nama panggilanmu..."
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={20}
                disabled={isSyncing}
                className="neo-input text-lg font-bold"
              />
            </div>

            {/* Class Name Custom Input & Row */}
            <div>
              <label className="block font-display font-black text-[--color-brand-coal] text-sm mb-2">
                KELAS (SMA KELAS X):
              </label>
              <input
                type="text"
                placeholder="Tulis kelasmu sendiri (contoh: X-1, X-A, X-MIPA)..."
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                maxLength={15}
                disabled={isSyncing}
                className="neo-input text-lg font-bold mb-3"
              />
              <div className="flex flex-wrap gap-2 items-center">
                <span className="text-xs text-slate-500 font-bold mr-1">PILIHAN CEPAT:</span>
                {["X-1", "X-2", "X-3", "X-4"].map((cls) => (
                  <button
                    key={cls}
                    type="button"
                    disabled={isSyncing}
                    onClick={() => setClassName(cls)}
                    className={`font-mono font-bold px-3 py-1.5 text-xs rounded-lg border-2 border-[--color-brand-coal] transition-all cursor-pointer ${
                      className === cls
                        ? "bg-[--color-brand-yellow] text-[--color-brand-coal] shadow-[2px_2px_0px_0px_var(--color-brand-coal)] translate-y-[-1px]"
                        : "bg-white text-slate-500 hover:bg-slate-50"
                    }`}
                  >
                    {cls}
                  </button>
                ))}
              </div>
            </div>

            {/* Avatar Selector */}
            <div>
              <label className="block font-display font-black text-[--color-brand-coal] text-sm mb-2">
                PILIH AVATARMU:
              </label>
              <div className="grid grid-cols-4 gap-3">
                {AVATARS.map((av) => (
                  <button
                    key={av.id}
                    type="button"
                    disabled={isSyncing}
                    onClick={() => setSelectedAvatar(av.id)}
                    className={`flex flex-col items-center p-3 rounded-xl border-2 border-[--color-brand-coal] transition-all cursor-pointer bg-white ${
                      selectedAvatar === av.id
                        ? "bg-[--color-brand-pink]/10 shadow-[3px_3px_0px_0px_var(--color-brand-coal)] translate-y-[-3px] ring-2 ring-[--color-brand-pink]"
                        : "opacity-70 hover:opacity-100"
                    }`}
                  >
                    <span className="text-3xl mb-1">{av.emoji}</span>
                    <span className="text-[10px] font-bold text-[--color-brand-coal] tracking-tight text-center truncate w-full">
                      {av.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <p className="text-red-500 font-extrabold text-sm text-center bg-red-50 border-2 border-red-500 p-2.5 rounded-xl">
                {error}
              </p>
            )}

            {/* Mulai Button */}
            <button
              type="submit"
              disabled={isSyncing}
              className="neo-btn w-full bg-[--color-brand-green] text-[--color-brand-coal] text-lg py-4 font-display font-black tracking-wide uppercase disabled:opacity-50"
            >
              {isSyncing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" /> SINKRONISASI DATABASE...
                </>
              ) : (
                <>
                  MULAI PETUALANGAN <ArrowRight className="w-5 h-5 stroke-[3px]" />
                </>
              )}
            </button>
          </form>
        </div>

        <div className="text-center mt-6 text-xs font-mono text-slate-500">
          Kurikulum Merdeka • Matematika Fase E Kelas X SMA/SMK
        </div>
      </div>
    </div>
  );
};
