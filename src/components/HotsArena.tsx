import React, { useState } from "react";
import { KarakterMaskot } from "./KarakterMaskot";
import { ArrowLeft, ShieldCheck, Terminal, AlertTriangle, Lightbulb, Play } from "lucide-react";

interface HotsArenaProps {
  onComplete: (score: number) => void;
  onBack: () => void;
}

export const HotsArena: React.FC<HotsArenaProps> = ({ onComplete, onBack }) => {
  const [currentStep, setCurrentStep] = useState<"intro" | "q1" | "q2" | "victory">("intro");
  const [selectedAns, setSelectedAns] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string>("");
  const [feedbackType, setFeedbackType] = useState<"success" | "error" | "">("");
  const [showHint, setShowHint] = useState<boolean>(false);

  // Question 1
  const q1Data = {
    title: "⚡ TANTANGAN 1: BUNGA MAJEMUK TABUNGAN ARIF",
    question: "Arif menabung uang sebesar Rp1.000.000,00 di sebuah bank yang menawarkan bunga majemuk sebesar 10% per tahun. Berapakah total saldo tabungan Arif setelah berjalan selama tepat 3 tahun?",
    options: [
      "Rp1.300.000,00",
      "Rp1.331.000,00",
      "Rp1.210.000,00",
      "Rp1.400.000,00"
    ],
    correctIdx: 1, // Rp1.331.000,00
    hint: "Gunakan rumus bunga majemuk dari Buku Paket: M(t) = M₀ × (1 + r)ᵗ. Di sini M₀ = 1.000.000, r = 0,10, dan t = 3 tahun. Jadi hitung 1.000.000 × (1,1)³.",
    wrongFeedbacks: [
      "Aduh, tabungannya menyusut karena salah hitung! 💸 Ingat, ini bunga majemuk, bukan bunga tunggal biasa. Coba hitung (1,1)³.",
      "Kurang tepat! Hasil tersebut adalah saldo di akhir tahun kedua. Pastikan kamu mengalikannya sekali lagi dengan 1,1.",
      "Kalkulasi melenceng! Coret-coret dulu di kertas: 1,1 pangkat 3 sama dengan 1,331."
    ],
    correctFeedback: "SANGAT SEMPURNA! 😎 Tabungan Arif melesat dengan aman! Hasil Rp1.331.000,00 sangat tepat. Perhitungannya adalah 1.000.000 × (1,1)³ = 1.000.000 × 1,331 = 1.331.000 rupiah."
  };

  // Question 2
  const q2Data = {
    title: "🛡️ TANTANGAN 2: INTENSITAS GEMPA (SKALA RICHTER)",
    question: "Skala Richter (R) untuk mengukur kekuatan gempa dirumuskan dengan R = log(I / I₀), di mana I adalah intensitas gempa dan I₀ adalah intensitas ambang batas minimum. Jika sebuah gempa bumi memiliki intensitas sebesar 100.000 kali dari I₀, berapakah kekuatannya dalam Skala Richter?",
    options: [
      "4 Skala Richter",
      "5 Skala Richter",
      "6 Skala Richter",
      "7 Skala Richter"
    ],
    correctIdx: 1, // 5 Skala Richter
    hint: "Substitusikan I = 100.000 × I₀ ke dalam rumus R = log(I / I₀). Maka R = log(100.000 × I₀ / I₀) = log(100.000). Nilai log dengan basis 10 dari 100.000 sama dengan pangkat dari 10 menghasilkan 100.000.",
    wrongFeedbacks: [
      "Wah, tanah berguncang terlalu hebat karena salah prediksi! 🌋 log(100.000) nilainya bukan itu. Berapa jumlah nol di angka 100.000?",
      "Kurang tepat! Ingat bahwa 10⁵ = 100.000. Nilai dari log(10⁵) dengan basis 10 adalah...",
      "Salah perhitungan! Gunakan sifat dasar logaritma log(10ⁿ) = n."
    ],
    correctFeedback: "LUAR BIASA! 🚀 Analisis seismikmu sangat akurat! Kekuatan gempa bumi tersebut adalah log(100.000) = log(10⁵) = 5 Skala Richter!"
  };

  const handleNext = () => {
    setSelectedAns(null);
    setFeedback("");
    setFeedbackType("");
    setShowHint(false);
    if (currentStep === "intro") {
      setCurrentStep("q1");
    } else if (currentStep === "q1") {
      setCurrentStep("q2");
    } else if (currentStep === "q2") {
      setCurrentStep("victory");
      onComplete(100);
    }
  };

  const handleAnswerSubmit = (idx: number) => {
    setSelectedAns(idx);
    const activeQ = currentStep === "q1" ? q1Data : q2Data;
    if (idx === activeQ.correctIdx) {
      setFeedback(activeQ.correctFeedback);
      setFeedbackType("success");
    } else {
      const randomWrong = activeQ.wrongFeedbacks[Math.floor(Math.random() * activeQ.wrongFeedbacks.length)];
      setFeedback(randomWrong);
      setFeedbackType("error");
    }
  };

  return (
    <div className="p-4 sm:p-8 max-w-4xl mx-auto space-y-8">
      {/* Navigation Header */}
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="neo-btn-sm bg-white text-[--color-brand-coal]">
          <ArrowLeft className="w-4 h-4" /> Kembali ke Beranda
        </button>
        <span className="font-mono font-bold text-xs sm:text-sm bg-[--color-brand-green]/25 border-2 border-[--color-brand-coal] px-3 py-1 rounded-full flex items-center gap-1.5 text-[--color-brand-coal]">
          <Terminal className="w-4 h-4 text-slate-800" /> Arena HOTS: Eksponen & Logaritma
        </span>
      </div>

      {currentStep === "intro" && (
        <div className="neo-card bg-slate-900 text-emerald-300 border-4 border-[--color-brand-coal] p-6 sm:p-10 space-y-6 shadow-[4px_4px_0px_0px_var(--color-brand-coal)]">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[--color-brand-pink] text-[--color-brand-coal] rounded-lg border-2 border-[--color-brand-coal]">
              <AlertTriangle className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h2 className="font-display font-black text-white text-2xl tracking-tight">
                MISI ANALIS DATA FINANSIAL & ALAM!
              </h2>
              <p className="text-xs font-mono text-emerald-400">STATUS OPERASI: TINGKAT TINGGI (HOTS LEVEL)</p>
            </div>
          </div>

          <div className="bg-slate-950 rounded-xl p-5 font-mono text-sm border border-emerald-800 space-y-4 text-emerald-200 leading-relaxed">
            <p>
              &gt; <span className="text-[--color-brand-yellow] font-bold">ALGE-BOT:</span> "Kawan! Eksponen dan logaritma bukan cuma coretan di kertas kelas. Sifat-sifat ini dipakai di seluruh dunia untuk menghitung pertumbuhan tabungan bank dan mengukur bencana gempa bumi!"
            </p>
            <p>
              &gt; Sebagai perwakilan analis kelas X, kamu diminta menjawab dua kasus paling menantang yang membutuhkan logika berpikir kritis.
            </p>
            <p>
              &gt; Hanya siswa dengan daya analisis tinggi <span className="text-[--color-brand-pink] font-bold">Fase E Eksponen & Logaritma</span> yang mampu memecahkan kode-kode ini secara akurat. Apakah kamu siap bertempur?
            </p>
          </div>

          <div className="flex justify-center pt-4">
            <button
              onClick={handleNext}
              className="neo-btn bg-[--color-brand-green] text-[--color-brand-coal] font-display font-black text-base sm:text-lg px-8 py-4 shadow-[4px_4px_0px_0px_var(--color-brand-coal)] hover:bg-opacity-90 flex items-center gap-2"
            >
              MULAI OPERASI ANALISIS! <Play className="w-5 h-5 fill-[--color-brand-coal]" />
            </button>
          </div>
        </div>
      )}

      {(currentStep === "q1" || currentStep === "q2") && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Question Column */}
          <div className="neo-card bg-white md:col-span-8 space-y-6">
            <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border-2 border-[--color-brand-coal]">
              <button
                onClick={onBack}
                className="text-slate-500 hover:text-slate-800 font-mono text-[11px] font-bold underline flex items-center gap-1 cursor-pointer transition-colors"
              >
                <ArrowLeft className="w-3 h-3" /> Kembali
              </button>
              <span className="font-mono font-black text-xs text-slate-500">
                {currentStep === "q1" ? "PERTANYAAN 1 DARI 2" : "PERTANYAAN 2 DARI 2"}
              </span>
              <span className="font-display font-extrabold text-xs text-rose-500 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
                ⚠️ SISTEM AKTIF
              </span>
            </div>

            <div>
              <h3 className="font-display font-black text-base sm:text-lg text-[--color-brand-coal] mb-4">
                {currentStep === "q1" ? q1Data.title : q2Data.title}
              </h3>
              <p className="font-sans font-bold text-slate-700 text-sm sm:text-base leading-relaxed">
                {currentStep === "q1" ? q1Data.question : q2Data.question}
              </p>
            </div>

            {/* Answer Options */}
            <div className="space-y-3">
              {(currentStep === "q1" ? q1Data.options : q2Data.options).map((opt, idx) => {
                const isSelected = selectedAns === idx;
                const isCorrect = idx === (currentStep === "q1" ? q1Data.correctIdx : q2Data.correctIdx);

                let optBtnStyle = "border-2 border-[--color-brand-coal] bg-white hover:bg-slate-50";
                if (selectedAns !== null) {
                  if (isCorrect) {
                    optBtnStyle = "bg-[--color-brand-green] text-[--color-brand-coal] border-3 border-[--color-brand-coal] font-black";
                  } else if (isSelected) {
                    optBtnStyle = "bg-[--color-brand-pink] text-white border-3 border-[--color-brand-coal] font-black";
                  } else {
                    optBtnStyle = "opacity-55 border-2 border-slate-200 cursor-not-allowed";
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={selectedAns !== null}
                    onClick={() => handleAnswerSubmit(idx)}
                    className={`w-full p-4 rounded-xl text-left font-mono font-bold text-xs sm:text-sm transition-all flex items-center justify-between cursor-pointer ${optBtnStyle}`}
                  >
                    <span>{String.fromCharCode(65 + idx)}. {opt}</span>
                    {selectedAns !== null && isCorrect && <span className="text-emerald-800 text-[11px] font-sans">BENAR ✔️</span>}
                  </button>
                );
              })}
            </div>

            {/* Feedback Message */}
            {feedback && (
              <div
                className={`p-4 rounded-xl border-2 border-[--color-brand-coal] font-sans font-semibold text-xs sm:text-sm animate-fade-in ${
                  feedbackType === "success" ? "bg-[--color-brand-green]/15 text-emerald-900" : "bg-[--color-brand-pink]/15 text-rose-900"
                }`}
              >
                {feedback}
              </div>
            )}

            {/* Next step controls */}
            {selectedAns !== null && feedbackType === "success" && (
              <div className="flex justify-end pt-2">
                <button
                  onClick={handleNext}
                  className="neo-btn bg-[--color-brand-yellow] text-[--color-brand-coal] text-sm font-display font-black"
                >
                  {currentStep === "q1" ? "Lanjut Tantangan 2" : "Selesaikan Arena"} ➔
                </button>
              </div>
            )}
          </div>

          {/* Side Helper Column (4 cols) */}
          <div className="md:col-span-4 space-y-4">
            {/* Mascot advice */}
            <div className="flex justify-center">
              <KarakterMaskot
                expression={selectedAns === null ? "thinking" : feedbackType === "success" ? "excited" : "sad"}
                bubbleText={
                  selectedAns === null
                    ? "Gunakan secarik kertas untuk coret-coret! Masalah HOTS membutuhkan ketelitian ekstra!"
                    : feedbackType === "success"
                    ? "KEREN! Analisamu setingkat profesor!"
                    : "Aduh, coba lagi kawan! Klik tombol bohlam di bawah jika butuh petunjuk!"
                }
                size="sm"
              />
            </div>

            {/* Hint Box */}
            <div className="neo-card bg-white p-4">
              <button
                onClick={() => setShowHint(!showHint)}
                className="w-full flex items-center justify-between font-display font-bold text-xs text-[--color-brand-coal] bg-slate-100 hover:bg-slate-200 p-2.5 rounded-lg border border-slate-300 transition-all cursor-pointer"
              >
                <span className="flex items-center gap-1.5"><Lightbulb className="w-4 h-4 text-yellow-500" /> BUTUH PETUNJUK?</span>
                <span>{showHint ? "Tutup" : "Buka"}</span>
              </button>
              {showHint && (
                <p className="mt-3 text-[11px] font-sans font-medium text-slate-500 leading-relaxed bg-yellow-50/50 p-2.5 rounded-lg border border-yellow-200 animate-fade-in">
                  {currentStep === "q1" ? q1Data.hint : q2Data.hint}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {currentStep === "victory" && (
        <div className="neo-card bg-white p-6 sm:p-10 max-w-xl mx-auto text-center space-y-6 animate-fade-in">
          <div className="w-20 h-20 bg-[--color-brand-yellow] border-4 border-[--color-brand-coal] rounded-full flex items-center justify-center text-4xl shadow-[3px_3px_0px_0px_var(--color-brand-coal)] mx-auto animate-bounce">
            🏆
          </div>
          <div className="space-y-2">
            <span className="text-[10px] font-mono font-black text-[--color-brand-pink] bg-[--color-brand-pink]/10 px-2 py-0.5 rounded border border-[--color-brand-pink]/20">
              OPERASI BERHASIL
            </span>
            <h2 className="font-display font-black text-2xl sm:text-3xl text-[--color-brand-coal]">
              PAKAR FINANSIAL & SEISMOLOGI!
            </h2>
            <p className="font-sans font-semibold text-slate-500 text-sm leading-relaxed">
              Selamat! Kamu sukses menuntaskan seluruh tantangan HOTS tingkat tinggi dengan menganalisis kalkulasi bunga majemuk tabungan dan logaritma Skala Richter! Kamu hebat!
            </p>
          </div>

          <div className="bg-emerald-50 p-4 rounded-xl border-2 border-dashed border-emerald-300 flex items-center gap-3 text-left">
            <ShieldCheck className="w-10 h-10 text-emerald-600 shrink-0" />
            <div>
              <p className="font-display font-bold text-sm text-emerald-800">Lencana Eksponen-Log Terbuka!</p>
              <p className="font-mono text-[10px] text-emerald-600">ID_ACHIEVEMENT: hots_champion</p>
            </div>
          </div>

          <button
            onClick={onBack}
            className="neo-btn bg-[--color-brand-green] text-[--color-brand-coal] font-display font-black w-full py-4 text-sm shadow-[3px_3px_0px_0px_var(--color-brand-coal)]"
          >
            KEMBALI KE BERANDA ➔
          </button>
        </div>
      )}
    </div>
  );
};
