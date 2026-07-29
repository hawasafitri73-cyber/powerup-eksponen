import React from "react";
import { Student, Progress, ACHIEVEMENTS } from "../types";
import { KarakterMaskot } from "./KarakterMaskot";
import { Map, Trophy, ShieldAlert, Award, ArrowRight, Compass } from "lucide-react";

interface MainMenuProps {
  student: Student;
  progress: Progress;
  onNavigate: (view: "menu" | "misi1" | "misi2" | "hots" | "kktp" | "rapor") => void;
}

export const MainMenu: React.FC<MainMenuProps> = ({ student, progress, onNavigate }) => {
  // Count unlocked achievements
  const unlockedAchievementsCount = progress.achievements.length;

  const getMascotGreeting = () => {
    if (progress.kktpCompleted) {
      return `Selamat ${student.name}! Kamu telah menyelesaikan semua misi dan refleksi KKTP Eksponen & Logaritma. Keren sekali! Cek rapor & sertifikatmu sekarang!`;
    }
    if (progress.hotsCompleted) {
      return `Hebat! Tantangan bunga majemuk & intensitas cahaya di Arena Latihan telah selesai ditaklukkan. Sekarang, mari lakukan evaluasi akhir di menu 'Cek Kekuatan'!`;
    }
    if (progress.misi1Completed && progress.misi2Completed) {
      return `Kedua misi utama selesai! Saatnya menguji kecerdasan berpikir tingkat tinggi di Arena Latihan HOTS sekarang, ${student.name}!`;
    }
    if (progress.misi1Completed) {
      return `Misi 1 selesai! Ayo lanjut ke Misi 2 untuk menguasai Logaritma & sifat-sifatnya yang seru!`;
    }
    return `Halo ${student.name} dari kelas ${student.className}! Yuk mulai dengan 'Peta Misi' untuk melatih pemahamanmu tentang Eksponen & Logaritma!`;
  };

  const getMascotExpression = () => {
    if (progress.kktpCompleted) return "excited";
    if (progress.hotsCompleted) return "happy";
    if (progress.misi1Completed) return "talking";
    return "thinking";
  };

  return (
    <div className="p-4 sm:p-8 max-w-5xl mx-auto space-y-8 text-[--color-brand-coal]">
      {/* Header Dashboard */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white border-4 border-[--color-brand-coal] rounded-2xl p-4 sm:p-6 shadow-[5px_5px_0px_0px_var(--color-brand-coal)]">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl border-4 border-[--color-brand-coal] bg-[--color-brand-yellow]/20 flex items-center justify-center text-4xl shadow-[2px_2px_0px_0px_var(--color-brand-coal)]">
            {student.avatar}
          </div>
          <div>
            <h2 className="font-display font-black text-xl sm:text-2xl text-[--color-brand-coal]">
              {student.name}
            </h2>
            <p className="font-mono text-xs font-bold text-[--color-brand-pink] bg-[--color-brand-pink]/10 px-2.5 py-1 rounded-md inline-block border-2 border-[--color-brand-pink]/30 font-extrabold">
              SMA Kelas X • Kelas {student.className} • Fase E
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 w-full sm:w-auto">
          <div className="bg-white border-2 border-[--color-brand-coal] p-2 rounded-xl flex items-center gap-2 shadow-[2px_2px_0px_0px_var(--color-brand-coal)]">
            <Trophy className="w-5 h-5 text-[--color-brand-yellow] shrink-0" />
            <div>
              <p className="text-[10px] font-bold text-slate-400 leading-none">PIALA</p>
              <p className="font-display font-extrabold text-sm text-[--color-brand-coal]">
                {unlockedAchievementsCount} / {ACHIEVEMENTS.length}
              </p>
            </div>
          </div>
          <div className="bg-white border-2 border-[--color-brand-coal] p-2 rounded-xl flex items-center gap-2 shadow-[2px_2px_0px_0px_var(--color-brand-coal)]">
            <Award className="w-5 h-5 text-[--color-brand-pink] shrink-0" />
            <div>
              <p className="text-[10px] font-bold text-slate-400 leading-none">PROGRESS</p>
              <p className="font-display font-extrabold text-sm text-[--color-brand-coal]">
                {Math.round(
                  ((progress.misi1Completed ? 1 : 0) +
                    (progress.misi2Completed ? 1 : 0) +
                    (progress.hotsCompleted ? 1 : 0) +
                    (progress.kktpCompleted ? 1 : 0)) *
                    25
                )}
                %
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mascot Advice */}
      <div className="flex justify-center md:justify-start">
        <KarakterMaskot
          expression={getMascotExpression()}
          bubbleText={getMascotGreeting()}
          size="md"
        />
      </div>

      {/* Interactive Main Menu Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* PETA MISI */}
        <div
          onClick={() => onNavigate("misi1")}
          className="neo-card-interactive bg-amber-50/50 flex flex-col justify-between h-64 p-6"
        >
          <div>
            <div className="w-12 h-12 rounded-xl border-2 border-[--color-brand-coal] bg-[--color-brand-blue] flex items-center justify-center mb-4 shadow-[2px_2px_0px_0px_var(--color-brand-coal)]">
              <Map className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-display font-black text-2xl text-[--color-brand-coal]">
              1. PETA MISI (MATERI)
            </h3>
            <p className="font-sans font-medium text-slate-600 text-sm mt-2">
              Kuasai Sifat Eksponen (perkalian, pembagian, pangkat bulat negatif/pecahan), operasi Bentuk Akar, serta konsep Logaritma & sifat-sifatnya!
            </p>
          </div>
          <div className="flex items-center justify-between mt-4">
            <div className="flex gap-2 text-[11px] font-bold">
              <span className={`px-2.5 py-1 rounded-full border-2 border-[--color-brand-coal] ${progress.misi1Completed ? 'bg-[--color-brand-green] text-white font-extrabold' : 'bg-slate-50 text-slate-400'}`}>
                Misi 1 {progress.misi1Completed ? '✔️' : '⌛'}
              </span>
              <span className={`px-2.5 py-1 rounded-full border-2 border-[--color-brand-coal] ${progress.misi2Completed ? 'bg-[--color-brand-green] text-white font-extrabold' : 'bg-slate-50 text-slate-400'}`}>
                Misi 2 {progress.misi2Completed ? '✔️' : '⌛'}
              </span>
            </div>
            <span className="font-display font-extrabold text-sm text-[--color-brand-blue] flex items-center gap-1">
              Jelajahi <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </div>

        {/* ARENA LATIHAN */}
        <button
          onClick={() => onNavigate("hots")}
          disabled={!progress.misi1Completed || !progress.misi2Completed}
          className={`neo-card-interactive text-left flex flex-col justify-between h-64 p-6 ${
            progress.misi1Completed && progress.misi2Completed
              ? "bg-emerald-50/50 cursor-pointer text-left"
              : "bg-slate-100 opacity-60 cursor-not-allowed border-dashed text-left"
          }`}
        >
          <div>
            <div className="w-12 h-12 rounded-xl border-2 border-[--color-brand-coal] bg-[--color-brand-green] flex items-center justify-center mb-4 shadow-[2px_2px_0px_0px_var(--color-brand-coal)]">
              <ShieldAlert className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-display font-black text-2xl text-[--color-brand-coal]">
              2. ARENA LATIHAN (LKPD HOTS)
            </h3>
            <p className="font-sans font-medium text-slate-600 text-sm mt-2">
              Pecahkan masalah dunia nyata: hitung pertumbuhan tabungan majemuk Arif, penularan virus, serta peluruhan intensitas filter cahaya!
            </p>
          </div>
          <div className="flex items-center justify-between mt-4 w-full">
            <span className="text-xs font-bold text-emerald-800 bg-emerald-100 border-2 border-emerald-500/30 px-2.5 py-1 rounded-md">
              {progress.hotsCompleted ? "Status: Selesai! 🎉" : "Status: Belum Terbuka"}
            </span>
            {!(progress.misi1Completed && progress.misi2Completed) ? (
              <span className="text-xs font-mono font-bold text-slate-400">Kunci: Selesaikan Misi 1 & 2</span>
            ) : (
              <span className="font-display font-extrabold text-sm text-[--color-brand-green] flex items-center gap-1">
                Bertempur <ArrowRight className="w-4 h-4" />
              </span>
            )}
          </div>
        </button>

        {/* CEK KEKUATAN */}
        <button
          onClick={() => onNavigate("kktp")}
          disabled={!progress.hotsCompleted}
          className={`neo-card-interactive text-left flex flex-col justify-between h-64 p-6 ${
            progress.hotsCompleted
              ? "bg-pink-50/50 cursor-pointer text-left"
              : "bg-slate-100 opacity-60 cursor-not-allowed border-dashed text-left"
          }`}
        >
          <div>
            <div className="w-12 h-12 rounded-xl border-2 border-[--color-brand-coal] bg-[--color-brand-pink] flex items-center justify-center mb-4 shadow-[2px_2px_0px_0px_var(--color-brand-coal)]">
              <Compass className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-display font-black text-2xl text-[--color-brand-coal]">
              3. CEK KEKUATAN (KKTP & REFLEKSI)
            </h3>
            <p className="font-sans font-medium text-slate-600 text-sm mt-2">
              Kaji ketercapaian tujuan pembelajaran (KKTP) dan isi refleksi belajarmu dengan cara yang santai dan interaktif.
            </p>
          </div>
          <div className="flex items-center justify-between mt-4 w-full">
            <span className="text-xs font-bold text-pink-800 bg-pink-100 border-2 border-pink-500/30 px-2.5 py-1 rounded-md">
              {progress.kktpCompleted ? "Status: Refleksi Selesai!" : "Status: Belum Evaluasi"}
            </span>
            {!progress.hotsCompleted ? (
              <span className="text-xs font-mono font-bold text-slate-400">Kunci: Kalahkan Level HOTS</span>
            ) : (
              <span className="font-display font-extrabold text-sm text-[--color-brand-pink] flex items-center gap-1">
                Evaluasi <ArrowRight className="w-4 h-4" />
              </span>
            )}
          </div>
        </button>

        {/* RAPOR SAYA */}
        <div
          onClick={() => onNavigate("rapor")}
          className="neo-card-interactive bg-amber-50/50 flex flex-col justify-between h-64 p-6"
        >
          <div>
            <div className="w-12 h-12 rounded-xl border-2 border-[--color-brand-coal] bg-[--color-brand-yellow] flex items-center justify-center mb-4 shadow-[2px_2px_0px_0px_var(--color-brand-coal)]">
              <Award className="w-6 h-6 text-[--color-brand-coal]" />
            </div>
            <h3 className="font-display font-black text-2xl text-[--color-brand-coal]">
              4. RAPOR SAYA
            </h3>
            <p className="font-sans font-medium text-slate-600 text-sm mt-2">
              Lihat koleksi piala, catatan pencapaian, dan kumpulkan sertifikat digital petualangan matematikamu!
            </p>
          </div>
          <div className="flex items-center justify-between mt-4">
            <span className="text-xs font-bold text-amber-800 bg-amber-100 border-2 border-amber-500/30 px-2.5 py-1 rounded-md">
              Piala Terkumpul: {unlockedAchievementsCount}
            </span>
            <span className="font-display font-extrabold text-sm text-[--color-brand-yellow] flex items-center gap-1">
              Lihat Rapor <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
