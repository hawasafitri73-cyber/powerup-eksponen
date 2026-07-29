import React, { useState } from "react";
import { KarakterMaskot } from "./KarakterMaskot";
import { ArrowLeft, ArrowRight, Sparkles, RefreshCw, Layers, Calculator, HelpCircle, BookOpen, Lightbulb } from "lucide-react";

interface MisiDuaProps {
  onComplete: () => void;
  onBack: () => void;
}

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  hint: string;
  explanation: string;
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Ubah bentuk eksponen 2⁵ = 32 ke bentuk logaritma sesuai definisi (Hlm 24)!",
    options: [
      "²log 32 = 5",
      "⁵log 32 = 2",
      "²log 5 = 32",
      "³²log 2 = 5"
    ],
    correctIndex: 0,
    hint: "Ingat definisi utama: aᶜ = b ⟺ ᵃlog b = c. Di sini basis a = 2, hasil b = 32, pangkat c = 5.",
    explanation: "Tepat sekali! Berdasarkan definisi, 2⁵ = 32 secara ekuivalen ditulis sebagai ²log 32 = 5."
  },
  {
    id: 2,
    question: "Sederhanakan nilai dari ²log 16 + ²log 4 menggunakan Sifat Perkalian Logaritma (Hlm 26)!",
    options: [
      "²log 20",
      "²log 64",
      "²log 8",
      "²log 12"
    ],
    correctIndex: 1,
    hint: "Sifat 3: ᵃlog b + ᵃlog c = ᵃlog(b × c). Kalikan kedua numerusnya: 16 × 4.",
    explanation: "Hebat! Sesuai Sifat 3, ²log 16 + ²log 4 = ²log(16 × 4) = ²log 64. Nilai ²log 64 sendiri adalah 6 karena 2⁶ = 64."
  },
  {
    id: 3,
    question: "Diketahui ²log 3 = a dan ²log 5 = b. Berapakah nilai dari ²log 45 (Latihan 1.6 Hlm 28)?",
    options: [
      "a + b",
      "a + 2b",
      "2a + b",
      "2a + 2b"
    ],
    correctIndex: 2,
    hint: "Faktorkan numerus 45 menjadi 9 × 5 = 3² × 5. Lalu pecah menggunakan sifat perkalian dan pangkat logaritma.",
    explanation: "Sempurna! ²log 45 = ²log(3² × 5) = ²log(3²) + ²log 5 = 2 × ²log 3 + ²log 5 = 2a + b."
  },
  {
    id: 4,
    question: "Hitunglah nilai dari ²log 25 × ⁵log 3 × ³log 8 menggunakan Sifat Perkalian Berantai (Hlm 27)!",
    options: [
      "2",
      "3",
      "6",
      "8"
    ],
    correctIndex: 2,
    hint: "Sederhanakan ²log 25 menjadi ²log(5²) = 2 × ²log 5... Sambungkan mata rantai logaritma.",
    explanation: "Luar biasa! ²log 25 × ⁵log 3 × ³log 8 = ²log(5²) × ⁵log 3 × ³log 8 = 2 × (⁵log 3 × ³log 8) × ²log 5 = 2 × ²log 8 = 2 × 3 = 6."
  },
  {
    id: 5,
    question: "Kekuatan gempa bumi (Skala Richter) dirumuskan R = log(I / I₀) (HOTS Hlm 28). Jika gempa bumi memiliki intensitas I = 1.000.000 × I₀, berapakah kekuatannya dalam Skala Richter?",
    options: [
      "4 Skala Richter",
      "5 Skala Richter",
      "6 Skala Richter",
      "7 Skala Richter"
    ],
    correctIndex: 2,
    hint: "Substitusikan I ke rumus: R = log(1.000.000 × I₀ / I₀) = log(1.000.000). Hitung pangkat dari 10.",
    explanation: "Sangat jitu! R = log(1.000.000) = log(10⁶) = 6 Skala Richter."
  }
];

export const MisiDua: React.FC<MisiDuaProps> = ({ onComplete, onBack }) => {
  const [activeTab, setActiveTab] = useState<"materi" | "calculator" | "game" | "challenge">("materi");
  const [materiMode, setMateriMode] = useState<"interactive" | "buku">("interactive");
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});

  const toggleSolution = (key: string) => {
    setOpenSolutions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Interactive Material States
  const [selectedSifat, setSelectedSifat] = useState<string>("l1");
  const [materiA, setMateriA] = useState<number>(2);
  const [materiB, setMateriB] = useState<number>(8);
  const [materiC, setMateriC] = useState<number>(4);
  const [materiN, setMateriN] = useState<number>(3);
  const [materiM, setMateriM] = useState<number>(2);

  // Logarithm Calculator States
  const [base, setBase] = useState<number>(2); // default basis 2
  const [numerus, setNumerus] = useState<number>(8); // default numerus 8
  const [customNumerus, setCustomNumerus] = useState<string>("8");

  // Game Matching state
  const [selectedCond, setSelectedCond] = useState<string | null>(null);
  const [selectedEq, setSelectedEq] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [matchMessage, setMatchMessage] = useState<string>("");

  // Quiz Challenge states
  const [currentQuestion, setCurrentQuestion] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  // Book Exponential-Logarithm matching cards (PDF Page 24-25)
  const EXP_CARDS = [
    {
      id: "C1",
      text: "Bentuk Eksponen: 2³ = 8",
      matchId: "E1"
    },
    {
      id: "C2",
      text: "Bentuk Eksponen: 3⁴ = 81",
      matchId: "E2"
    },
    {
      id: "C3",
      text: "Bentuk Eksponen: 5⁻² = 1/25",
      matchId: "E3"
    },
    {
      id: "C4",
      text: "Bentuk Eksponen: 10² = 100",
      matchId: "E4"
    }
  ];

  const LOG_CARDS = [
    { id: "E1", text: "Bentuk Logaritma: ²log 8 = 3", matchId: "C1" },
    { id: "E2", text: "Bentuk Logaritma: ³log 81 = 4", matchId: "C2" },
    { id: "E3", text: "Bentuk Logaritma: ⁵log(1/25) = -2", matchId: "C3" },
    { id: "E4", text: "Bentuk Logaritma: log 100 = 2", matchId: "C4" }
  ];

  const handleCondClick = (id: string) => {
    if (matchedIds.includes(id)) return;
    setSelectedCond(id);
    if (selectedEq) {
      checkMatch(id, selectedEq);
    }
  };

  const handleEqClick = (id: string) => {
    const matchedCondId = LOG_CARDS.find((e) => e.id === id)?.matchId;
    if (matchedCondId && matchedIds.includes(matchedCondId)) return;
    setSelectedEq(id);
    if (selectedCond) {
      checkMatch(selectedCond, id);
    }
  };

  const checkMatch = (condId: string, eqId: string) => {
    const condCard = EXP_CARDS.find((c) => c.id === condId);
    if (condCard && condCard.matchId === eqId) {
      const newMatched = [...matchedIds, condId];
      setMatchedIds(newMatched);
      setMatchMessage("Luar biasa! Pasangan COCOK! ⚡");
      setSelectedCond(null);
      setSelectedEq(null);

      if (newMatched.length === EXP_CARDS.length) {
        setMatchMessage("Sempurna! Semua bentuk Eksponen & Logaritma berhasil dicocokkan!");
      }
    } else {
      setMatchMessage("Aduh, pasangannya kurang tepat! Ingat definisi: aᶜ = b ⟺ ᵃlog b = c. Coba hitung lagi! 💔");
      setSelectedCond(null);
      setSelectedEq(null);
    }
  };

  const handleResetGame = () => {
    setMatchedIds([]);
    setSelectedCond(null);
    setSelectedEq(null);
    setMatchMessage("");
  };

  // Quiz submission logic
  const handleOptionClick = (idx: number) => {
    if (showExplanation) return;
    setSelectedOption(idx);
    setShowExplanation(true);
    if (idx === QUIZ_QUESTIONS[currentQuestion].correctIndex) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedOption(null);
    setShowExplanation(false);
    if (currentQuestion + 1 < QUIZ_QUESTIONS.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setQuizFinished(true);
      onComplete(); // Unlock achievement "quad_func_wizard"
    }
  };

  const handleResetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setShowExplanation(false);
    setScore(0);
    setQuizFinished(false);
  };

  // Math calculation for log value
  const calculatedLogVal = Math.log(numerus) / Math.log(base);

  const getSifatExplanation = () => {
    return (
      <div className="font-mono text-xs text-slate-700 space-y-2">
        <p>&bull; <strong>Sifat Perkalian:</strong> ᵃlog({numerus} &times; 2) = ᵃlog {numerus} + ᵃlog 2</p>
        <p>&bull; <strong>Sifat Pembagian:</strong> ᵃlog({numerus} / 2) = ᵃlog {numerus} - ᵃlog 2</p>
        <p>&bull; <strong>Sifat Perpangkatan:</strong> ᵃlog({numerus}²) = 2 &times; ᵃlog {numerus}</p>
      </div>
    );
  };

  return (
    <div className="p-4 sm:p-8 max-w-5xl mx-auto space-y-8">
      {/* Navigation Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <button onClick={onBack} className="neo-btn-sm bg-white text-[--color-brand-coal] shrink-0">
          <ArrowLeft className="w-4 h-4" /> Kembali ke Menu
        </button>
        <span className="font-mono font-bold text-xs sm:text-sm bg-[--color-brand-pink]/20 border-2 border-[--color-brand-coal] px-3 py-1 rounded-full text-[--color-brand-coal]">
          Misi 2: Logaritma (Definisi & Sifat Lengkap)
        </span>
      </div>

      {/* Mascot Dialog */}
      <div className="flex justify-center md:justify-start">
        <KarakterMaskot
          expression={activeTab === "challenge" ? "excited" : "thinking"}
          bubbleText={
            activeTab === "materi"
              ? "Di tab Rangkuman ini, pelajari 10 Sifat Logaritma dan tonton simulasi numeriknya secara interaktif! Ada juga soal cerita dunia nyata lho!"
              : activeTab === "calculator"
              ? "Gunakan kalkulator ini untuk bereksperimen dengan mengubah nilai Basis dan Numerus! Lihat hubungan timbal baliknya dengan pangkat!"
              : activeTab === "game"
              ? "Ayo bermain game pencocokan bentuk eksponen dan logaritma untuk memperkuat daya refleks logaritma dasarmu!"
              : "Buktikan kemampuan analisis logaritma-mu! Selesaikan Tantangan Kuis Logaritma ini untuk membuka piala Lencana Penyihir Logaritma!"
          }
          size="md"
        />
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-4 gap-1 border-b-4 border-[--color-brand-coal] pb-2 overflow-x-auto scrollbar-none">
        <button
          onClick={() => setActiveTab("materi")}
          className={`py-2 sm:py-3 font-display font-extrabold text-xs sm:text-sm rounded-t-xl transition-all cursor-pointer shrink-0 ${
            activeTab === "materi"
              ? "bg-[--color-brand-blue] text-[--color-brand-coal] border-x-4 border-t-4 border-[--color-brand-coal] translate-y-[2px] z-10"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          📚 Rangkuman Buku
        </button>
        <button
          onClick={() => setActiveTab("calculator")}
          className={`py-2 sm:py-3 font-display font-extrabold text-xs sm:text-sm rounded-t-xl transition-all cursor-pointer shrink-0 ${
            activeTab === "calculator"
              ? "bg-[--color-brand-pink] text-[--color-brand-coal] border-x-4 border-t-4 border-[--color-brand-coal] translate-y-[2px] z-10"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          🧮 Kalkulator Eksplorasi
        </button>
        <button
          onClick={() => setActiveTab("game")}
          className={`py-2 sm:py-3 font-display font-extrabold text-xs sm:text-sm rounded-t-xl transition-all cursor-pointer shrink-0 ${
            activeTab === "game"
              ? "bg-[--color-brand-orange] text-[--color-brand-coal] border-x-4 border-t-4 border-[--color-brand-coal] translate-y-[2px] z-10"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          🧩 Game Pasangan
        </button>
        <button
          onClick={() => setActiveTab("challenge")}
          className={`py-2 sm:py-3 font-display font-extrabold text-xs sm:text-sm rounded-t-xl transition-all cursor-pointer shrink-0 ${
            activeTab === "challenge"
              ? "bg-[--color-brand-yellow] text-[--color-brand-coal] border-x-4 border-t-4 border-[--color-brand-coal] translate-y-[2px] z-10"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          ⚡ Tantangan Kuis
        </button>
      </div>

      {/* TAB 1: MATERI & SIFAT EXPLORER */}
      {activeTab === "materi" && (
        <div className="space-y-6 w-full animate-fade-in">
          {/* Segmented Control */}
          <div className="flex bg-slate-100 p-1.5 rounded-2xl border-2 border-[--color-brand-coal] max-w-xl mx-auto shadow-[2px_2px_0px_0px_var(--color-brand-coal)]">
            <button
              onClick={() => setMateriMode("interactive")}
              className={`flex-1 py-2.5 text-xs font-black rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer ${
                materiMode === "interactive"
                  ? "bg-[--color-brand-blue] border-2 border-[--color-brand-coal] text-[--color-brand-coal] shadow-[1px_1px_0px_0px_var(--color-brand-coal)]"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              🛠️ Simulasi Sifat Log
            </button>
            <button
              onClick={() => setMateriMode("buku")}
              className={`flex-1 py-2.5 text-xs font-black rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer ${
                materiMode === "buku"
                  ? "bg-[--color-brand-pink] border-2 border-[--color-brand-coal] text-[--color-brand-coal] shadow-[1px_1px_0px_0px_var(--color-brand-coal)]"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              📖 Buku Paket & Latihan Soal
            </button>
          </div>

          {materiMode === "interactive" ? (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              {/* Left Column: List (4 cols) */}
              <div className="md:col-span-4 space-y-2">
                <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider mb-2">PILIH SIFAT & MATERI LOG:</span>
            <div className="flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-2 md:pb-0 scrollbar-none">
              {[
                { id: "l1", label: "Sifat 1: Basis Sama", icon: "🔑", formula: "ᵃlog a = 1" },
                { id: "l2", label: "Sifat 2: Numerus Satu", icon: "⭕", formula: "ᵃlog 1 = 0" },
                { id: "l3", label: "Sifat 3: Perkalian", icon: "⭐", formula: "ᵃlog(b·c) = ᵃlog b + ᵃlog c" },
                { id: "l4", label: "Sifat 4: Pembagian", icon: "➕", formula: "ᵃlog(b/c) = ᵃlog b - ᵃlog c" },
                { id: "l5", label: "Sifat 5: Pangkat Numerus", icon: "⚡", formula: "ᵃlog bⁿ = n · ᵃlog b" },
                { id: "l6", label: "Sifat 6: Ubah Basis", icon: "🌀", formula: "ᵃlog b = ᶜlog b / ᶜlog a" },
                { id: "l7", label: "Sifat 7: Kebalikan", icon: "❄️", formula: "ᵃlog b = 1 / ᵇlog a" },
                { id: "l8", label: "Sifat 8: Pangkat Basis & Num", icon: "📐", formula: "ᵃᵐlog bⁿ = (n/m)·ᵃlog b" },
                { id: "l9", label: "Sifat 9: Perkalian Berantai", icon: "🔗", formula: "ᵃlog b · ᵇlog c = ᵃlog c" },
                { id: "l10", label: "Sifat 10: Eksponen Log", icon: "🔥", formula: "a^(ᵃlog b) = b" },
                { id: "cerita", label: "Soal Cerita Logaritma", icon: "📖", formula: "Skala Richter, pH, Desibel" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedSifat(item.id)}
                  className={`w-48 md:w-full p-3 rounded-xl border-2 text-left font-sans text-xs sm:text-sm font-bold transition-all cursor-pointer shrink-0 flex flex-col justify-between ${
                    selectedSifat === item.id
                      ? "bg-[--color-brand-blue] text-[--color-brand-coal] border-4 border-[--color-brand-coal] shadow-[2px_2px_0px_0px_var(--color-brand-coal)] translate-y-[-1px]"
                      : "bg-white hover:bg-slate-50 border-[--color-brand-coal] shadow-[1px_1px_0px_0px_var(--color-brand-coal)]"
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <span>{item.icon}</span>
                    <span className="truncate">{item.label}</span>
                  </div>
                  <span className="font-mono text-[10px] text-slate-500 mt-1 block font-bold">{item.formula}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Detailed Explorer Content (8 cols) */}
          <div className="md:col-span-8 space-y-6">
            <div className="neo-card bg-white p-6 sm:p-8 space-y-6">
              {/* Render Sifat 1 */}
              {selectedSifat === "l1" && (
                <div className="space-y-4">
                  <div className="border-b-4 border-[--color-brand-coal] pb-3">
                    <span className="text-[10px] font-bold text-[--color-brand-pink] uppercase tracking-wider block">Sifat 1: Basis Sama dengan Numerus</span>
                    <h4 className="font-display font-black text-xl sm:text-2xl text-[--color-brand-coal] mt-1">
                      ᵃlog a = 1
                    </h4>
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Logaritma suatu bilangan dengan <strong>basis yang bernilai sama dengan numerusnya</strong> selalu bernilai <strong>1</strong>. Hal ini karena bilangan apa pun yang berpangkat 1 hasilnya tetap bilangan itu sendiri (a¹ = a).
                  </p>
                  
                  {/* Textbook Example */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase mb-1">CONTOH SOAL BUKU PAKET (Hlm 26):</span>
                    <p className="font-sans font-bold text-slate-800 text-xs sm:text-sm">
                      Tentukan nilai dari ²log 2 dan ¹⁰log 10!
                    </p>
                    <p className="font-mono text-xs text-emerald-700 mt-2 bg-white p-2.5 rounded border border-slate-100">
                      Pembahasan: Sesuai Sifat 1, ²log 2 = 1 (karena 2¹ = 2) dan ¹⁰log 10 = 1 (karena 10¹ = 10).
                    </p>
                  </div>

                  {/* Interactive Demonstrator */}
                  <div className="bg-[--color-brand-yellow]/10 border-2 border-[--color-brand-coal] rounded-xl p-4 space-y-3">
                    <span className="text-[10px] font-mono font-bold text-[--color-brand-coal] block uppercase">📐 UJI COBA INTERAKTIF SIFAT 1:</span>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Nilai Basis & Numerus (a):</label>
                      <input type="number" value={materiA} onChange={(e) => setMateriA(Math.max(2, Number(e.target.value)))} className="w-32 px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" min="2" />
                    </div>
                    <div className="bg-slate-900 text-yellow-300 p-3 rounded font-mono text-xs space-y-1 border border-slate-950">
                      <p className="text-white font-bold">&gt; Pembuktian Definisi:</p>
                      <p><sup>{materiA}</sup>log({materiA}) = x &hArr; {materiA}<sup>x</sup> = {materiA}</p>
                      <p className="text-emerald-400 font-bold">Maka x = 1</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Render Sifat 2 */}
              {selectedSifat === "l2" && (
                <div className="space-y-4">
                  <div className="border-b-4 border-[--color-brand-coal] pb-3">
                    <span className="text-[10px] font-bold text-[--color-brand-pink] uppercase tracking-wider block">Sifat 2: Numerus Bernilai Satu</span>
                    <h4 className="font-display font-black text-xl sm:text-2xl text-[--color-brand-coal] mt-1">
                      ᵃlog 1 = 0
                    </h4>
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Logaritma dari angka <strong>1</strong> dengan basis positif berapa pun (a ≠ 1) selalu bernilai <strong>0</strong>. Hal ini ekuivalen dengan aturan perpangkatan bahwa a⁰ = 1.
                  </p>
                  
                  {/* Textbook Example */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase mb-1">CONTOH SOAL BUKU PAKET (Hlm 26):</span>
                    <p className="font-sans font-bold text-slate-800 text-xs sm:text-sm">
                      Berapakah nilai dari ⁵log 1?
                    </p>
                    <p className="font-mono text-xs text-emerald-700 mt-2 bg-white p-2.5 rounded border border-slate-100">
                      Pembahasan: Sesuai Sifat 2, untuk basis berapa pun, log 1 hasilnya adalah 0. Maka ⁵log 1 = 0 (karena 5⁰ = 1).
                    </p>
                  </div>

                  {/* Interactive Demonstrator */}
                  <div className="bg-[--color-brand-yellow]/10 border-2 border-[--color-brand-coal] rounded-xl p-4 space-y-3">
                    <span className="text-[10px] font-mono font-bold text-[--color-brand-coal] block uppercase">📐 UJI COBA INTERAKTIF SIFAT 2:</span>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Basis (a):</label>
                      <input type="number" value={materiA} onChange={(e) => setMateriA(Math.max(2, Number(e.target.value)))} className="w-32 px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" min="2" />
                    </div>
                    <div className="bg-slate-900 text-yellow-300 p-3 rounded font-mono text-xs space-y-1 border border-slate-950">
                      <p className="text-white font-bold">&gt; Pembuktian Definisi:</p>
                      <p><sup>{materiA}</sup>log(1) = x &hArr; {materiA}<sup>x</sup> = 1</p>
                      <p className="text-emerald-400 font-bold">Maka x = 0 (karena {materiA}⁰ = 1)</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Render Sifat 3 */}
              {selectedSifat === "l3" && (
                <div className="space-y-4">
                  <div className="border-b-4 border-[--color-brand-coal] pb-3">
                    <span className="text-[10px] font-bold text-[--color-brand-pink] uppercase tracking-wider block">Sifat 3: Sifat Perkalian Logaritma</span>
                    <h4 className="font-display font-black text-xl sm:text-2xl text-[--color-brand-coal] mt-1">
                      ᵃlog(b &middot; c) = ᵃlog b + ᵃlog c
                    </h4>
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Logaritma dari hasil kali dua bilangan (<em>b</em> dan <em>c</em>) ekuivalen dengan <strong>penjumlahan logaritma masing-masing bilangan</strong> dengan basis yang sama.
                  </p>
                  
                  {/* Textbook Example */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase mb-1">CONTOH SOAL BUKU PAKET (Hlm 26):</span>
                    <p className="font-sans font-bold text-slate-800 text-xs sm:text-sm">
                      Sederhanakan bentuk berikut: ²log 4 + ²log 8
                    </p>
                    <div className="font-mono text-xs text-emerald-700 mt-2 space-y-1 bg-white p-2.5 rounded border border-slate-100">
                      <p>Langkah 1: Hubungkan dengan Sifat 3 karena basis sama (a = 2).</p>
                      <p>Langkah 2: ²log 4 + ²log 8 = ²log(4 &times; 8) = ²log 32</p>
                      <p>Langkah 3: Hitung hasilnya: ²log 32 = 5 (karena 2⁵ = 32).</p>
                    </div>
                  </div>

                  {/* Interactive Demonstrator */}
                  <div className="bg-[--color-brand-yellow]/10 border-2 border-[--color-brand-coal] rounded-xl p-4 space-y-3">
                    <span className="text-[10px] font-mono font-bold text-[--color-brand-coal] block uppercase">📐 UJI COBA INTERAKTIF SIFAT 3:</span>
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Basis a:</label>
                        <input type="number" value={materiA} onChange={(e) => setMateriA(Math.max(2, Number(e.target.value)))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" min="2" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Numerus b:</label>
                        <input type="number" value={materiB} onChange={(e) => setMateriB(Math.max(1, Number(e.target.value)))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" min="1" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Numerus c:</label>
                        <input type="number" value={materiC} onChange={(e) => setMateriC(Math.max(1, Number(e.target.value)))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" min="1" />
                      </div>
                    </div>
                    <div className="bg-slate-900 text-yellow-300 p-3 rounded font-mono text-xs space-y-1 border border-slate-950">
                      <p className="text-white font-bold">&gt; Proses Sifat 3:</p>
                      <p><sup>{materiA}</sup>log({materiB} &times; {materiC}) = <sup>{materiA}</sup>log({materiB}) + <sup>{materiA}</sup>log({materiC})</p>
                      <p>= <sup>{materiA}</sup>log({materiB * materiC})</p>
                      <p className="text-emerald-400 font-bold">&asymp; {(Math.log(materiB * materiC) / Math.log(materiA)).toFixed(4)}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Render Sifat 4 */}
              {selectedSifat === "l4" && (
                <div className="space-y-4">
                  <div className="border-b-4 border-[--color-brand-coal] pb-3">
                    <span className="text-[10px] font-bold text-[--color-brand-pink] uppercase tracking-wider block">Sifat 4: Sifat Pembagian Logaritma</span>
                    <h4 className="font-display font-black text-xl sm:text-2xl text-[--color-brand-coal] mt-1">
                      ᵃlog(b / c) = ᵃlog b - ᵃlog c
                    </h4>
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Logaritma dari hasil bagi/pecahan dua bilangan (<em>b/c</em>) ekuivalen dengan <strong>selisih logaritma pembilang dikurangi penyebutnya</strong> dengan basis sama.
                  </p>
                  
                  {/* Textbook Example */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase mb-1">CONTOH SOAL BUKU PAKET (Hlm 26):</span>
                    <p className="font-sans font-bold text-slate-800 text-xs sm:text-sm">
                      Sederhanakan bentuk berikut: ³log 27 - ³log 9
                    </p>
                    <div className="font-mono text-xs text-emerald-700 mt-2 space-y-1 bg-white p-2.5 rounded border border-slate-100">
                      <p>Langkah 1: Sesuai Sifat 4: ³log 27 - ³log 9 = ³log(27 / 9)</p>
                      <p>Langkah 2: ³log(3)</p>
                      <p>Langkah 3: Hitung hasilnya: ³log 3 = 1 (karena 3¹ = 3).</p>
                    </div>
                  </div>

                  {/* Interactive Demonstrator */}
                  <div className="bg-[--color-brand-yellow]/10 border-2 border-[--color-brand-coal] rounded-xl p-4 space-y-3">
                    <span className="text-[10px] font-mono font-bold text-[--color-brand-coal] block uppercase">📐 UJI COBA INTERAKTIF SIFAT 4:</span>
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Basis a:</label>
                        <input type="number" value={materiA} onChange={(e) => setMateriA(Math.max(2, Number(e.target.value)))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" min="2" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Numerus b:</label>
                        <input type="number" value={materiB} onChange={(e) => setMateriB(Math.max(1, Number(e.target.value)))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" min="1" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Numerus c:</label>
                        <input type="number" value={materiC === 0 ? 1 : materiC} onChange={(e) => setMateriC(Math.max(1, Number(e.target.value)))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" min="1" />
                      </div>
                    </div>
                    <div className="bg-slate-900 text-yellow-300 p-3 rounded font-mono text-xs space-y-1 border border-slate-950">
                      <p className="text-white font-bold">&gt; Proses Sifat 4:</p>
                      <p><sup>{materiA}</sup>log({materiB} / {materiC}) = <sup>{materiA}</sup>log({materiB}) - <sup>{materiA}</sup>log({materiC})</p>
                      <p>= <sup>{materiA}</sup>log({(materiB / materiC).toFixed(3)})</p>
                      <p className="text-emerald-400 font-bold">&asymp; {(Math.log(materiB / materiC) / Math.log(materiA)).toFixed(4)}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Render Sifat 5 */}
              {selectedSifat === "l5" && (
                <div className="space-y-4">
                  <div className="border-b-4 border-[--color-brand-coal] pb-3">
                    <span className="text-[10px] font-bold text-[--color-brand-pink] uppercase tracking-wider block">Sifat 5: Pangkat dari Numerus</span>
                    <h4 className="font-display font-black text-xl sm:text-2xl text-[--color-brand-coal] mt-1">
                      ᵃlog bⁿ = n &middot; ᵃlog b
                    </h4>
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Jika numerus logaritma memiliki pangkat (<em>n</em>), maka pangkat tersebut dapat **dipindahkan ke depan** sebagai faktor pengali utama logaritma tersebut.
                  </p>
                  
                  {/* Textbook Example */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase mb-1">CONTOH SOAL BUKU PAKET (Hlm 26):</span>
                    <p className="font-sans font-bold text-slate-800 text-xs sm:text-sm">
                      Sederhanakan nilai dari ²log 8³!
                    </p>
                    <div className="font-mono text-xs text-emerald-700 mt-2 space-y-1 bg-white p-2.5 rounded border border-slate-100">
                      <p>Langkah 1: Gunakan Sifat 5 dengan memindahkan pangkat 3 ke depan.</p>
                      <p>Langkah 2: ²log 8³ = 3 &times; ²log 8</p>
                      <p>Langkah 3: Hitung log dasar: 3 &times; 3 = 9 (karena ²log 8 = 3).</p>
                    </div>
                  </div>

                  {/* Interactive Demonstrator */}
                  <div className="bg-[--color-brand-yellow]/10 border-2 border-[--color-brand-coal] rounded-xl p-4 space-y-3">
                    <span className="text-[10px] font-mono font-bold text-[--color-brand-coal] block uppercase">📐 UJI COBA INTERAKTIF SIFAT 5:</span>
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Basis a:</label>
                        <input type="number" value={materiA} onChange={(e) => setMateriA(Math.max(2, Number(e.target.value)))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" min="2" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Numerus b:</label>
                        <input type="number" value={materiB} onChange={(e) => setMateriB(Math.max(1, Number(e.target.value)))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" min="1" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Pangkat n:</label>
                        <input type="number" value={materiN} onChange={(e) => setMateriN(Number(e.target.value))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" />
                      </div>
                    </div>
                    <div className="bg-slate-900 text-yellow-300 p-3 rounded font-mono text-xs space-y-1 border border-slate-950">
                      <p className="text-white font-bold">&gt; Proses Sifat 5:</p>
                      <p><sup>{materiA}</sup>log({materiB}<sup>{materiN}</sup>) = {materiN} &times; <sup>{materiA}</sup>log({materiB})</p>
                      <p>= {materiN} &times; {(Math.log(materiB) / Math.log(materiA)).toFixed(4)}</p>
                      <p className="text-emerald-400 font-bold">&asymp; {(materiN * Math.log(materiB) / Math.log(materiA)).toFixed(4)}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Render Sifat 6 */}
              {selectedSifat === "l6" && (
                <div className="space-y-4">
                  <div className="border-b-4 border-[--color-brand-coal] pb-3">
                    <span className="text-[10px] font-bold text-[--color-brand-pink] uppercase tracking-wider block">Sifat 6: Mengubah Basis Logaritma</span>
                    <h4 className="font-display font-black text-xl sm:text-2xl text-[--color-brand-coal] mt-1">
                      ᵃlog b = ᶜlog b / ᶜlog a
                    </h4>
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Suatu logaritma dapat diubah basisnya menjadi basis baru (<em>c</em>) sesuka kita, asalkan pembilang dan penyebut dihitung konsisten. Ini sangat berguna jika kita ingin menghitung nilai log memakai kalkulator (memakai basis 10 atau e).
                  </p>
                  
                  {/* Textbook Example */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase mb-1">CONTOH SOAL BUKU PAKET (Hlm 26):</span>
                    <p className="font-sans font-bold text-slate-800 text-xs sm:text-sm">
                      Ubah ²log 5 menggunakan logaritma umum basis 10!
                    </p>
                    <p className="font-mono text-xs text-emerald-700 mt-2 bg-white p-2.5 rounded border border-slate-100">
                      Pembahasan: ²log 5 = log 5 / log 2. (Menggunakan basis 10 yang lazim tidak ditulis).
                    </p>
                  </div>

                  {/* Interactive Demonstrator */}
                  <div className="bg-[--color-brand-yellow]/10 border-2 border-[--color-brand-coal] rounded-xl p-4 space-y-3">
                    <span className="text-[10px] font-mono font-bold text-[--color-brand-coal] block uppercase">📐 UJI COBA INTERAKTIF SIFAT 6:</span>
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Basis a:</label>
                        <input type="number" value={materiA} onChange={(e) => setMateriA(Math.max(2, Number(e.target.value)))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" min="2" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Numerus b:</label>
                        <input type="number" value={materiB} onChange={(e) => setMateriB(Math.max(1, Number(e.target.value)))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" min="1" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Basis Baru c:</label>
                        <input type="number" value={materiC} onChange={(e) => setMateriC(Math.max(2, Number(e.target.value)))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" min="2" />
                      </div>
                    </div>
                    <div className="bg-slate-900 text-yellow-300 p-3 rounded font-mono text-xs space-y-1 border border-slate-950">
                      <p className="text-white font-bold">&gt; Proses Sifat 6:</p>
                      <p><sup>{materiA}</sup>log({materiB}) = <sup>{materiC}</sup>log({materiB}) / <sup>{materiC}</sup>log({materiA})</p>
                      <p>= {(Math.log(materiB) / Math.log(materiC)).toFixed(4)} / {(Math.log(materiA) / Math.log(materiC)).toFixed(4)}</p>
                      <p className="text-emerald-400 font-bold">&asymp; {(Math.log(materiB) / Math.log(materiA)).toFixed(4)}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Render Sifat 7 */}
              {selectedSifat === "l7" && (
                <div className="space-y-4">
                  <div className="border-b-4 border-[--color-brand-coal] pb-3">
                    <span className="text-[10px] font-bold text-[--color-brand-pink] uppercase tracking-wider block">Sifat 7: Kebalikan Basis dan Numerus</span>
                    <h4 className="font-display font-black text-xl sm:text-2xl text-[--color-brand-coal] mt-1">
                      ᵃlog b = 1 / ᵇlog a
                    </h4>
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Jika kita menukar letak basis (<em>a</em>) dengan numerus (<em>b</em>), nilainya akan menjadi **pecahan kebalikannya (1/x)**.
                  </p>
                  
                  {/* Textbook Example */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase mb-1">CONTOH SOAL BUKU PAKET (Hlm 26):</span>
                    <p className="font-sans font-bold text-slate-800 text-xs sm:text-sm">
                      Diketahui ²log 8 = 3. Berapakah nilai dari ⁸log 2?
                    </p>
                    <p className="font-mono text-xs text-emerald-700 mt-2 bg-white p-2.5 rounded border border-slate-100">
                      Pembahasan: Sesuai Sifat 7, ⁸log 2 = 1 / ²log 8 = 1/3.
                    </p>
                  </div>

                  {/* Interactive Demonstrator */}
                  <div className="bg-[--color-brand-yellow]/10 border-2 border-[--color-brand-coal] rounded-xl p-4 space-y-3">
                    <span className="text-[10px] font-mono font-bold text-[--color-brand-coal] block uppercase">📐 UJI COBA INTERAKTIF SIFAT 7:</span>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Basis a:</label>
                        <input type="number" value={materiA} onChange={(e) => setMateriA(Math.max(2, Number(e.target.value)))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" min="2" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Numerus b:</label>
                        <input type="number" value={materiB} onChange={(e) => setMateriB(Math.max(2, Number(e.target.value)))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" min="2" />
                      </div>
                    </div>
                    <div className="bg-slate-900 text-yellow-300 p-3 rounded font-mono text-xs space-y-1 border border-slate-950">
                      <p className="text-white font-bold">&gt; Proses Sifat 7:</p>
                      <p><sup>{materiA}</sup>log({materiB}) = 1 / (<sup>{materiB}</sup>log({materiA}))</p>
                      <p>= 1 / {(Math.log(materiA) / Math.log(materiB)).toFixed(4)}</p>
                      <p className="text-emerald-400 font-bold">&asymp; {(Math.log(materiB) / Math.log(materiA)).toFixed(4)}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Render Sifat 8 */}
              {selectedSifat === "l8" && (
                <div className="space-y-4">
                  <div className="border-b-4 border-[--color-brand-coal] pb-3">
                    <span className="text-[10px] font-bold text-[--color-brand-pink] uppercase tracking-wider block">Sifat 8: Pangkat Basis & Numerus</span>
                    <h4 className="font-display font-black text-xl sm:text-2xl text-[--color-brand-coal] mt-1">
                      ᵃᵐlog bⁿ = (n / m) &middot; ᵃlog b
                    </h4>
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Jika basis berpangkat <em>m</em> dan numerus berpangkat <em>n</em>, kita bisa **mengeluarkan kedua pangkat tersebut ke depan** sebagai pecahan pengali (<em>n/m</em>).
                  </p>
                  
                  {/* Textbook Example */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase mb-1">CONTOH SOAL BUKU PAKET (Hlm 26):</span>
                    <p className="font-sans font-bold text-slate-800 text-xs sm:text-sm">
                      Sederhanakan bentuk berikut: ⁴log 8
                    </p>
                    <div className="font-mono text-xs text-emerald-700 mt-2 space-y-1 bg-white p-2.5 rounded border border-slate-100">
                      <p>Langkah 1: Tulis basis & numerus sebagai bilangan berpangkat: 4 = 2², 8 = 2³.</p>
                      <p>Langkah 2: Sesuai Sifat 8: <sup>(2²)</sup>log(2³) = (3/2) &times; ²log 2</p>
                      <p>Langkah 3: ²log 2 = 1, maka hasil akhirnya adalah 3/2 = 1.5.</p>
                    </div>
                  </div>

                  {/* Interactive Demonstrator */}
                  <div className="bg-[--color-brand-yellow]/10 border-2 border-[--color-brand-coal] rounded-xl p-4 space-y-3">
                    <span className="text-[10px] font-mono font-bold text-[--color-brand-coal] block uppercase">📐 UJI COBA INTERAKTIF SIFAT 8:</span>
                    <div className="grid grid-cols-4 gap-2">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">a:</label>
                        <input type="number" value={materiA} onChange={(e) => setMateriA(Math.max(2, Number(e.target.value)))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" min="2" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">m:</label>
                        <input type="number" value={materiM} onChange={(e) => setMateriM(Math.max(1, Number(e.target.value)))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" min="1" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">b:</label>
                        <input type="number" value={materiB} onChange={(e) => setMateriB(Math.max(2, Number(e.target.value)))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" min="2" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">n:</label>
                        <input type="number" value={materiN} onChange={(e) => setMateriN(Number(e.target.value))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" />
                      </div>
                    </div>
                    <div className="bg-slate-900 text-yellow-300 p-3 rounded font-mono text-xs space-y-1 border border-slate-950">
                      <p className="text-white font-bold">&gt; Proses Sifat 8:</p>
                      <p>(<sup>{materiA}<sup>{materiM}</sup></sup>)log({materiB}<sup>{materiN}</sup>) = ({materiN}/{materiM}) &times; <sup>{materiA}</sup>log({materiB})</p>
                      <p>= ({materiN}/{materiM}) &times; {(Math.log(materiB) / Math.log(materiA)).toFixed(4)}</p>
                      <p className="text-emerald-400 font-bold">&asymp; {((materiN / materiM) * Math.log(materiB) / Math.log(materiA)).toFixed(4)}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Render Sifat 9 */}
              {selectedSifat === "l9" && (
                <div className="space-y-4">
                  <div className="border-b-4 border-[--color-brand-coal] pb-3">
                    <span className="text-[10px] font-bold text-[--color-brand-pink] uppercase tracking-wider block">Sifat 9: Perkalian Berantai Logaritma</span>
                    <h4 className="font-display font-black text-xl sm:text-2xl text-[--color-brand-coal] mt-1">
                      ᵃlog b &middot; ᵇlog c = ᵃlog c
                    </h4>
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Jika ada perkalian logaritma berantai, di mana **numerus logaritma pertama bernilai sama dengan basis logaritma kedua**, maka keduanya bisa "disambung/dicoret" sehingga menyisakan basis awal dan numerus akhir.
                  </p>
                  
                  {/* Textbook Example */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase mb-1">CONTOH SOAL BUKU PAKET (Hlm 26):</span>
                    <p className="font-sans font-bold text-slate-800 text-xs sm:text-sm">
                      Sederhanakan nilai dari ²log 5 &times; ⁵log 8!
                    </p>
                    <p className="font-mono text-xs text-emerald-700 mt-2 bg-white p-2.5 rounded border border-slate-100">
                      Pembahasan: Sesuai Sifat 9, karena numerus 5 sama dengan basis 5 di sebelahnya, maka coret 5: ²log 5 &times; ⁵log 8 = ²log 8 = 3.
                    </p>
                  </div>

                  {/* Interactive Demonstrator */}
                  <div className="bg-[--color-brand-yellow]/10 border-2 border-[--color-brand-coal] rounded-xl p-4 space-y-3">
                    <span className="text-[10px] font-mono font-bold text-[--color-brand-coal] block uppercase">📐 UJI COBA INTERAKTIF SIFAT 9:</span>
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Basis A:</label>
                        <input type="number" value={materiA} onChange={(e) => setMateriA(Math.max(2, Number(e.target.value)))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" min="2" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Hubungan B:</label>
                        <input type="number" value={materiB} onChange={(e) => setMateriB(Math.max(2, Number(e.target.value)))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" min="2" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Numerus C:</label>
                        <input type="number" value={materiC} onChange={(e) => setMateriC(Math.max(2, Number(e.target.value)))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" min="2" />
                      </div>
                    </div>
                    <div className="bg-slate-900 text-yellow-300 p-3 rounded font-mono text-xs space-y-1 border border-slate-950">
                      <p className="text-white font-bold">&gt; Hubungan Berantai:</p>
                      <p><sup>{materiA}</sup>log({materiB}) &times; <sup>{materiB}</sup>log({materiC}) = <sup>{materiA}</sup>log({materiC})</p>
                      <p className="text-emerald-400 font-bold">&asymp; {(Math.log(materiC) / Math.log(materiA)).toFixed(4)}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Render Sifat 10 */}
              {selectedSifat === "l10" && (
                <div className="space-y-4">
                  <div className="border-b-4 border-[--color-brand-coal] pb-3">
                    <span className="text-[10px] font-bold text-[--color-brand-pink] uppercase tracking-wider block">Sifat 10: Eksponen Logaritma</span>
                    <h4 className="font-display font-black text-xl sm:text-2xl text-[--color-brand-coal] mt-1">
                      a^(ᵃlog b) = b
                    </h4>
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Jika sebuah bilangan pokok (<em>a</em>) dipangkatkan dengan logaritma yang **mempunyai basis yang bernilai sama** (<em>a</em>), maka hasilnya langsung sama dengan numerus logaritma tersebut (<em>b</em>).
                  </p>
                  
                  {/* Textbook Example */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase mb-1">CONTOH SOAL BUKU PAKET (Hlm 26):</span>
                    <p className="font-sans font-bold text-slate-800 text-xs sm:text-sm">
                      Sederhanakan bentuk: 5<sup>⁵log 9</sup>
                    </p>
                    <p className="font-mono text-xs text-emerald-700 mt-2 bg-white p-2.5 rounded border border-slate-100">
                      Pembahasan: Karena angka pokok 5 sama dengan basis log yaitu 5, maka sesuai Sifat 10 hasilnya langsung numerusnya yaitu 9.
                    </p>
                  </div>

                  {/* Interactive Demonstrator */}
                  <div className="bg-[--color-brand-yellow]/10 border-2 border-[--color-brand-coal] rounded-xl p-4 space-y-3">
                    <span className="text-[10px] font-mono font-bold text-[--color-brand-coal] block uppercase">📐 UJI COBA INTERAKTIF SIFAT 10:</span>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Pokok a:</label>
                        <input type="number" value={materiA} onChange={(e) => setMateriA(Math.max(2, Number(e.target.value)))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" min="2" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Numerus b:</label>
                        <input type="number" value={materiB} onChange={(e) => setMateriB(Math.max(1, Number(e.target.value)))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" min="1" />
                      </div>
                    </div>
                    <div className="bg-slate-900 text-yellow-300 p-3 rounded font-mono text-xs space-y-1 border border-slate-950">
                      <p className="text-white font-bold">&gt; Hasil Akhir:</p>
                      <p>{materiA}<sup><sup>{materiA}</sup>log({materiB})</sup> = {materiB}</p>
                      <p className="text-emerald-400 font-bold">= {materiB}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Render Soal Cerita Logaritma */}
              {selectedSifat === "cerita" && (
                <div className="space-y-4">
                  <div className="border-b-4 border-[--color-brand-coal] pb-3">
                    <span className="text-[10px] font-bold text-[--color-brand-pink] uppercase tracking-wider block">Aplikasi Nyata: Soal Cerita Logaritma</span>
                    <h4 className="font-display font-black text-xl sm:text-2xl text-[--color-brand-coal] mt-1">
                      Penerapan Logaritma di Berbagai Bidang
                    </h4>
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Logaritma digunakan untuk mengukur skala besar yang bertumbuh secara eksponensial seperti tingkat bencana alam, kebisingan desibel suara, dan derajat asam-basa cairan kimia.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Gempa Skala Richter */}
                    <div className="bg-amber-50 border-2 border-[--color-brand-coal] p-3.5 rounded-xl space-y-2">
                      <h5 className="font-display font-extrabold text-xs text-amber-950 flex items-center gap-1">🌋 Skala Richter</h5>
                      <p className="text-[10px] text-slate-500 leading-normal">
                        R = log(I / I₀)<br />
                        I = intensitas gempa bumi.<br />
                        I₀ = ambang minimum gempa.
                      </p>
                      <p className="text-[10px] font-semibold text-slate-700 bg-white p-2 rounded border border-amber-200">
                        <strong>Kasus (Hlm 28):</strong> Gempa 100.000 kali dari I₀, kekuatannya:<br />
                        <span className="font-mono text-amber-700 font-bold">R = log(10⁵) = 5 SR</span>
                      </p>
                    </div>

                    {/* Desibel Bunyi */}
                    <div className="bg-sky-50 border-2 border-[--color-brand-coal] p-3.5 rounded-xl space-y-2">
                      <h5 className="font-display font-extrabold text-xs text-sky-950 flex items-center gap-1">🔊 Kebisingan Suara</h5>
                      <p className="text-[10px] text-slate-500 leading-normal">
                        TI = 10 &middot; log(I / I₀)<br />
                        I = intensitas bunyi (W/m²).<br />
                        I₀ = 10⁻¹² W/m² (ambang).
                      </p>
                      <p className="text-[10px] font-semibold text-slate-700 bg-white p-2 rounded border border-sky-200">
                        <strong>Kasus:</strong> Intensitas bunyi konser I = 10⁻³ W/m²:<br />
                        <span className="font-mono text-sky-700 font-bold">TI = 10 log(10⁹) = 90 dB</span>
                      </p>
                    </div>

                    {/* pH Kimia */}
                    <div className="bg-emerald-50 border-2 border-[--color-brand-coal] p-3.5 rounded-xl space-y-2">
                      <h5 className="font-display font-extrabold text-xs text-emerald-950 flex items-center gap-1">🧪 Derajat Keasaman pH</h5>
                      <p className="text-[10px] text-slate-500 leading-normal">
                        pH = -log[H⁺]<br />
                        [H⁺] = konsentrasi hidrogen (mol/liter).
                      </p>
                      <p className="text-[10px] font-semibold text-slate-700 bg-white p-2 rounded border border-emerald-200">
                        <strong>Kasus:</strong> Larutan jus jeruk dengan [H⁺] = 10⁻³ M:<br />
                        <span className="font-mono text-emerald-700 font-bold">pH = -log(10⁻³) = 3</span>
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
          </div>
        ) : (
          <div className="space-y-8 max-w-4xl mx-auto">
            {/* Textbook mode content! */}
            <div className="neo-card bg-[--color-brand-blue]/10 p-5 border-4 border-[--color-brand-coal] rounded-2xl flex flex-col sm:flex-row items-center gap-4 shadow-[4px_4px_0px_0px_var(--color-brand-coal)]">
              <span className="text-4xl">📚</span>
              <div>
                <h4 className="font-display font-black text-lg text-[--color-brand-coal]">Buku Siswa Logaritma Kelas X (Fase E)</h4>
                <p className="text-xs text-slate-600 font-sans leading-relaxed">
                  Merangkum seluruh <strong>Contoh Soal Logaritma Resmi</strong> dan <strong>Latihan Mandiri (1.5 s.d 1.6)</strong> dari Buku Cetak Kemendikbudristek RI. Dilengkapi penjelasan Alge-Bot!
                </p>
              </div>
            </div>

            {/* SECTION 1: SIFAT-SIFAT LOGARITMA */}
            <div className="neo-card bg-white p-6 sm:p-8 border-4 border-[--color-brand-coal] rounded-2xl space-y-6 shadow-[4px_4px_0px_0px_var(--color-brand-coal)]">
              <div className="border-b-4 border-[--color-brand-coal] pb-3">
                <span className="text-[10px] font-mono font-bold text-[--color-brand-blue] uppercase tracking-wider block">Bagian 1 &bull; Halaman 23-26</span>
                <h4 className="font-display font-black text-xl sm:text-2xl text-[--color-brand-coal] mt-1">Sifat-Sifat Operasi Logaritma</h4>
              </div>
              
              <div className="space-y-4">
                <h5 className="font-display font-black text-sm text-[--color-brand-coal] flex items-center gap-2">
                  <span className="bg-[--color-brand-blue] text-white text-[10px] font-mono px-2 py-0.5 rounded border border-[--color-brand-coal]">CONTOH SOAL</span>
                  Penerapan Sifat Perkalian & Pembagian (Hlm 26)
                </h5>
                <div className="bg-slate-50 border-2 border-slate-200 p-4 rounded-xl space-y-2 text-xs sm:text-sm">
                  <p className="font-sans font-bold text-slate-800">
                    Sederhanakan bentuk logaritma: a) ²log 4 + ²log 8, &nbsp;&nbsp; b) ⁵log 100 - ⁵log 4, &nbsp;&nbsp; c) ²log 5 &times; ⁵log 8
                  </p>
                  <div className="bg-white p-3 rounded-lg font-mono text-[11px] text-emerald-800 leading-relaxed border border-slate-200">
                    <p className="font-bold text-slate-700">&gt; Pembahasan:</p>
                    <p>a) Sesuai Sifat 3 (Penjumlahan): ²log 4 + ²log 8 = ²log(4 &times; 8) = ²log 32 = 5 (karena 2⁵ = 32).</p>
                    <p>b) Sesuai Sifat 4 (Pengurangan): ⁵log 100 - ⁵log 4 = ⁵log(100 / 4) = ⁵log 25 = 2 (karena 5² = 25).</p>
                    <p>c) Sesuai Sifat 9 (Perkalian Berantai): ²log 5 &times; ⁵log 8 = ²log 8 = 3 (karena 2³ = 8).</p>
                  </div>
                </div>

                <h5 className="font-display font-black text-sm text-[--color-brand-coal] flex items-center gap-2 pt-2">
                  <span className="bg-[--color-brand-blue] text-white text-[10px] font-mono px-2 py-0.5 rounded border border-[--color-brand-coal]">LATIHAN 1.5 (HLM 26)</span>
                  Latihan Sifat Logaritma
                </h5>

                {/* Lat 1.5 No 1 */}
                <div className="bg-slate-50 border-2 border-[--color-brand-coal] p-4 rounded-xl space-y-4 shadow-[2px_2px_0px_0px_var(--color-brand-coal)]">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <p className="font-sans font-extrabold text-xs text-slate-800 leading-relaxed">
                        📘 <strong className="text-[--color-brand-blue]">Soal Asli Buku Cetak No 1:</strong>
                        <br />Sederhanakan nilai logaritma berikut:
                        <br />a) ²log 8 + ²log 4 &nbsp;&nbsp;&nbsp;&nbsp; b) ¹⁰log 2 + ¹⁰log 50 &nbsp;&nbsp;&nbsp;&nbsp; c) ⁴log 64 - ⁴log 4
                      </p>
                      <button onClick={() => toggleSolution("lat15_1")} className="bg-slate-900 hover:bg-slate-800 text-white font-mono text-[9px] px-2 py-1 rounded cursor-pointer font-bold shrink-0">
                        {openSolutions["lat15_1"] ? "TUTUP SOLUSI" : "LIHAT SOLUSI"}
                      </button>
                    </div>
                    {openSolutions["lat15_1"] && (
                      <div className="bg-slate-950 text-yellow-300 p-4 rounded-lg font-mono text-xs space-y-3 border-2 border-slate-900 animate-fade-in leading-relaxed">
                        <p className="text-white font-sans font-bold border-b border-slate-800 pb-1">📐 Langkah Penyelesaian Lengkap (Soal Asli):</p>
                        <div>
                          <p><strong>a) ²log 8 + ²log 4:</strong></p>
                          <p>Gunakan Sifat Perkalian Logaritma: ᵃlog b + ᵃlog c = ᵃlog(b &times; c)</p>
                          <p>&nbsp;&nbsp;&nbsp; = ²log(8 &times; 4) = ²log 32</p>
                          <p>Karena 2⁵ = 32, maka ²log 32 = 5.</p>
                        </div>
                        <div className="border-t border-slate-800 pt-2">
                          <p><strong>b) ¹⁰log 2 + ¹⁰log 50:</strong></p>
                          <p>Gunakan Sifat Perkalian Logaritma:</p>
                          <p>&nbsp;&nbsp;&nbsp; = ¹⁰log(2 &times; 50) = ¹⁰log 100</p>
                          <p>Karena 10² = 100, maka ¹⁰log 100 = 2.</p>
                        </div>
                        <div className="border-t border-slate-800 pt-2">
                          <p><strong>c) ⁴log 64 - ⁴log 4:</strong></p>
                          <p>Gunakan Sifat Pembagian Logaritma: ᵃlog b - ᵃlog c = ᵃlog(b / c)</p>
                          <p>&nbsp;&nbsp;&nbsp; = ⁴log(64 / 4) = ⁴log 16</p>
                          <p>Karena 4² = 16, maka ⁴log 16 = 2.</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Variasi No 1 */}
                  <div className="bg-yellow-50/60 border-t-2 border-dashed border-yellow-200 pt-3 space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <p className="font-sans text-xs text-slate-700 leading-relaxed">
                        ✍️ <strong className="text-amber-800 font-extrabold">Variasi Mandiri (Angka Baru):</strong>
                        <br />Sederhanakan nilai logaritma berikut:
                        <br />a) ³log 9 + ³log 3 &nbsp;&nbsp;&nbsp;&nbsp; b) ¹⁰log 4 + ¹⁰log 25 &nbsp;&nbsp;&nbsp;&nbsp; c) ²log 48 - ²log 3
                      </p>
                      <button onClick={() => toggleSolution("lat15_1_var")} className="bg-amber-700 hover:bg-amber-800 text-white font-mono text-[9px] px-2 py-1 rounded cursor-pointer font-bold shrink-0">
                        {openSolutions["lat15_1_var"] ? "TUTUP SOAL BARU" : "SOLUSI SOAL BARU"}
                      </button>
                    </div>
                    {openSolutions["lat15_1_var"] && (
                      <div className="bg-amber-950 text-amber-100 p-4 rounded-lg font-mono text-xs space-y-3 border border-amber-900 animate-fade-in leading-relaxed">
                        <p className="text-amber-300 font-sans font-bold border-b border-amber-900 pb-1">📐 Langkah Penyelesaian Lengkap (Variasi Angka Baru):</p>
                        <div>
                          <p><strong>a) ³log 9 + ³log 3:</strong></p>
                          <p>Gunakan Sifat Perkalian Logaritma: ᵃlog b + ᵃlog c = ᵃlog(b &times; c)</p>
                          <p>&nbsp;&nbsp;&nbsp; = ³log(9 &times; 3) = ³log 27</p>
                          <p>Karena 3³ = 27, maka ³log 27 = 3.</p>
                        </div>
                        <div className="border-t border-amber-900 pt-2">
                          <p><strong>b) ¹⁰log 4 + ¹⁰log 25:</strong></p>
                          <p>Gunakan Sifat Perkalian Logaritma:</p>
                          <p>&nbsp;&nbsp;&nbsp; = ¹⁰log(4 &times; 25) = ¹⁰log 100</p>
                          <p>Karena 10² = 100, maka ¹⁰log 100 = 2.</p>
                        </div>
                        <div className="border-t border-amber-900 pt-2">
                          <p><strong>c) ²log 48 - ²log 3:</strong></p>
                          <p>Gunakan Sifat Pembagian Logaritma: ᵃlog b - ᵃlog c = ᵃlog(b / c)</p>
                          <p>&nbsp;&nbsp;&nbsp; = ²log(48 / 3) = ²log 16</p>
                          <p>Karena 2⁴ = 16, maka ²log 16 = 4.</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Lat 1.5 No 2 */}
                <div className="bg-slate-50 border-2 border-[--color-brand-coal] p-4 rounded-xl space-y-4 shadow-[2px_2px_0px_0px_var(--color-brand-coal)]">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <p className="font-sans font-extrabold text-xs text-slate-800 leading-relaxed">
                        📘 <strong className="text-[--color-brand-blue]">Soal Asli Buku Cetak No 2:</strong>
                        <br />Diketahui log 2 = a dan log 3 = b. Nyatakan bentuk logaritma berikut dalam a dan b:
                        <br />a) log 18 &nbsp;&nbsp;&nbsp;&nbsp; b) log 12
                      </p>
                      <button onClick={() => toggleSolution("lat15_2")} className="bg-slate-900 hover:bg-slate-800 text-white font-mono text-[9px] px-2 py-1 rounded cursor-pointer font-bold shrink-0">
                        {openSolutions["lat15_2"] ? "TUTUP SOLUSI" : "LIHAT SOLUSI"}
                      </button>
                    </div>
                    {openSolutions["lat15_2"] && (
                      <div className="bg-slate-950 text-yellow-300 p-4 rounded-lg font-mono text-xs space-y-3 border-2 border-slate-900 animate-fade-in leading-relaxed">
                        <p className="text-white font-sans font-bold border-b border-slate-800 pb-1">📐 Langkah Penyelesaian Lengkap (Soal Asli):</p>
                        <div>
                          <p><strong>a) log 18:</strong></p>
                          <p>Faktorkan 18 menjadi perkalian bilangan prima: 18 = 2 &times; 9 = 2 &times; 3²</p>
                          <p>Gunakan sifat logaritma: log(x &middot; y) = log x + log y dan log xⁿ = n &middot; log x</p>
                          <p>&nbsp;&nbsp;&nbsp; log 18 = log(2 &times; 3²)</p>
                          <p>&nbsp;&nbsp;&nbsp; = log 2 + log(3²)</p>
                          <p>&nbsp;&nbsp;&nbsp; = log 2 + 2 &middot; log 3</p>
                          <p>Substitusikan log 2 = a dan log 3 = b:</p>
                          <p>&nbsp;&nbsp;&nbsp; = a + 2b.</p>
                        </div>
                        <div className="border-t border-slate-800 pt-2">
                          <p><strong>b) log 12:</strong></p>
                          <p>Faktorkan 12: 12 = 4 &times; 3 = 2² &times; 3</p>
                          <p>Gunakan sifat yang sama:</p>
                          <p>&nbsp;&nbsp;&nbsp; log 12 = log(2² &times; 3)</p>
                          <p>&nbsp;&nbsp;&nbsp; = log(2²) + log 3</p>
                          <p>&nbsp;&nbsp;&nbsp; = 2 &middot; log 2 + log 3</p>
                          <p>Substitusikan log 2 = a dan log 3 = b:</p>
                          <p>&nbsp;&nbsp;&nbsp; = 2a + b.</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Variasi No 2 */}
                  <div className="bg-yellow-50/60 border-t-2 border-dashed border-yellow-200 pt-3 space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <p className="font-sans text-xs text-slate-700 leading-relaxed">
                        ✍️ <strong className="text-amber-800 font-extrabold">Variasi Mandiri (Angka Baru):</strong>
                        <br />Diketahui log 3 = x dan log 5 = y. Nyatakan bentuk logaritma berikut dalam x dan y:
                        <br />a) log 75 &nbsp;&nbsp;&nbsp;&nbsp; b) log 45
                      </p>
                      <button onClick={() => toggleSolution("lat15_2_var")} className="bg-amber-700 hover:bg-amber-800 text-white font-mono text-[9px] px-2 py-1 rounded cursor-pointer font-bold shrink-0">
                        {openSolutions["lat15_2_var"] ? "TUTUP SOAL BARU" : "SOLUSI SOAL BARU"}
                      </button>
                    </div>
                    {openSolutions["lat15_2_var"] && (
                      <div className="bg-amber-950 text-amber-100 p-4 rounded-lg font-mono text-xs space-y-3 border border-amber-900 animate-fade-in leading-relaxed">
                        <p className="text-amber-300 font-sans font-bold border-b border-amber-900 pb-1">📐 Langkah Penyelesaian Lengkap (Variasi Angka Baru):</p>
                        <div>
                          <p><strong>a) log 75:</strong></p>
                          <p>Faktorkan 75: 75 = 3 &times; 25 = 3 &times; 5²</p>
                          <p>&nbsp;&nbsp;&nbsp; log 75 = log(3 &times; 5²)</p>
                          <p>&nbsp;&nbsp;&nbsp; = log 3 + log(5²)</p>
                          <p>&nbsp;&nbsp;&nbsp; = log 3 + 2 &middot; log 5</p>
                          <p>Substitusikan log 3 = x dan log 5 = y:</p>
                          <p>&nbsp;&nbsp;&nbsp; = x + 2y.</p>
                        </div>
                        <div className="border-t border-amber-900 pt-2">
                          <p><strong>b) log 45:</strong></p>
                          <p>Faktorkan 45: 45 = 9 &times; 5 = 3² &times; 5</p>
                          <p>&nbsp;&nbsp;&nbsp; log 45 = log(3² &times; 5)</p>
                          <p>&nbsp;&nbsp;&nbsp; = log(3²) + log 5</p>
                          <p>&nbsp;&nbsp;&nbsp; = 2 &middot; log 3 + log 5</p>
                          <p>Substitusikan log 3 = x dan log 5 = y:</p>
                          <p>&nbsp;&nbsp;&nbsp; = 2x + y.</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Lat 1.5 No 3 */}
                <div className="bg-slate-50 border-2 border-[--color-brand-coal] p-4 rounded-xl space-y-4 shadow-[2px_2px_0px_0px_var(--color-brand-coal)]">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <p className="font-sans font-extrabold text-xs text-slate-800 leading-relaxed">
                        📘 <strong className="text-[--color-brand-blue]">Soal Asli Buku Cetak No 3:</strong>
                        <br />Hitunglah nilai: ²log 25 &times; ⁵log 3 &times; ³log 8
                      </p>
                      <button onClick={() => toggleSolution("lat15_3")} className="bg-slate-900 hover:bg-slate-800 text-white font-mono text-[9px] px-2 py-1 rounded cursor-pointer font-bold shrink-0">
                        {openSolutions["lat15_3"] ? "TUTUP SOLUSI" : "LIHAT SOLUSI"}
                      </button>
                    </div>
                    {openSolutions["lat15_3"] && (
                      <div className="bg-slate-950 text-yellow-300 p-4 rounded-lg font-mono text-xs space-y-3 border-2 border-slate-900 animate-fade-in leading-relaxed">
                        <p className="text-white font-sans font-bold border-b border-slate-800 pb-1">📐 Langkah Penyelesaian Lengkap (Soal Asli):</p>
                        <p>1. Ubah bentuk angka berpangkat pada numerus:</p>
                        <p>&nbsp;&nbsp;&nbsp; ²log 25 = ²log(5²) = 2 &middot; ²log 5</p>
                        <p>&nbsp;&nbsp;&nbsp; ³log 8 = ³log(2³) = 3 &middot; ³log 2</p>
                        <p>2. Susun perkalian dengan memajukan faktor pengali konstanta:</p>
                        <p>&nbsp;&nbsp;&nbsp; ²log 25 &times; ⁵log 3 &times; ³log 8</p>
                        <p>&nbsp;&nbsp;&nbsp; = (2 &middot; ²log 5) &times; ⁵log 3 &times; (3 &middot; ³log 2)</p>
                        <p>&nbsp;&nbsp;&nbsp; = (2 &times; 3) &times; (²log 5 &times; ⁵log 3 &times; ³log 2)</p>
                        <p>3. Sifat perkalian berantai logaritma: ᵃlog b &times; ᵇlog c &times; ᶜlog d = ᵃlog d</p>
                        <p>&nbsp;&nbsp;&nbsp; ²log 5 &times; ⁵log 3 &times; ³log 2 = ²log 2 = 1</p>
                        <p>&nbsp;&nbsp;&nbsp; Hasil = 6 &times; 1 = 6.</p>
                      </div>
                    )}
                  </div>

                  {/* Variasi No 3 */}
                  <div className="bg-yellow-50/60 border-t-2 border-dashed border-yellow-200 pt-3 space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <p className="font-sans text-xs text-slate-700 leading-relaxed">
                        ✍️ <strong className="text-amber-800 font-extrabold">Variasi Mandiri (Angka Baru):</strong>
                        <br />Hitunglah nilai: ³log 16 &times; ²log 5 &times; ⁵log 27
                      </p>
                      <button onClick={() => toggleSolution("lat15_3_var")} className="bg-amber-700 hover:bg-amber-800 text-white font-mono text-[9px] px-2 py-1 rounded cursor-pointer font-bold shrink-0">
                        {openSolutions["lat15_3_var"] ? "TUTUP SOAL BARU" : "SOLUSI SOAL BARU"}
                      </button>
                    </div>
                    {openSolutions["lat15_3_var"] && (
                      <div className="bg-amber-950 text-amber-100 p-4 rounded-lg font-mono text-xs space-y-3 border border-amber-900 animate-fade-in leading-relaxed">
                        <p className="text-amber-300 font-sans font-bold border-b border-amber-900 pb-1">📐 Langkah Penyelesaian Lengkap (Variasi Angka Baru):</p>
                        <p>1. Ubah bentuk numerus:</p>
                        <p>&nbsp;&nbsp;&nbsp; ³log 16 = ³log(2⁴) = 4 &middot; ³log 2</p>
                        <p>&nbsp;&nbsp;&nbsp; ⁵log 27 = ⁵log(3³) = 3 &middot; ⁵log 3</p>
                        <p>2. Susun perkalian dengan memajukan faktor pengali:</p>
                        <p>&nbsp;&nbsp;&nbsp; ³log 16 &times; ²log 5 &times; ⁵log 27</p>
                        <p>&nbsp;&nbsp;&nbsp; = (4 &middot; ³log 2) &times; ²log 5 &times; (3 &middot; ⁵log 3)</p>
                        <p>&nbsp;&nbsp;&nbsp; = (4 &times; 3) &times; (³log 2 &times; ²log 5 &times; ⁵log 3)</p>
                        <p>3. Urutkan perkalian berantai agar bersambungan:</p>
                        <p>&nbsp;&nbsp;&nbsp; ³log 2 &times; ²log 5 &times; ⁵log 3 = ³log 3 = 1</p>
                        <p>&nbsp;&nbsp;&nbsp; Hasil = 12 &times; 1 = 12.</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* SECTION 2: APLIKASI DAN SOAL CERITA LOGARITMA */}
            <div className="neo-card bg-white p-6 sm:p-8 border-4 border-[--color-brand-coal] rounded-2xl space-y-6 shadow-[4px_4px_0px_0px_var(--color-brand-coal)]">
              <div className="border-b-4 border-[--color-brand-coal] pb-3">
                <span className="text-[10px] font-mono font-bold text-[--color-brand-blue] uppercase tracking-wider block">Bagian 2 &bull; Halaman 27-28</span>
                <h4 className="font-display font-black text-xl sm:text-2xl text-[--color-brand-coal] mt-1">Soal Cerita & Aplikasi Logaritma</h4>
              </div>

              <div className="space-y-4">
                <h5 className="font-display font-black text-sm text-[--color-brand-coal] flex items-center gap-2">
                  <span className="bg-[--color-brand-blue] text-white text-[10px] font-mono px-2 py-0.5 rounded border border-[--color-brand-coal]">CONTOH SOAL NYATA</span>
                  Pengukuran Skala Gempa (Skala Richter, Hlm 28)
                </h5>
                <div className="bg-slate-50 border-2 border-slate-200 p-4 rounded-xl space-y-2 text-xs sm:text-sm">
                  <p className="font-sans font-bold text-slate-800">
                    Sebuah gempa bumi memiliki intensitas I = 10.000 &times; I₀ (ambang batas gempa minimum). Tentukan nilai gempa tersebut dalam Skala Richter menggunakan rumus R = log(I / I₀)!
                  </p>
                  <div className="bg-white p-3 rounded-lg font-mono text-[11px] text-emerald-800 leading-relaxed border border-slate-200">
                    <p>R = log(I / I₀)</p>
                    <p>Substitusi I = 10.000 &times; I₀:</p>
                    <p>R = log(10.000 &times; I₀ / I₀) = log(10.000) = log(10⁴) = 4 Skala Richter.</p>
                  </div>
                </div>

                <h5 className="font-display font-black text-sm text-[--color-brand-coal] flex items-center gap-2 pt-2">
                  <span className="bg-[--color-brand-blue] text-white text-[10px] font-mono px-2 py-0.5 rounded border border-[--color-brand-coal]">LATIHAN 1.6 (HLM 28)</span>
                  Latihan Aplikasi Logaritma & Variasi Mandiri
                </h5>

                {/* Lat 1.6 No 1 */}
                <div className="bg-slate-50 border-2 border-[--color-brand-coal] p-4 rounded-xl space-y-4 shadow-[2px_2px_0px_0px_var(--color-brand-coal)]">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <p className="font-sans font-extrabold text-xs text-slate-800 leading-relaxed">
                        📘 <strong className="text-[--color-brand-blue]">Soal Asli Buku Cetak No 1:</strong>
                        <br />Tingkat kebisingan suara desibel TI dirumuskan TI = 10 &middot; log(I / I₀) dengan I₀ = 10⁻¹² W/m². Jika suatu pabrik memiliki kebisingan dengan intensitas bunyi I = 10⁻⁴ W/m², hitunglah taraf intensitasnya (TI) dalam desibel (dB)!
                      </p>
                      <button onClick={() => toggleSolution("lat16_1")} className="bg-slate-900 hover:bg-slate-800 text-white font-mono text-[9px] px-2 py-1 rounded cursor-pointer font-bold shrink-0">
                        {openSolutions["lat16_1"] ? "TUTUP SOLUSI" : "LIHAT SOLUSI"}
                      </button>
                    </div>
                    {openSolutions["lat16_1"] && (
                      <div className="bg-slate-950 text-yellow-300 p-4 rounded-lg font-mono text-xs space-y-3 border-2 border-slate-900 animate-fade-in leading-relaxed">
                        <p className="text-white font-sans font-bold border-b border-slate-800 pb-1">📐 Langkah Penyelesaian Lengkap (Soal Asli):</p>
                        <p>1. <strong>Identifikasi Nilai:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; Intensitas I = 10⁻⁴ W/m²</p>
                        <p>&nbsp;&nbsp;&nbsp; Intensitas ambang I₀ = 10⁻¹² W/m²</p>
                        <p>2. <strong>Substitusikan ke Rumus:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; TI = 10 &middot; log(I / I₀)</p>
                        <p>&nbsp;&nbsp;&nbsp; TI = 10 &middot; log(10⁻⁴ / 10⁻¹²)</p>
                        <p>3. <strong>Sederhanakan pembagian eksponen (aᵐ / aⁿ = aᵐ⁻ⁿ):</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; 10⁻⁴ / 10⁻¹² = 10^(-4 - (-12)) = 10⁻⁴⁺¹² = 10⁸</p>
                        <p>4. <strong>Hitung nilai logaritma basis 10 (log 10ⁿ = n):</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; TI = 10 &middot; log(10⁸) = 10 &middot; 8 = 80 desibel (dB).</p>
                      </div>
                    )}
                  </div>

                  {/* Variasi Lat 1.6 No 1 */}
                  <div className="bg-yellow-50/60 border-t-2 border-dashed border-yellow-200 pt-3 space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <p className="font-sans text-xs text-slate-700 leading-relaxed">
                        ✍️ <strong className="text-amber-800 font-extrabold">Variasi Mandiri (Angka Baru):</strong>
                        <br />Tingkat kebisingan suara desibel TI dirumuskan TI = 10 &middot; log(I / I₀) dengan I₀ = 10⁻¹² W/m². Jika sebuah konser musik rock memiliki kebisingan dengan intensitas bunyi I = 10⁻³ W/m², hitunglah taraf intensitasnya (TI) dalam desibel (dB)!
                      </p>
                      <button onClick={() => toggleSolution("lat16_1_var")} className="bg-amber-700 hover:bg-amber-800 text-white font-mono text-[9px] px-2 py-1 rounded cursor-pointer font-bold shrink-0">
                        {openSolutions["lat16_1_var"] ? "TUTUP SOAL BARU" : "SOLUSI SOAL BARU"}
                      </button>
                    </div>
                    {openSolutions["lat16_1_var"] && (
                      <div className="bg-amber-950 text-amber-100 p-4 rounded-lg font-mono text-xs space-y-3 border border-amber-900 animate-fade-in leading-relaxed">
                        <p className="text-amber-300 font-sans font-bold border-b border-amber-900 pb-1">📐 Langkah Penyelesaian Lengkap (Variasi Angka Baru):</p>
                        <p>1. <strong>Identifikasi Nilai:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; Intensitas I = 10⁻³ W/m²</p>
                        <p>&nbsp;&nbsp;&nbsp; Intensitas ambang I₀ = 10⁻¹² W/m²</p>
                        <p>2. <strong>Substitusikan ke Rumus:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; TI = 10 &middot; log(I / I₀)</p>
                        <p>&nbsp;&nbsp;&nbsp; TI = 10 &middot; log(10⁻³ / 10⁻¹²)</p>
                        <p>3. <strong>Sederhanakan eksponen:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; 10⁻³ / 10⁻¹² = 10^(-3 - (-12)) = 10⁹</p>
                        <p>4. <strong>Hitung hasil akhir:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; TI = 10 &middot; log(10⁹) = 10 &middot; 9 = 90 desibel (dB).</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Lat 1.6 No 2 */}
                <div className="bg-slate-50 border-2 border-[--color-brand-coal] p-4 rounded-xl space-y-4 shadow-[2px_2px_0px_0px_var(--color-brand-coal)]">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <p className="font-sans font-extrabold text-xs text-slate-800 leading-relaxed">
                        📘 <strong className="text-[--color-brand-blue]">Soal Asli Buku Cetak No 2:</strong>
                        <br />Derajat keasaman larutan dirumuskan pH = -log[H⁺]. Jika konsentrasi hidrogen dalam jus buah adalah [H⁺] = 2 &times; 10⁻³ M, dan diketahui log 2 &asymp; 0.3, hitunglah nilai pH jus tersebut!
                      </p>
                      <button onClick={() => toggleSolution("lat16_2")} className="bg-slate-900 hover:bg-slate-800 text-white font-mono text-[9px] px-2 py-1 rounded cursor-pointer font-bold shrink-0">
                        {openSolutions["lat16_2"] ? "TUTUP SOLUSI" : "LIHAT SOLUSI"}
                      </button>
                    </div>
                    {openSolutions["lat16_2"] && (
                      <div className="bg-slate-950 text-yellow-300 p-4 rounded-lg font-mono text-xs space-y-3 border-2 border-slate-900 animate-fade-in leading-relaxed">
                        <p className="text-white font-sans font-bold border-b border-slate-800 pb-1">📐 Langkah Penyelesaian Lengkap (Soal Asli):</p>
                        <p>1. <strong>Identifikasi Nilai:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; [H⁺] = 2 &times; 10⁻³ M, log 2 &asymp; 0.3</p>
                        <p>2. <strong>Substitusikan ke Rumus:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; pH = -log[H⁺] = -log(2 &times; 10⁻³)</p>
                        <p>3. <strong>Gunakan Sifat Logaritma Perkalian: log(a &middot; b) = log a + log b</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; pH = -(log 2 + log 10⁻³)</p>
                        <p>4. <strong>Keluarkan eksponen log 10⁻³ = -3:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; pH = -(log 2 + (-3)) = -(log 2 - 3)</p>
                        <p>5. <strong>Substitusikan log 2 &asymp; 0.3:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; pH = -(0.3 - 3) = -(-2.7) = 2.7.</p>
                      </div>
                    )}
                  </div>

                  {/* Variasi Lat 1.6 No 2 */}
                  <div className="bg-yellow-50/60 border-t-2 border-dashed border-yellow-200 pt-3 space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <p className="font-sans text-xs text-slate-700 leading-relaxed">
                        ✍️ <strong className="text-amber-800 font-extrabold">Variasi Mandiri (Angka Baru):</strong>
                        <br />Derajat keasaman larutan dirumuskan pH = -log[H⁺]. Jika konsentrasi hidrogen dalam minuman ringan adalah [H⁺] = 4 &times; 10⁻³ M, dan diketahui log 2 &asymp; 0.3 (sehingga log 4 = 2 &middot; log 2 &asymp; 0.6), hitunglah nilai pH minuman tersebut!
                      </p>
                      <button onClick={() => toggleSolution("lat16_2_var")} className="bg-amber-700 hover:bg-amber-800 text-white font-mono text-[9px] px-2 py-1 rounded cursor-pointer font-bold shrink-0">
                        {openSolutions["lat16_2_var"] ? "TUTUP SOAL BARU" : "SOLUSI SOAL BARU"}
                      </button>
                    </div>
                    {openSolutions["lat16_2_var"] && (
                      <div className="bg-amber-950 text-amber-100 p-4 rounded-lg font-mono text-xs space-y-3 border border-amber-900 animate-fade-in leading-relaxed">
                        <p className="text-amber-300 font-sans font-bold border-b border-amber-900 pb-1">📐 Langkah Penyelesaian Lengkap (Variasi Angka Baru):</p>
                        <p>1. <strong>Identifikasi Nilai:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; [H⁺] = 4 &times; 10⁻³ M, log 4 = 2 &middot; log 2 &asymp; 0.6</p>
                        <p>2. <strong>Substitusikan ke Rumus:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; pH = -log(4 &times; 10⁻³)</p>
                        <p>3. <strong>Pecah logaritma perkalian:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; pH = -(log 4 + log 10⁻³)</p>
                        <p>&nbsp;&nbsp;&nbsp; pH = -(0.6 - 3)</p>
                        <p>4. <strong>Hitung hasil akhir:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; pH = -(-2.4) = 2.4.</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    )}

      {/* TAB 2: CALCULATOR EXPLORATION */}
      {activeTab === "calculator" && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 animate-fade-in">
          {/* Controls Panel */}
          <div className="neo-card bg-white md:col-span-5 p-6 space-y-4">
            <h3 className="font-display font-black text-sm text-[--color-brand-coal] mb-3 flex items-center gap-1.5">
              <Calculator className="w-5 h-5 text-[--color-brand-pink]" /> KALKULATOR LOGARITMA
            </h3>

            {/* Inputs */}
            <div className="space-y-4">
              <div>
                <label className="block font-sans font-bold text-xs text-slate-600 mb-1">
                  Basis Logaritma (a):
                </label>
                <div className="flex gap-2">
                  {[2, 3, 5, 10].map((bVal) => (
                    <button
                      key={bVal}
                      onClick={() => setBase(bVal)}
                      className={`flex-1 py-1.5 font-mono text-xs font-bold border-2 border-[--color-brand-coal] rounded-lg transition-all ${base === bVal ? "bg-[--color-brand-yellow]" : "bg-white text-slate-500"}`}
                    >
                      {bVal}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-sans font-bold text-xs text-slate-600 mb-1">
                  Numerus (b):
                </label>
                <input
                  type="number"
                  value={customNumerus}
                  onChange={(e) => {
                    const valStr = e.target.value;
                    setCustomNumerus(valStr);
                    const valNum = Number(valStr);
                    if (valNum > 0) {
                      setNumerus(valNum);
                    }
                  }}
                  className="neo-input font-mono text-sm py-2"
                  min="0.001"
                  step="any"
                />
                <span className="text-[10px] text-slate-400 font-medium">Numerus harus bilangan positif (b &gt; 0).</span>
              </div>
            </div>

            {/* Visualizer Equation Box */}
            <div className="bg-slate-900 text-white p-4 rounded-xl border-2 border-slate-950 shadow-[2px_2px_0px_0px_var(--color-brand-coal)]">
              <span className="text-[9px] font-bold text-slate-400 block uppercase tracking-wider">HUBUNGAN TIMBAL BALIK:</span>
              <p className="font-display font-black text-xl text-yellow-300 mt-1">
                {base}log({numerus}) = {calculatedLogVal.toFixed(4).replace(/\.?0+$/, "")}
              </p>
              <p className="text-xs text-slate-300 font-mono mt-1.5 pt-1.5 border-t border-slate-800">
                Sama artinya dengan: <strong className="text-white">{base} pangkat {calculatedLogVal.toFixed(4).replace(/\.?0+$/, "")} &asymp; {numerus}</strong>
              </p>
            </div>
          </div>

          {/* Sifat Sifat Visualization */}
          <div className="md:col-span-7 space-y-4">
            <div className="neo-card bg-white p-6 shadow-[4px_4px_0px_0px_var(--color-brand-coal)]">
              <h3 className="font-display font-black text-sm text-[--color-brand-coal] mb-3 flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-[--color-brand-pink]" /> PENERAPAN SIFAT-SIFAT LOGARITMA (hlm 26)
              </h3>
              <p className="font-sans text-xs text-slate-500 mb-4">
                Berikut adalah contoh kalkulasi sifat logaritma yang berlaku untuk basis {base} dan numerus {numerus}:
              </p>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                {getSifatExplanation()}
              </div>

              {/* Informative tips */}
              <div className="mt-4 p-4 bg-emerald-50 text-slate-700 text-xs rounded-xl border border-emerald-200 leading-relaxed font-sans font-medium flex items-start gap-2">
                <HelpCircle className="w-5 h-5 text-[--color-brand-green] shrink-0" />
                <div>
                  <strong>Tip Logaritma:</strong> Logaritma dengan basis 10 biasanya tidak ditulis basisnya. Contoh: ¹⁰log 100 ditulis <strong>log 100 = 2</strong>.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: MATCHING GAME */}
      {activeTab === "game" && (
        <div className="neo-card bg-white p-6 sm:p-10 max-w-4xl mx-auto space-y-8 animate-fade-in">
          <div className="text-center space-y-2">
            <h3 className="font-display font-black text-xl text-[--color-brand-coal]">
              MATCHING CARD GAME: EKSPONEN vs LOGARITMA
            </h3>
            <p className="font-sans font-medium text-slate-500 text-sm">
              Klik satu kartu dari kolom kiri (Eksponen) kemudian klik pasangan yang cocok di kolom kanan (Logaritma).
            </p>
          </div>

          {/* Game Board */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            {/* Left Column: Exponents */}
            <div className="space-y-3">
              <h4 className="font-display font-black text-xs text-[--color-brand-pink] uppercase tracking-wider mb-2 text-center">COLUMN A: EKSPONEN</h4>
              {EXP_CARDS.map((card) => {
                const isMatched = matchedIds.includes(card.id);
                const isSelected = selectedCond === card.id;

                return (
                  <button
                    key={card.id}
                    onClick={() => handleCondClick(card.id)}
                    disabled={isMatched}
                    className={`w-full p-4 rounded-xl text-left border-2 font-mono font-bold text-xs sm:text-sm transition-all flex justify-between items-center cursor-pointer ${
                      isMatched
                        ? "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed opacity-50"
                        : isSelected
                        ? "bg-[--color-brand-pink] text-white border-3 border-[--color-brand-coal] shadow-[2px_2px_0px_0px_var(--color-brand-coal)] translate-y-[-1px]"
                        : "bg-white hover:bg-slate-50 border-[--color-brand-coal]"
                    }`}
                  >
                    <span>{card.text}</span>
                    {isMatched && <span className="text-emerald-600">Matched ✔️</span>}
                  </button>
                );
              })}
            </div>

            {/* Right Column: Logarithms */}
            <div className="space-y-3">
              <h4 className="font-display font-black text-xs text-[--color-brand-yellow] uppercase tracking-wider mb-2 text-center">COLUMN B: LOGARITMA</h4>
              {LOG_CARDS.map((card) => {
                const isMatched = matchedIds.includes(card.matchId);
                const isSelected = selectedEq === card.id;

                return (
                  <button
                    key={card.id}
                    onClick={() => handleEqClick(card.id)}
                    disabled={isMatched}
                    className={`w-full p-4 rounded-xl text-left border-2 font-mono font-bold text-xs sm:text-sm transition-all flex justify-between items-center cursor-pointer ${
                      isMatched
                        ? "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed opacity-50"
                        : isSelected
                        ? "bg-[--color-brand-yellow] text-[--color-brand-coal] border-3 border-[--color-brand-coal] shadow-[2px_2px_0px_0px_var(--color-brand-coal)] translate-y-[-1px]"
                        : "bg-white hover:bg-slate-50 border-[--color-brand-coal]"
                    }`}
                  >
                    <span>{card.text}</span>
                    {isMatched && <span className="text-emerald-600">Matched ✔️</span>}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Match Messages */}
          {matchMessage && (
            <div className="p-4 bg-slate-50 border-2 border-[--color-brand-coal] rounded-xl text-center font-sans font-bold text-slate-700 animate-fade-in">
              {matchMessage}
            </div>
          )}

          {/* Reset / Finish Controls */}
          <div className="flex justify-center gap-4">
            <button
              onClick={handleResetGame}
              className="neo-btn-sm bg-white text-[--color-brand-coal] font-bold text-xs"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Reset Game
            </button>
          </div>
        </div>
      )}

      {/* TAB 4: CHALLENGE KUIS LOGARITMA */}
      {activeTab === "challenge" && (
        <div className="neo-card bg-white p-6 sm:p-10 max-w-3xl mx-auto space-y-6 animate-fade-in">
          {!quizFinished ? (
            <div className="space-y-6">
              {/* Question progress bar */}
              <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border-2 border-[--color-brand-coal]">
                <span className="font-mono text-xs font-bold text-slate-500">
                  PERTANYAAN {currentQuestion + 1} DARI {QUIZ_QUESTIONS.length}
                </span>
                <span className="font-display font-extrabold text-xs text-[--color-brand-pink] bg-[--color-brand-pink]/10 px-2 py-0.5 rounded border border-[--color-brand-pink]/20">
                  SKOR: {score}
                </span>
              </div>

              {/* Question Text */}
              <div className="bg-[--color-brand-yellow]/10 border-3 border-[--color-brand-coal] p-5 rounded-xl">
                <p className="font-sans font-extrabold text-slate-800 text-sm sm:text-base leading-relaxed">
                  {QUIZ_QUESTIONS[currentQuestion].question}
                </p>
              </div>

              {/* Options Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {QUIZ_QUESTIONS[currentQuestion].options.map((opt, idx) => {
                  let btnStyle = "border-2 border-[--color-brand-coal] hover:bg-slate-50";
                  if (showExplanation) {
                    if (idx === QUIZ_QUESTIONS[currentQuestion].correctIndex) {
                      btnStyle = "bg-[--color-brand-green] text-[--color-brand-coal] border-3 border-[--color-brand-coal] font-black shadow-[2px_2px_0px_0px_var(--color-brand-coal)]";
                    } else if (idx === selectedOption) {
                      btnStyle = "bg-[--color-brand-pink] text-white border-3 border-[--color-brand-coal] font-black shadow-[2px_2px_0px_0px_var(--color-brand-coal)]";
                    } else {
                      btnStyle = "opacity-50 border-2 border-slate-200 cursor-not-allowed";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleOptionClick(idx)}
                      disabled={showExplanation}
                      className={`p-4 rounded-xl text-left font-mono font-bold text-xs sm:text-sm transition-all cursor-pointer flex justify-between items-center ${btnStyle}`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="inline-block w-6 h-6 rounded-full bg-[--color-brand-coal] text-white text-[10px] text-center leading-5 shrink-0 font-display">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{opt}</span>
                      </div>
                      {showExplanation && idx === QUIZ_QUESTIONS[currentQuestion].correctIndex && (
                        <span className="text-emerald-800 text-xs font-display">Benar ✔️</span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Hint section */}
              {!showExplanation && (
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pt-2">
                  <div className="text-slate-400 text-xs font-medium flex items-center gap-1">
                    <HelpCircle className="w-4 h-4 shrink-0 text-[--color-brand-pink]" />
                    <span>Petunjuk Alge-Bot: {QUIZ_QUESTIONS[currentQuestion].hint}</span>
                  </div>
                  <button
                    onClick={onBack}
                    className="text-slate-500 hover:text-slate-800 font-mono text-xs font-bold underline flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <ArrowLeft className="w-3 h-3" /> Kembali ke Menu
                  </button>
                </div>
              )}

              {/* Explanation section */}
              {showExplanation && (
                <div className="p-4 bg-slate-50 border-2 border-[--color-brand-coal] rounded-xl space-y-3 animate-fade-in">
                  <p className="text-xs sm:text-sm font-sans font-semibold text-slate-700 leading-relaxed">
                    💡 <strong>Pembahasan:</strong> {QUIZ_QUESTIONS[currentQuestion].explanation}
                  </p>
                  <div className="flex justify-between items-center">
                    <button
                      onClick={onBack}
                      className="text-slate-500 hover:text-slate-800 font-mono text-xs font-bold underline flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      <ArrowLeft className="w-3 h-3" /> Kembali ke Menu
                    </button>
                    <button
                      onClick={handleNextQuestion}
                      className="neo-btn bg-[--color-brand-pink] text-[--color-brand-coal] font-display font-black text-xs"
                    >
                      {currentQuestion + 1 < QUIZ_QUESTIONS.length ? "Lanjut Pertanyaan" : "Selesaikan Misi"} <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-8 space-y-6 max-w-md mx-auto">
              <span className="text-5xl animate-bounce inline-block">🧙‍♂️</span>
              <h3 className="font-display font-black text-2xl text-[--color-brand-coal]">
                MISI 2 BERHASIL DILEWATI!
              </h3>
              <p className="font-sans font-semibold text-slate-600 text-sm leading-relaxed">
                Luar biasa kawan! Kamu berhasil menyelesaikan tantangan kuis logaritma tingkat lanjut dengan skor sempurna <strong>{score} / {QUIZ_QUESTIONS.length}</strong>. Piala Penyihir Logaritma milikmu sekarang!
              </p>

              <div className="flex flex-col sm:flex-row justify-center gap-3">
                <button
                  onClick={handleResetQuiz}
                  className="neo-btn-sm bg-white text-[--color-brand-coal] font-bold text-xs"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Ulang Kuis
                </button>
                <button
                  onClick={onBack}
                  className="neo-btn-sm bg-[--color-brand-green] text-[--color-brand-coal] font-display font-black text-xs"
                >
                  Kembali ke Menu Utama
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
