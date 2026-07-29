import React, { useState } from "react";
import { KarakterMaskot } from "./KarakterMaskot";
import { ArrowLeft, BookOpen, Star, Sparkles, MessageCircle, Heart } from "lucide-react";

interface KktpRefleksiProps {
  onComplete: (understanding: number, confidence: number, feedbackText: string) => void;
  onBack: () => void;
}

export const KktpRefleksi: React.FC<KktpRefleksiProps> = ({ onComplete, onBack }) => {
  // Reflection states
  const [understanding, setUnderstanding] = useState<number>(3);
  const [confidence, setConfidence] = useState<number>(3);
  const [feedbackText, setFeedbackText] = useState<string>("");

  // Quiz states for Casual KKTP Assessment
  const [activeQuestion, setActiveQuestion] = useState<number>(0);
  const [selectedAns, setSelectedAns] = useState<number | null>(null);
  const [correctAnswersCount, setCorrectAnswersCount] = useState<number>(0);
  const [showAssessmentResult, setShowAssessmentResult] = useState<boolean>(false);
  const [step, setStep] = useState<"reflection" | "assessment" | "summary">("reflection");

  const KKTP_QUESTIONS = [
    {
      kktp: "KKTP 1: Sifat Eksponen Dasar",
      question: "Sederhanakan operasi eksponen berikut: a³ × a⁴ × a⁻²",
      options: [
        "a⁵",
        "a⁹",
        "a⁶",
        "a⁻¹²"
      ],
      correctIdx: 0, // a^5
      explanation: "Menurut Sifat 1 Perkalian Eksponen: aᵐ × aⁿ × aᵖ = a^(m+n+p). Maka, a³ × a⁴ × a⁻² = a^(3+4-2) = a⁵.",
    },
    {
      kktp: "KKTP 2: Penjumlahan Bentuk Akar",
      question: "Sederhanakan hasil operasi bentuk akar berikut: √20 + √45",
      options: [
        "√65",
        "2√5",
        "5√5",
        "5√2"
      ],
      correctIdx: 2, // 5√5
      explanation: "Sederhanakan masing-masing bentuk akar terlebih dahulu: √20 = √(4×5) = 2√5, dan √45 = √(9×5) = 3√5. Maka, 2√5 + 3√5 = 5√5.",
    },
    {
      kktp: "KKTP 3: Definisi Logaritma",
      question: "Tentukan nilai x yang memenuhi persamaan logaritma: ³log 27 = x",
      options: [
        "2",
        "3",
        "9",
        "27"
      ],
      correctIdx: 1, // 3
      explanation: "Definisi logaritma menyatakan bahwa ᵃlog b = x setara dengan aˣ = b. Di sini, ³log 27 = x berarti 3ˣ = 27. Karena 3³ = 27, maka x = 3.",
    },
  ];

  const handleNextQuestion = () => {
    if (selectedAns === KKTP_QUESTIONS[activeQuestion].correctIdx) {
      setCorrectAnswersCount(correctAnswersCount + 1);
    }
    setSelectedAns(null);

    if (activeQuestion + 1 < KKTP_QUESTIONS.length) {
      setActiveQuestion(activeQuestion + 1);
    } else {
      setShowAssessmentResult(true);
      setStep("summary");
    }
  };

  const handleSubmitAll = () => {
    onComplete(understanding, confidence, feedbackText);
  };

  const getKKTPLevel = () => {
    const finalScore = Math.round((correctAnswersCount / KKTP_QUESTIONS.length) * 100);
    if (finalScore >= 80) return { label: "SANGAT MAHIR 💎", bg: "bg-[--color-brand-green]/20 border-green-500 text-green-800" };
    if (finalScore >= 50) return { label: "BERKEMBANG 👍", bg: "bg-[--color-brand-yellow]/20 border-yellow-500 text-yellow-800" };
    return { label: "PERLU BIMBINGAN 🤝", bg: "bg-[--color-brand-pink]/20 border-pink-500 text-pink-800" };
  };

  return (
    <div className="p-4 sm:p-8 max-w-4xl mx-auto space-y-8">
      {/* Navigation Header */}
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="neo-btn-sm bg-white text-[--color-brand-coal]">
          <ArrowLeft className="w-4 h-4" /> Kembali ke Beranda
        </button>
        <span className="font-mono font-bold text-xs sm:text-sm bg-[--color-brand-pink]/25 border-2 border-[--color-brand-coal] px-3 py-1 rounded-full text-[--color-brand-coal]">
          Cek Kekuatan & Refleksi Belajar (KKTP)
        </span>
      </div>

      {/* Mascot Bubble */}
      <div className="flex justify-center md:justify-start">
        <KarakterMaskot
          expression="happy"
          bubbleText="Selamat! Kamu telah berada di babak akhir petualangan. Di sini, kita akan mengevaluasi hasil belajarmu dengan jujur agar bisa mengasah kemampuan matematikamu lebih tajam lagi!"
          size="md"
        />
      </div>

      {step === "reflection" && (
        <div className="neo-card bg-white space-y-8">
          <div className="border-b-2 border-slate-100 pb-4">
            <h3 className="font-display font-black text-2xl text-[--color-brand-coal] flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-[--color-brand-pink]" /> JURNAL REFLEKSI BELAJAR MANDIRI
            </h3>
            <p className="font-sans font-medium text-slate-500 text-xs sm:text-sm mt-1">
              Sebagai pelajar Kurikulum Merdeka yang aktif, mari evaluasi perasaan belajarmu hari ini.
            </p>
          </div>

          <div className="space-y-6">
            {/* Meter 1: Understanding */}
            <div className="space-y-3">
              <label className="block font-display font-extrabold text-slate-800 text-sm sm:text-base">
                1. Tingkat pemahaman saya tentang Sifat Eksponen & Operasi Akar (Misi 1):
              </label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((score) => (
                  <button
                    key={score}
                    type="button"
                    onClick={() => setUnderstanding(score)}
                    className={`flex-1 py-3 border-3 border-[--color-brand-coal] rounded-xl font-display font-black text-lg shadow-[2px_2px_0px_0px_var(--color-brand-coal)] transition-all flex items-center justify-center gap-1 cursor-pointer ${
                      understanding === score
                        ? "bg-[--color-brand-yellow] text-[--color-brand-coal] translate-y-[-2px]"
                        : "bg-white text-slate-400 hover:bg-slate-50"
                    }`}
                  >
                    <Star className={`w-5 h-5 ${understanding >= score ? "fill-yellow-500 text-yellow-600" : "text-slate-300"}`} />
                    {score}
                  </button>
                ))}
              </div>
              <div className="flex justify-between text-xs font-bold text-slate-400">
                <span>Belum Paham 🥺</span>
                <span>Sangat Paham! Angkat Jempol! 😎</span>
              </div>
            </div>

            {/* Meter 2: Confidence in log functions */}
            <div className="space-y-3">
              <label className="block font-display font-extrabold text-slate-800 text-sm sm:text-base">
                2. Tingkat kemantapan saya tentang Sifat Logaritma & Definisi Balikannya (Misi 2):
              </label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((score) => (
                  <button
                    key={score}
                    type="button"
                    onClick={() => setConfidence(score)}
                    className={`flex-1 py-3 border-3 border-[--color-brand-coal] rounded-xl font-display font-black text-lg shadow-[2px_2px_0px_0px_var(--color-brand-coal)] transition-all flex items-center justify-center gap-1 cursor-pointer ${
                      confidence === score
                        ? "bg-[--color-brand-pink] text-white translate-y-[-2px]"
                        : "bg-white text-slate-400 hover:bg-slate-50"
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${confidence >= score ? "fill-red-500 text-red-600" : "text-slate-300"}`} />
                    {score}
                  </button>
                ))}
              </div>
              <div className="flex justify-between text-xs font-bold text-slate-400">
                <span>Ragu-ragu 💔</span>
                <span>Sangat Percaya Diri! 🔥</span>
              </div>
            </div>

            {/* Qualitative Feedback */}
            <div className="space-y-3">
              <label className="block font-display font-extrabold text-slate-800 text-sm sm:text-base">
                3. Tuliskan satu hal baru yang paling berkesan dari petualangan belajarmu:
              </label>
              <textarea
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
                rows={3}
                placeholder="Misal: Saya sekarang tahu bagaimana menghitung sisa dosis obat dengan peluruhan eksponensial di Misi 1..."
                className="neo-input text-sm font-sans"
              />
            </div>
          </div>

          <div className="flex justify-end border-t-2 border-slate-100 pt-4">
            <button
              onClick={() => setStep("assessment")}
              className="neo-btn bg-[--color-brand-green] text-[--color-brand-coal] font-display font-black text-sm"
            >
              LANJUT ASESMEN KKTP ➔
            </button>
          </div>
        </div>
      )}

      {step === "assessment" && (
        <div className="neo-card bg-white p-6 sm:p-10 space-y-6">
          <div className="border-b-2 border-slate-100 pb-4">
            <h3 className="font-display font-black text-2xl text-[--color-brand-coal] flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-[--color-brand-yellow]" /> TES EVALUASI MANDIRI KRITERIA KETERCAPAIAN (KKTP)
            </h3>
            <p className="font-sans font-medium text-slate-500 text-xs sm:text-sm mt-1">
              Jawab pertanyaan evaluasi di bawah ini untuk menguji pemahaman konsep dasarmu secara cepat.
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-slate-50 p-4 sm:p-6 rounded-xl border-2 border-[--color-brand-coal]">
              <span className="font-mono text-xs font-bold text-slate-400 block mb-2 uppercase">
                {KKTP_QUESTIONS[activeQuestion].kktp}
              </span>
              <p className="font-sans font-extrabold text-slate-800 text-sm sm:text-base leading-relaxed">
                {KKTP_QUESTIONS[activeQuestion].question}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {KKTP_QUESTIONS[activeQuestion].options.map((opt, idx) => {
                const isSelected = selectedAns === idx;
                const isCorrect = idx === KKTP_QUESTIONS[activeQuestion].correctIdx;

                let optStyle = "border-2 border-[--color-brand-coal] hover:bg-slate-50";
                if (selectedAns !== null) {
                  if (isCorrect) {
                    optStyle = "bg-[--color-brand-green] text-[--color-brand-coal] border-3 border-[--color-brand-coal] font-black";
                  } else if (isSelected) {
                    optStyle = "bg-[--color-brand-pink] text-white border-3 border-[--color-brand-coal] font-black";
                  } else {
                    optStyle = "opacity-50 border-2 border-slate-200 cursor-not-allowed";
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={selectedAns !== null}
                    onClick={() => setSelectedAns(idx)}
                    className={`p-4 rounded-xl text-left font-mono font-bold text-xs sm:text-sm transition-all cursor-pointer flex justify-between items-center ${optStyle}`}
                  >
                    <span>{String.fromCharCode(65 + idx)}. {opt}</span>
                    {selectedAns !== null && isCorrect && <span className="text-emerald-800 text-xs">Sesuai ✔️</span>}
                  </button>
                );
              })}
            </div>

            {selectedAns !== null && (
              <div className="p-4 bg-yellow-50/50 border-2 border-dashed border-yellow-300 rounded-xl space-y-2 animate-fade-in">
                <p className="text-xs sm:text-sm font-sans font-semibold text-slate-700 leading-relaxed">
                  💡 <strong>Kunci Pembahasan:</strong> {KKTP_QUESTIONS[activeQuestion].explanation}
                </p>
                <div className="flex justify-end pt-2">
                  <button
                    onClick={handleNextQuestion}
                    className="neo-btn bg-[--color-brand-yellow] text-[--color-brand-coal] text-xs font-display font-black"
                  >
                    {activeQuestion + 1 < KKTP_QUESTIONS.length ? "Pertanyaan Berikutnya" : "Lihat Hasil Asesmen"} ➔
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {step === "summary" && showAssessmentResult && (
        <div className="neo-card bg-white p-6 sm:p-10 max-w-xl mx-auto text-center space-y-6 animate-fade-in">
          <div className="w-20 h-20 bg-[--color-brand-pink] border-4 border-[--color-brand-coal] rounded-full flex items-center justify-center text-3xl shadow-[3px_3px_0px_0px_var(--color-brand-coal)] mx-auto animate-bounce">
            🎯
          </div>

          <div className="space-y-2">
            <span className="text-[10px] font-mono font-black text-[--color-brand-pink] bg-[--color-brand-pink]/10 px-2 py-0.5 rounded border border-[--color-brand-pink]/20 uppercase">
              STATUS KRITERIA KETERCAPAIAN (KKTP)
            </span>
            <h2 className="font-display font-black text-2xl sm:text-3xl text-[--color-brand-coal]">
              {getKKTPLevel().label}
            </h2>
            <p className="font-sans font-semibold text-slate-500 text-sm leading-relaxed">
              Kamu berhasil menjawab dengan benar sebanyak <strong>{correctAnswersCount} dari {KKTP_QUESTIONS.length}</strong> kriteria penilaian pembelajaran Fase E Matematika.
            </p>
          </div>

          <div className={`p-4 rounded-xl border-3 border-[--color-brand-coal] text-left font-sans text-xs sm:text-sm leading-relaxed ${getKKTPLevel().bg}`}>
            <p className="font-bold mb-1">Catatan Ketercapaian:</p>
            {correctAnswersCount === KKTP_QUESTIONS.length ? (
              <span>Luar biasa! Kamu telah melampaui kriteria ketuntasan tujuan pembelajaran secara optimal. Siap untuk level matematika berikutnya!</span>
            ) : correctAnswersCount >= 2 ? (
              <span>Kerja bagus! Ketercapaianmu sudah berkembang dengan stabil. Sempurnakan dengan rajin mengulangi sifat-sifat yang masih keliru.</span>
            ) : (
              <span>Pembelajaranmu memerlukan bimbingan tambahan dan pengulangan dari Alge-Bot. Silakan ulangi materi di Misi 1 & Misi 2 ya!</span>
            )}
          </div>

          <div className="border-t border-slate-100 pt-4 flex gap-4">
            <button
              onClick={() => {
                setStep("reflection");
                setCorrectAnswersCount(0);
                setActiveQuestion(0);
                setSelectedAns(null);
                setShowAssessmentResult(false);
              }}
              className="neo-btn-sm bg-white text-slate-500 font-bold text-xs flex-1"
            >
              Ulang Tes
            </button>
            <button
              onClick={handleSubmitAll}
              className="neo-btn-sm bg-[--color-brand-green] text-[--color-brand-coal] font-display font-black text-xs flex-1"
            >
              Kirim Jurnal & Selesai!
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
