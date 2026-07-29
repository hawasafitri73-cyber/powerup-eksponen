import React from "react";
import { Student, Progress, ACHIEVEMENTS } from "../types";
import { Award, CheckCircle, Lock, Trophy, Calendar } from "lucide-react";

interface RaporSayaProps {
  student: Student;
  progress: Progress;
  onBack: () => void;
}

export const RaporSaya: React.FC<RaporSayaProps> = ({ student, progress, onBack }) => {
  const isEverythingCompleted =
    progress.misi1Completed &&
    progress.misi2Completed &&
    progress.hotsCompleted &&
    progress.kktpCompleted;

  const unlockedCount = progress.achievements.length;

  return (
    <div className="p-4 sm:p-8 max-w-4xl mx-auto space-y-8">
      {/* Header and Back Button */}
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="neo-btn-sm bg-white text-[--color-brand-coal]">
          Kembali ke Beranda
        </button>
        <span className="font-mono font-bold text-xs sm:text-sm bg-[--color-brand-yellow]/20 border-2 border-[--color-brand-coal] px-3 py-1 rounded-full text-[--color-brand-coal]">
          Rapor Petualang Matematika Saya
        </span>
      </div>

      {/* Main Stats Header */}
      <div className="neo-card bg-white grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
        <div className="flex items-center gap-4 md:col-span-2">
          <div className="w-20 h-20 rounded-2xl border-4 border-[--color-brand-coal] bg-white flex items-center justify-center text-5xl shadow-[3px_3px_0px_0px_var(--color-brand-coal)]">
            {student.avatar}
          </div>
          <div>
            <h2 className="font-display font-black text-2xl text-[--color-brand-coal]">
              {student.name}
            </h2>
            <p className="font-mono text-sm font-bold text-slate-600">
              Kelas {student.className} • SMA/SMK Kelas X Fase E Kurikulum Merdeka
            </p>
            <div className="flex items-center gap-1.5 mt-1 text-xs text-slate-500 font-mono">
              <Calendar className="w-3.5 h-3.5" /> Tanggal Belajar: 11 Juli 2026
            </div>
          </div>
        </div>

        <div className="bg-white border-3 border-[--color-brand-coal] p-4 rounded-xl text-center shadow-[3px_3px_0px_0px_var(--color-brand-coal)]">
          <p className="text-[10px] font-bold text-slate-400">TROFI UNLOCKED</p>
          <p className="text-3xl font-black text-[--color-brand-pink] mt-1">
            {unlockedCount} / {ACHIEVEMENTS.length}
          </p>
          <div className="w-full bg-slate-200 h-2 rounded-full mt-2 overflow-hidden border border-[--color-brand-coal]">
            <div
              className="bg-[--color-brand-yellow] h-full transition-all duration-500"
              style={{ width: `${(unlockedCount / ACHIEVEMENTS.length) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Checklist status of items */}
      <div className="neo-card bg-white">
        <h3 className="font-display font-black text-xl text-[--color-brand-coal] mb-4">
          STATUS CHECKLIST CAPAIAN PEMBELAJARAN (CP)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Misi 1 */}
          <div className="flex items-center gap-3 p-3 bg-slate-50 border-2 border-slate-200 rounded-xl">
            <span className={`text-2xl ${progress.misi1Completed ? "text-green-500" : "text-slate-300"}`}>
              {progress.misi1Completed ? "✔️" : "⌛"}
            </span>
            <div>
              <p className="font-display font-bold text-sm text-[--color-brand-coal]">Misi 1: Eksponen & Bentuk Akar</p>
              <p className="text-xs text-slate-400">Sifat eksponen, pangkat pecahan, merasionalkan bentuk akar</p>
            </div>
          </div>

          {/* Misi 2 */}
          <div className="flex items-center gap-3 p-3 bg-slate-50 border-2 border-slate-200 rounded-xl">
            <span className={`text-2xl ${progress.misi2Completed ? "text-green-500" : "text-slate-300"}`}>
              {progress.misi2Completed ? "✔️" : "⌛"}
            </span>
            <div>
              <p className="font-display font-bold text-sm text-[--color-brand-coal]">Misi 2: Konsep Logaritma</p>
              <p className="text-xs text-slate-400">Definisi balikan eksponen & penerapan sifat logaritma</p>
            </div>
          </div>

          {/* HOTS */}
          <div className="flex items-center gap-3 p-3 bg-slate-50 border-2 border-slate-200 rounded-xl">
            <span className={`text-2xl ${progress.hotsCompleted ? "text-green-500" : "text-slate-300"}`}>
              {progress.hotsCompleted ? "✔️" : "⌛"}
            </span>
            <div>
              <p className="font-display font-bold text-sm text-[--color-brand-coal]">Arena Latihan HOTS</p>
              <p className="text-xs text-slate-400">Masalah bunga majemuk & Skala Richter gempa bumi</p>
            </div>
          </div>

          {/* KKTP */}
          <div className="flex items-center gap-3 p-3 bg-slate-50 border-2 border-slate-200 rounded-xl">
            <span className={`text-2xl ${progress.kktpCompleted ? "text-green-500" : "text-slate-300"}`}>
              {progress.kktpCompleted ? "✔️" : "⌛"}
            </span>
            <div>
              <p className="font-display font-bold text-sm text-[--color-brand-coal]">Asesmen Akhir KKTP & Refleksi</p>
              <p className="text-xs text-slate-400">Kualifikasi tingkat ketercapaian tujuan pembelajaran</p>
            </div>
          </div>
        </div>
      </div>

      {/* Achievements (Badge Collection) */}
      <div className="neo-card bg-white">
        <h3 className="font-display font-black text-xl text-[--color-brand-coal] mb-6">
          🏆 KOLEKSI TROFI PETUALANGANMU
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {ACHIEVEMENTS.map((ach) => {
            const isUnlocked = progress.achievements.includes(ach.id);
            return (
              <div
                key={ach.id}
                className={`border-3 border-[--color-brand-coal] rounded-2xl p-4 flex flex-col items-center justify-center text-center transition-all ${
                  isUnlocked ? `${ach.color} shadow-[3px_3px_0px_0px_var(--color-brand-coal)]` : "bg-slate-100 opacity-40"
                }`}
              >
                <div className="w-12 h-12 rounded-full border-2 border-[--color-brand-coal] bg-white flex items-center justify-center text-2xl mb-3 shadow-[1px_1px_0px_0px_var(--color-brand-coal)]">
                  {isUnlocked ? (
                    ach.id === "first_step" ? "🚀" :
                    ach.id === "quad_eq_master" ? "🔢" :
                    ach.id === "quad_func_wizard" ? "📈" :
                    ach.id === "hots_champion" ? "⚡" : "🎓"
                  ) : (
                    <Lock className="w-5 h-5 text-slate-400" />
                  )}
                </div>
                <h4 className="font-display font-extrabold text-xs text-slate-950 leading-tight">
                  {ach.title}
                </h4>
                <p className="font-sans text-[10px] text-slate-600 leading-tight mt-1">
                  {ach.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Digital Certificate of Achievement */}
      {isEverythingCompleted ? (
        <div className="neo-card bg-white border-4 border-[--color-brand-coal] p-8 sm:p-12 relative overflow-hidden text-center space-y-6 shadow-[6px_6px_0px_0px_var(--color-brand-coal)]">
          {/* Certificate Corner Ribbons */}
          <div className="absolute top-0 left-0 w-16 h-16 bg-[--color-brand-green] -rotate-45 -translate-x-8 -translate-y-8"></div>
          <div className="absolute top-0 right-0 w-16 h-16 bg-[--color-brand-green] rotate-45 translate-x-8 -translate-y-8"></div>

          <div className="flex justify-center mb-2">
            <span className="bg-[--color-brand-yellow] text-[--color-brand-coal] border-2 border-[--color-brand-coal] font-mono font-black text-xs px-4 py-1.5 rounded-full shadow-[2px_2px_0px_0px_var(--color-brand-coal)] uppercase tracking-widest">
              Sertifikat Kelulusan MPI
            </span>
          </div>

          <h2 className="font-display font-black text-3xl text-[--color-brand-coal]">
            SERTIFIKAT PENCAPAIAN
          </h2>

          <div className="py-2">
            <p className="font-sans font-medium text-slate-500 italic text-sm">Dengan bangga diberikan kepada:</p>
            <h3 className="font-display font-black text-4xl text-[--color-brand-pink] underline decoration-[--color-brand-yellow] decoration-wavy mt-2">
              {student.name}
            </h3>
            <p className="font-mono text-sm font-bold text-slate-600 mt-2">
              Siswa Kelas {student.className} • SMA/SMK Kelas X Fase E Kurikulum Merdeka
            </p>
          </div>

          <p className="font-sans text-xs sm:text-sm text-slate-700 max-w-xl mx-auto leading-relaxed">
            Telah berhasil menyelesaikan seluruh rangkaian Media Pembelajaran Interaktif (MPI) matematika pada topik <strong>"Eksponen dan Logaritma"</strong> dengan kualifikasi pemahaman yang handal serta sukses menuntaskan pilar-pilar kriteria tujuan pembelajaran Fase E!
          </p>

          <div className="border-t-2 border-dashed border-slate-300 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono max-w-md mx-auto">
            <div className="text-center">
              <p className="font-bold text-slate-800">ALGE-BOT</p>
              <p className="text-slate-400 mt-1">Sistem Pendamping Belajar AI</p>
            </div>
            <div className="text-2xl text-[--color-brand-yellow] animate-pulse">⭐⭐⭐⭐⭐</div>
            <div className="text-center">
              <p className="font-bold text-slate-800">FASE E SMA MERDEKA</p>
              <p className="text-slate-400 mt-1">E-Committee Coordinator</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="neo-card bg-slate-50 text-center py-10 space-y-3 border-dashed border-slate-300">
          <span className="text-4xl filter grayscale">🎓</span>
          <h4 className="font-display font-extrabold text-slate-500 text-base">SERTIFIKAT KELULUSAN TERKUNCI</h4>
          <p className="font-sans text-xs text-slate-400 max-w-md mx-auto">
            Selesaikan Misi 1, Misi 2, Arena HOTS, dan Jurnal Refleksi KKTP untuk mengaktifkan & mengunduh sertifikat digital kerenmu!
          </p>
        </div>
      )}
    </div>
  );
};
