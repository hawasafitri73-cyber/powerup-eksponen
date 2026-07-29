import React, { useState, useEffect } from "react";
import { Student, Progress } from "./types";
import { LoginScreen } from "./components/LoginScreen";
import { MainMenu } from "./components/MainMenu";
import { MisiSatu } from "./components/MisiSatu";
import { MisiDua } from "./components/MisiDua";
import { HotsArena } from "./components/HotsArena";
import { KktpRefleksi } from "./components/KktpRefleksi";
import { RaporSaya } from "./components/RaporSaya";
import { Home, LogOut, Trophy } from "lucide-react";
import { saveStudentProgress, getStudentProgress } from "./firebase";

export default function App() {
  // Navigation View State
  const [view, setView] = useState<"login" | "menu" | "misi1" | "misi2" | "hots" | "kktp" | "rapor">("login");

  // Student Info State
  const [student, setStudent] = useState<Student | null>(null);

  // Gamification Progress State
  const [progress, setProgress] = useState<Progress>({
    misi1Completed: false,
    misi2Completed: false,
    hotsCompleted: false,
    hotsScore: 0,
    kktpCompleted: false,
    kktpReflections: null,
    achievements: [],
  });

  // UI States for beautiful inline feedback instead of generic alerts
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  // Load state from localStorage on startup
  useEffect(() => {
    const savedStudent = localStorage.getItem("mpi_student");
    const savedProgress = localStorage.getItem("mpi_progress");

    if (savedStudent && savedProgress) {
      setStudent(JSON.parse(savedStudent));
      setProgress(JSON.parse(savedProgress));
      setView("menu");
    }
  }, []);

  // Sync message timer
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  // Central save helper to synchronize BOTH LocalStorage and Firebase Database
  const saveProgressAndState = (newProgress: Progress) => {
    setProgress(newProgress);
    localStorage.setItem("mpi_progress", JSON.stringify(newProgress));
    if (student) {
      saveStudentProgress(student, newProgress);
      setToastMessage("Kemajuan belajarmu tersimpan otomatis di cloud database! 💾🌟");
    }
  };

  const handleLogin = async (name: string, className: string, avatar: string) => {
    const newStudent: Student = { name, className, avatar };
    
    // Check if progress already exists in Firestore!
    const existingData = await getStudentProgress(name, className);
    
    if (existingData) {
      // Load progress from database
      setStudent(existingData.student);
      setProgress(existingData.progress);
      localStorage.setItem("mpi_student", JSON.stringify(existingData.student));
      localStorage.setItem("mpi_progress", JSON.stringify(existingData.progress));
      setToastMessage(`Kemajuan belajarmu untuk "${existingData.student.name}" telah dipulihkan otomatis dari database! 🎒🎮`);
    } else {
      // Create new progress and save to Firestore
      const initialProgress: Progress = {
        misi1Completed: false,
        misi2Completed: false,
        hotsCompleted: false,
        hotsScore: 0,
        kktpCompleted: false,
        kktpReflections: null,
        achievements: ["first_step"],
      };
      setStudent(newStudent);
      setProgress(initialProgress);
      localStorage.setItem("mpi_student", JSON.stringify(newStudent));
      localStorage.setItem("mpi_progress", JSON.stringify(initialProgress));
      
      // Save to Firebase Database!
      await saveStudentProgress(newStudent, initialProgress);
      setToastMessage("Petualang baru terdaftar! Progress-mu akan disimpan di database. 🚀");
    }
    
    setView("menu");
  };

  const handleMisi1Complete = () => {
    const updatedProgress = { ...progress };
    updatedProgress.misi1Completed = true;
    if (!updatedProgress.achievements.includes("quad_eq_master")) {
      updatedProgress.achievements.push("quad_eq_master");
    }
    saveProgressAndState(updatedProgress);
  };

  const handleMisi2Complete = () => {
    const updatedProgress = { ...progress };
    updatedProgress.misi2Completed = true;
    if (!updatedProgress.achievements.includes("quad_func_wizard")) {
      updatedProgress.achievements.push("quad_func_wizard");
    }
    saveProgressAndState(updatedProgress);
  };

  const handleHotsComplete = (score: number) => {
    const updatedProgress = { ...progress };
    updatedProgress.hotsCompleted = true;
    updatedProgress.hotsScore = score;
    if (!updatedProgress.achievements.includes("hots_champion")) {
      updatedProgress.achievements.push("hots_champion");
    }
    saveProgressAndState(updatedProgress);
  };

  const handleKktpComplete = (understanding: number, confidence: number, feedbackText: string) => {
    const updatedProgress: Progress = {
      ...progress,
      kktpCompleted: true,
      kktpReflections: { understanding, confidence, feedbackText },
    };
    if (!updatedProgress.achievements.includes("math_warrior")) {
      updatedProgress.achievements.push("math_warrior");
    }
    saveProgressAndState(updatedProgress);
    setView("rapor");
  };

  const handleResetApp = () => {
    setShowResetConfirm(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("mpi_student");
    localStorage.removeItem("mpi_progress");
    setStudent(null);
    setView("login");
  };

  return (
    <div className="min-h-screen bg-[--color-brand-bg] font-sans text-[--color-brand-coal] flex flex-col justify-between">
      {/* Top Universal Navbar (Cheerful Retro style) */}
      <header className="bg-white border-b-4 border-[--color-brand-coal] py-4 px-4 sm:px-6 sticky top-0 z-50 flex items-center justify-between text-[--color-brand-coal] shadow-[0_3px_0px_rgba(30,41,59,0.15)]">
        <div 
          onClick={() => { if (student && view !== "menu") setView("menu"); }}
          className={`flex items-center gap-2 ${student && view !== "menu" ? "cursor-pointer hover:opacity-85 transition-all active:translate-y-[1px]" : ""}`}
          title={student && view !== "menu" ? "Kembali ke Beranda" : undefined}
        >
          <span className="text-xl sm:text-2xl animate-pulse">⚡</span>
          <h1 className="font-display font-black text-[--color-brand-coal] text-xs sm:text-base tracking-tight leading-none">
            POWER UP: <span className="text-[--color-brand-pink]">EXPOVERSE</span>
          </h1>
        </div>
 
        {student && (
          <div className="flex items-center gap-2 sm:gap-4">
            {view !== "menu" && (
              <button
                onClick={() => setView("menu")}
                className="font-display font-black text-xs sm:text-sm bg-[--color-brand-blue] text-white hover:bg-blue-400 border-2 border-[--color-brand-coal] px-3 py-1.5 rounded-xl transition-all shadow-[2px_2px_0px_0px_var(--color-brand-coal)] cursor-pointer flex items-center gap-1 hover:translate-x-[-1px] hover:translate-y-[-1px] active:translate-x-[1px] active:translate-y-[1px]"
              >
                <Home className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                <span className="hidden xs:inline">Beranda</span>
              </button>
            )}
 
            <div className="flex items-center gap-1.5 sm:gap-2 bg-white border-2 border-[--color-brand-coal] px-2.5 py-1.5 rounded-xl shadow-[2px_2px_0px_0px_var(--color-brand-coal)]">
              <span className="text-base sm:text-xl">{student.avatar}</span>
              <span className="font-display font-black text-[10px] sm:text-xs text-[--color-brand-coal] hidden md:inline">
                {student.name} ({student.className})
              </span>
            </div>

            <button
              onClick={handleLogout}
              className="font-display font-black text-[9px] sm:text-[10px] bg-[--color-brand-yellow] text-[--color-brand-coal] hover:bg-amber-300 border-2 border-[--color-brand-coal] px-2 py-1.5 rounded-xl transition-all shadow-[2px_2px_0px_0px_var(--color-brand-coal)] cursor-pointer flex items-center gap-1 hover:translate-x-[-1px] hover:translate-y-[-1px] active:translate-x-[1px] active:translate-y-[1px]"
              title="Kembali ke Halaman Login / Keluar Akun"
            >
              <LogOut className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span>Keluar</span>
            </button>
            <button
              onClick={handleResetApp}
              className="font-mono text-[9px] sm:text-[10px] font-black bg-rose-50 hover:bg-rose-100 text-rose-600 border-2 border-rose-600 px-2.5 py-1.5 rounded-xl transition-all active:scale-[0.96] cursor-pointer shadow-[2px_2px_0px_0px_rgba(225,29,72,1)]"
              title="Reset Semua Progres"
            >
              Reset
            </button>
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-grow py-6 sm:py-10">
        {view === "login" && <LoginScreen onLogin={handleLogin} />}

        {view === "menu" && student && (
          <MainMenu student={student} progress={progress} onNavigate={setView} />
        )}

        {view === "misi1" && (
          <MisiSatu
            onComplete={handleMisi1Complete}
            onBack={() => setView("menu")}
            onNext={() => setView("misi2")}
          />
        )}

        {view === "misi2" && (
          <MisiDua onComplete={handleMisi2Complete} onBack={() => setView("menu")} />
        )}

        {view === "hots" && (
          <HotsArena onComplete={handleHotsComplete} onBack={() => setView("menu")} />
        )}

        {view === "kktp" && (
          <KktpRefleksi onComplete={handleKktpComplete} onBack={() => setView("menu")} />
        )}

        {view === "rapor" && student && (
          <RaporSaya student={student} progress={progress} onBack={() => setView("menu")} />
        )}
      </main>

      {/* Universal Footer */}
      <footer className="bg-white text-[--color-brand-coal] py-6 px-6 text-center border-t-4 border-[--color-brand-coal] font-mono text-xs space-y-2 shadow-[0_-3px_0px_rgba(30,41,59,0.05)]">
        <p className="text-[--color-brand-coal] font-black">
          © 2026 Kurikulum Merdeka • Matematika Fase E • Kelas X SMA/SMK
        </p>
        <p className="text-[10px] text-slate-500 font-medium">
          Didesain dengan pendekatan gamifikasi interaktif & HOTS berdasarkan Buku Panduan Eksponen dan Logaritma Kemendikbudristek.
        </p>
      </footer>

      {/* Retro Toast Message Notification Banner */}
      {toastMessage && (
        <div className="fixed bottom-4 right-4 z-[90] bg-[--color-brand-yellow] border-4 border-[--color-brand-coal] p-4 rounded-xl shadow-[4px_4px_0px_0px_var(--color-brand-coal)] max-w-sm flex items-start gap-3 font-display animate-cute">
          <span className="text-2xl shrink-0">💾</span>
          <div>
            <p className="font-black text-xs uppercase tracking-wide">Info Database</p>
            <p className="text-xs font-bold mt-1 text-slate-800 leading-snug">{toastMessage}</p>
          </div>
          <button onClick={() => setToastMessage(null)} className="font-bold text-xs hover:opacity-75 shrink-0">✕</button>
        </div>
      )}

      {/* Retro Reset Confirm Dialog */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white border-4 border-[--color-brand-coal] rounded-2xl p-6 max-w-md w-full shadow-[6px_6px_0px_0px_var(--color-brand-coal)] text-center space-y-4 text-[--color-brand-coal]">
            <span className="text-4xl">⚠️</span>
            <h3 className="font-display font-black text-xl">Ulangi Petualangan?</h3>
            <p className="text-sm font-bold text-slate-500">
              Apakah kamu yakin ingin menghapus semua kemajuan belajarmu dari local storage dan mengulang petualangan matematika ini dari awal?
            </p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => {
                  localStorage.clear();
                  setStudent(null);
                  setProgress({
                    misi1Completed: false,
                    misi2Completed: false,
                    hotsCompleted: false,
                    hotsScore: 0,
                    kktpCompleted: false,
                    kktpReflections: null,
                    achievements: [],
                  });
                  setShowResetConfirm(false);
                  setView("login");
                  setToastMessage("Semua progress berhasil direset! 🗑️");
                }}
                className="font-bold px-4 py-2 text-sm border-2 border-[--color-brand-coal] bg-rose-400 text-[--color-brand-coal] rounded-lg shadow-[2px_2px_0px_0px_var(--color-brand-coal)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0px_0px_var(--color-brand-coal)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_var(--color-brand-coal)] cursor-pointer"
              >
                Ya, Reset!
              </button>
              <button
                onClick={() => setShowResetConfirm(false)}
                className="font-bold px-4 py-2 text-sm border-2 border-[--color-brand-coal] bg-slate-100 text-[--color-brand-coal] rounded-lg shadow-[2px_2px_0px_0px_var(--color-brand-coal)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0px_0px_var(--color-brand-coal)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_var(--color-brand-coal)] cursor-pointer"
              >
                Batal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
