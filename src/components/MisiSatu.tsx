import React, { useState } from "react";
import { KarakterMaskot } from "./KarakterMaskot";
import { ArrowLeft, ArrowRight, RefreshCw, HelpCircle, BookOpen, Sparkles, Calculator, Layers } from "lucide-react";

interface MisiSatuProps {
  onComplete: () => void;
  onBack: () => void;
  onNext?: () => void;
}

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  hint: string;
  explanation: string;
}

// Questions taken directly from the Dicky Susanto textbook examples & exercises!
const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Sederhanakan bentuk eksponen berikut (Contoh 1, hlm 8): (2⁵ × 2³) / 2²",
    options: [
      "2⁴",
      "2⁶",
      "2⁸",
      "2¹⁰"
    ],
    correctIndex: 1, // 2^6
    hint: "Gunakan sifat aᵐ × aⁿ = aᵐ⁺ⁿ dan aᵐ / aⁿ = aᵐ⁻ⁿ. Jadi hitung 2⁵⁺³⁻².",
    explanation: "Tepat sekali! Menurut Sifat 1 & 2: (2⁵ × 2³) / 2² = 2⁵⁺³ / 2² = 2⁸ / 2² = 2⁸⁻² = 2⁶ = 64."
  },
  {
    id: 2,
    question: "Sederhanakan bentuk eksponen pecahan berikut (Contoh 2, hlm 8): (x¹/³)² × x⁴/³",
    options: [
      "x⁵/³",
      "x",
      "x²",
      "x³"
    ],
    correctIndex: 2, // x^2
    hint: "Gunakan sifat (aᵐ)ⁿ = aᵐ·ⁿ terlebih dahulu, lalu jumlahkan pangkatnya.",
    explanation: "Luar biasa! (x¹/³)² × x⁴/³ = x²/³ × x⁴/³. Menggunakan Sifat 1, kita jumlahkan pangkatnya: x^(²/³ ⁺ ⁴/³) = x⁶/³ = x²."
  },
  {
    id: 3,
    question: "Bakteri E.coli membelah menjadi 2 setiap 15 menit (Latihan 1.2 hlm 15). Jika mula-mula terdapat 50 bakteri, berapakah banyak bakteri setelah 1 jam?",
    options: [
      "200 bakteri",
      "400 bakteri",
      "800 bakteri",
      "1.600 bakteri"
    ],
    correctIndex: 2, // 50 * 2^4 = 800
    hint: "1 jam terdiri atas 4 fase pembelahan (1 jam / 15 menit). Model fungsinya adalah f(n) = 50 × 2ⁿ dengan n = 4.",
    explanation: "Hebat! Fase pembelahan (n) = 60 menit / 15 menit = 4. Maka f(4) = 50 × 2⁴ = 50 × 16 = 800 bakteri."
  },
  {
    id: 4,
    question: "Dua ratus mg zat disuntikkan ke tubuh pasien kanker paru-paru (Latihan 1.3 hlm 18). Setiap jam, 50% zat dikeluarkan dari tubuh. Berapa mg zat yang masih tersisa setelah 5 jam?",
    options: [
      "25 mg",
      "12,5 mg",
      "6,25 mg",
      "3,125 mg"
    ],
    correctIndex: 2, // 200 * (0.5)^5 = 6.25
    hint: "Ini kasus Peluruhan Eksponensial dengan rumus f(x) = 200 × (0,5)ˣ dengan x = 5 jam.",
    explanation: "Sempurna! Formula peluruhan: f(5) = 200 × (0,5)⁵ = 200 × (1/32) = 6,25 mg. Sisa zat setelah 5 jam adalah 6,25 mg."
  },
  {
    id: 5,
    question: "Rasionalkan bentuk pecahan akar berikut (Latihan 1.4 No 2b, hlm 21): 2 / (√3 + √5)",
    options: [
      "√5 - √3",
      "√3 - √5",
      "2(√5 - √3)",
      "√3 + √5"
    ],
    correctIndex: 0, // √5 - √3
    hint: "Kalikan pembilang dan penyebut dengan sekawan penyebutnya yaitu (√3 - √5), lalu sederhanakan.",
    explanation: "Luar biasa! Kalikan dengan (√3 - √5)/(√3 - √5). Pembilang menjadi 2(√3 - √5), penyebut menjadi 3 - 5 = -2. Diperoleh 2(√3 - √5) / -2 = -(√3 - √5) = √5 - √3."
  }
];

export const MisiSatu: React.FC<MisiSatuProps> = ({ onComplete, onBack, onNext }) => {
  const [activeTab, setActiveTab] = useState<"simulator" | "materi" | "challenge">("simulator");

  // Interactive Materi Explorer States
  const [selectedSifat, setSelectedSifat] = useState<string>("s1");
  const [materiA, setMateriA] = useState<number>(2);
  const [materiB, setMateriB] = useState<number>(3);
  const [materiM, setMateriM] = useState<number>(3);
  const [materiN, setMateriN] = useState<number>(2);
  const [materiMode, setMateriMode] = useState<"interactive" | "buku">("interactive");
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});

  const toggleSolution = (id: string) => {
    setOpenSolutions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Simulator States
  const [simType, setSimType] = useState<"growth" | "decay">("growth");
  const [initValue, setInitValue] = useState<number>(30); // Default Contoh 3 (30 bakteri)
  const [factor, setFactor] = useState<number>(2); // membelah menjadi 2
  const [timeStep, setTimeStep] = useState<number>(30); // setiap 30 menit
  const [totalHours, setTotalHours] = useState<number>(5); // 5 jam

  // Challenge States
  const [currentQuestion, setCurrentQuestion] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  // Growth / Decay calculation
  const totalMinutes = totalHours * 60;
  const numFases = timeStep > 0 ? Math.floor(totalMinutes / timeStep) : 0;
  
  const calculateFaseValue = (fase: number) => {
    if (simType === "growth") {
      return initValue * Math.pow(factor, fase);
    } else {
      // Peluruhan, e.g. 1/factor per fase, or factor as a multiplier < 1
      const decayRate = factor >= 1 ? 1 / factor : factor;
      return initValue * Math.pow(decayRate, fase);
    }
  };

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
      onComplete(); // Trigger achievement unlock
    }
  };

  const handleResetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setShowExplanation(false);
    setScore(0);
    setQuizFinished(false);
  };

  // Preset loading helpers
  const loadContoh3Growth = () => {
    setSimType("growth");
    setInitValue(30);
    setFactor(2);
    setTimeStep(30);
    setTotalHours(5);
  };

  const loadContoh5Decay = () => {
    setSimType("decay");
    setInitValue(50);
    setFactor(2); // luruh menjadi setengahnya (1/2)
    setTimeStep(60); // setiap 1 jam
    setTotalHours(3);
  };

  return (
    <div className="p-4 sm:p-8 max-w-5xl mx-auto space-y-8">
      {/* Navigation Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <button onClick={onBack} className="neo-btn-sm bg-white text-[--color-brand-coal] shrink-0">
          <ArrowLeft className="w-4 h-4" /> Kembali ke Menu
        </button>
        <span className="font-mono font-bold text-xs sm:text-sm bg-[--color-brand-blue]/20 border-2 border-[--color-brand-coal] px-3 py-1 rounded-full text-[--color-brand-coal]">
          Misi 1: Eksponen & Bentuk Akar (Grade X)
        </span>
      </div>

      {/* Mascot Advice */}
      <div className="flex justify-center md:justify-start">
        <KarakterMaskot
          expression={activeTab === "challenge" ? "thinking" : "talking"}
          bubbleText={
            activeTab === "simulator"
              ? "Ubah parameter di simulator ini untuk melihat tabel pertumbuhan atau peluruhan eksponensial! Kamu bisa me-load Contoh 3 (Pertumbuhan Bakteri) dan Contoh 5 (Peluruhan Obat) langsung dari buku paket kita!"
              : activeTab === "materi"
              ? "Di sini kamu bisa mempelajari ringkasan lengkap Sifat-sifat Eksponen dan cara merasionalkan Bentuk Akar yang tertulis rapi di dalam buku paket Dicky Susanto, dkk (2021)."
              : "Ayo buktikan kehebatanmu! Jawab kuis eksponen & bentuk akar ini berdasarkan materi buku untuk mengunci piala pertamamu!"
          }
          size="md"
        />
      </div>

      {/* Responsive Tabs */}
      <div className="grid grid-cols-3 gap-2 border-b-4 border-[--color-brand-coal] pb-2">
        <button
          onClick={() => setActiveTab("simulator")}
          className={`py-2 sm:py-3 font-display font-extrabold text-xs sm:text-base rounded-t-xl transition-all cursor-pointer ${
            activeTab === "simulator"
              ? "bg-[--color-brand-pink] text-[--color-brand-coal] border-x-4 border-t-4 border-[--color-brand-coal] translate-y-[2px] z-10"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          📈 Simulator Eksponen
        </button>
        <button
          onClick={() => setActiveTab("materi")}
          className={`py-2 sm:py-3 font-display font-extrabold text-xs sm:text-base rounded-t-xl transition-all cursor-pointer ${
            activeTab === "materi"
              ? "bg-[--color-brand-blue] text-[--color-brand-coal] border-x-4 border-t-4 border-[--color-brand-coal] translate-y-[2px] z-10"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          📚 Rangkuman Buku
        </button>
        <button
          onClick={() => setActiveTab("challenge")}
          className={`py-2 sm:py-3 font-display font-extrabold text-xs sm:text-base rounded-t-xl transition-all cursor-pointer ${
            activeTab === "challenge"
              ? "bg-[--color-brand-yellow] text-[--color-brand-coal] border-x-4 border-t-4 border-[--color-brand-coal] translate-y-[2px] z-10"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          ⚡ Tantangan Kuis
        </button>
      </div>

      {/* TAB 1: SIMULATOR EKSPOEN */}
      {activeTab === "simulator" && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 animate-fade-in">
          {/* Controls Panel (5 cols) */}
          <div className="neo-card bg-white md:col-span-5 p-6 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className="font-display font-black text-lg text-[--color-brand-coal] mb-4 flex items-center gap-2">
                <Calculator className="w-5 h-5 text-[--color-brand-pink]" /> PARAMETER SIMULATOR
              </h3>

              {/* Preset Buttons */}
              <div className="space-y-2 pb-4 border-b border-slate-100">
                <span className="text-[10px] font-bold text-slate-400 block uppercase">PRESET DARI BUKU PAKET:</span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={loadContoh3Growth}
                    className="p-2 border-2 border-[--color-brand-coal] rounded-xl font-sans font-bold text-xs bg-emerald-50 hover:bg-emerald-100 text-slate-700 transition-all flex flex-col items-center cursor-pointer text-center"
                  >
                    <span>📈 Bakteri (Contoh 3)</span>
                    <span className="text-[9px] text-slate-400">f(x) = 30 × 2ˣ</span>
                  </button>
                  <button
                    onClick={loadContoh5Decay}
                    className="p-2 border-2 border-[--color-brand-coal] rounded-xl font-sans font-bold text-xs bg-rose-50 hover:bg-rose-100 text-slate-700 transition-all flex flex-col items-center cursor-pointer text-center"
                  >
                    <span>📉 Obat (Contoh 5)</span>
                    <span className="text-[9px] text-slate-400">f(x) = 50 × (1/2)ˣ</span>
                  </button>
                </div>
              </div>

              {/* Mode Selection */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-500 block">TIPE SIMULASI:</span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => { setSimType("growth"); if(factor < 1) setFactor(2); }}
                    className={`py-2 border-2 border-[--color-brand-coal] rounded-xl font-display font-bold text-xs cursor-pointer transition-all ${simType === "growth" ? "bg-[--color-brand-green] text-[--color-brand-coal]" : "bg-white text-slate-400"}`}
                  >
                    📈 Pertumbuhan
                  </button>
                  <button
                    onClick={() => { setSimType("decay"); }}
                    className={`py-2 border-2 border-[--color-brand-coal] rounded-xl font-display font-bold text-xs cursor-pointer transition-all ${simType === "decay" ? "bg-[--color-brand-pink] text-white" : "bg-white text-slate-400"}`}
                  >
                    📉 Peluruhan
                  </button>
                </div>
              </div>

              {/* Inputs */}
              <div className="space-y-3">
                <div>
                  <label className="block font-sans font-bold text-xs text-slate-600 mb-1">
                    Nilai/Jumlah Awal (fase 0):
                  </label>
                  <input
                    type="number"
                    value={initValue}
                    onChange={(e) => setInitValue(Math.max(1, Number(e.target.value)))}
                    className="neo-input font-mono text-sm py-2"
                    min="1"
                  />
                </div>

                <div>
                  <label className="block font-sans font-bold text-xs text-slate-600 mb-1">
                    {simType === "growth" ? "Faktor Pengali (Kelipatan):" : "Faktor Pembagi (Penyusutan):"}
                  </label>
                  <input
                    type="number"
                    value={factor}
                    onChange={(e) => setFactor(Math.max(0.1, Number(e.target.value)))}
                    className="neo-input font-mono text-sm py-2"
                    step="0.5"
                    min="0.1"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-sans font-bold text-xs text-slate-600 mb-1">
                      Waktu per Fase (Mnt):
                    </label>
                    <input
                      type="number"
                      value={timeStep}
                      onChange={(e) => setTimeStep(Math.max(1, Number(e.target.value)))}
                      className="neo-input font-mono text-sm py-2"
                      min="1"
                    />
                  </div>
                  <div>
                    <label className="block font-sans font-bold text-xs text-slate-600 mb-1">
                      Total Waktu (Jam):
                    </label>
                    <input
                      type="number"
                      value={totalHours}
                      onChange={(e) => setTotalHours(Math.max(1, Number(e.target.value)))}
                      className="neo-input font-mono text-sm py-2"
                      min="1"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Live Model Function Formula */}
            <div className="bg-slate-900 text-white p-4 rounded-xl space-y-1.5 border-2 border-slate-950 shadow-[2px_2px_0px_0px_var(--color-brand-coal)] mt-4">
              <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">MODEL MATEMATIKA:</span>
              <p className="font-display font-black text-lg text-yellow-300">
                f(x) = {initValue} × ({simType === "growth" ? factor : factor >= 1 ? `1/${factor}` : factor})ˣ
              </p>
              <div className="text-[11px] text-slate-300 font-mono">
                <p>Total Fase (x) = {numFases} kali</p>
                <p className="text-white font-bold mt-1">
                  Hasil Akhir: {calculateFaseValue(numFases).toLocaleString("id-ID", { maximumFractionDigits: 2 })}
                </p>
              </div>
            </div>
          </div>

          {/* Results Table & Graph visualization (7 cols) */}
          <div className="md:col-span-7 space-y-4">
            <div className="neo-card bg-white p-4 shadow-[4px_4px_0px_0px_var(--color-brand-coal)]">
              <h3 className="font-display font-black text-sm text-[--color-brand-coal] mb-3 flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-[--color-brand-pink]" /> TABEL PERKEMBANGAN TIAP FASE
              </h3>

              <div className="overflow-x-auto border-2 border-[--color-brand-coal] rounded-xl">
                <table className="w-full text-left font-mono text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-100 border-b-2 border-[--color-brand-coal]">
                      <th className="p-3 border-r-2 border-[--color-brand-coal] text-center">Fase (x)</th>
                      <th className="p-3 border-r-2 border-[--color-brand-coal]">Waktu Relatif</th>
                      <th className="p-3">Hasil f(x)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Array.from({ length: Math.min(8, numFases + 1) }).map((_, fase) => {
                      const calculatedVal = calculateFaseValue(fase);
                      const relativeTime = fase * timeStep;
                      const hrs = Math.floor(relativeTime / 60);
                      const mins = relativeTime % 60;
                      const timeStr = hrs > 0 ? `${hrs} Jam ${mins} Menit` : `${mins} Menit`;

                      return (
                        <tr key={fase} className="border-b border-slate-200 hover:bg-slate-50 font-semibold">
                          <td className="p-3 border-r-2 border-[--color-brand-coal] text-center bg-slate-50">{fase}</td>
                          <td className="p-3 border-r-2 border-[--color-brand-coal] text-slate-500">
                            {fase === 0 ? "Awal Pengamatan" : timeStr}
                          </td>
                          <td className="p-3 text-[--color-brand-coal] font-black">
                            {calculatedVal.toLocaleString("id-ID", { maximumFractionDigits: 3 })}
                          </td>
                        </tr>
                      );
                    })}
                    {numFases >= 8 && (
                      <tr className="bg-slate-50 font-bold text-slate-400">
                        <td colSpan={3} className="p-2.5 text-center italic border-t border-slate-200">
                          ... (disembunyikan demi kerapian, total {numFases} fase) ...
                        </td>
                      </tr>
                    )}
                    {numFases >= 8 && (
                      <tr className="font-bold border-t-2 border-[--color-brand-coal] bg-yellow-50">
                        <td className="p-3 border-r-2 border-[--color-brand-coal] text-center">{numFases}</td>
                        <td className="p-3 border-r-2 border-[--color-brand-coal] text-slate-700">Fase Akhir ({totalHours} Jam)</td>
                        <td className="p-3 text-[--color-brand-coal] font-black">
                          {calculateFaseValue(numFases).toLocaleString("id-ID", { maximumFractionDigits: 3 })}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Dynamic bar charts preview inside canvas */}
              <div className="mt-4 p-4 bg-slate-50 border-2 border-[--color-brand-coal] rounded-xl space-y-3 shadow-[2px_2px_0px_0px_var(--color-brand-coal)]">
                <div className="flex justify-between items-center border-b-2 border-dashed border-slate-200 pb-2">
                  <span className="text-[10px] font-mono text-slate-700 block font-bold uppercase tracking-wider">
                    GRAFIK NILAI PERBANDINGAN FASE (F0 s.d F{Math.min(5, numFases)}):
                  </span>
                  <span className="text-[9px] font-mono text-slate-500 font-bold">
                    *Nilai tertera pada garis/batang
                  </span>
                </div>

                {/* Chart Container with Left Y-Axis labels and Main Bars Area */}
                {(() => {
                  const chartFases = Array.from({ length: Math.min(6, numFases + 1) });
                  const maxVal = calculateFaseValue(Math.min(5, numFases)) || 1;
                  const formatYVal = (v: number) => {
                    if (v >= 1000) return (v / 1000).toFixed(1).replace(".0", "") + "k";
                    return v.toFixed(1).replace(".0", "");
                  };

                  return (
                    <div className="space-y-1">
                      {/* Flex wrapper for Y-axis + Bars area */}
                      <div className="flex h-44 items-stretch">
                        {/* Y-Axis Grid labels (0%, 25%, 50%, 75%, 100%) */}
                        <div className="w-12 flex flex-col justify-between text-right pr-2 text-[9px] font-mono font-bold text-slate-500 select-none h-40 mt-1.5">
                          {[100, 75, 50, 25, 0].map((percent) => {
                            const yVal = (maxVal * percent) / 100;
                            return (
                              <div key={percent} className="h-0 flex items-center justify-end">
                                {formatYVal(yVal)}
                              </div>
                            );
                          })}
                        </div>

                        {/* Bars Area */}
                        <div className="flex-1 relative border-l-2 border-b-2 border-[--color-brand-coal] h-40 flex items-end justify-around px-2 bg-white/40 mt-1.5">
                          {/* Horizontal Gridlines in Background */}
                          <div className="absolute inset-0 pointer-events-none flex flex-col justify-between h-40">
                            {[100, 75, 50, 25, 0].map((percent) => (
                              <div
                                key={percent}
                                className={`w-full border-t border-slate-200 ${percent === 0 ? "border-transparent" : "border-dashed"}`}
                              />
                            ))}
                          </div>

                          {/* Render Bars */}
                          {chartFases.map((_, fase) => {
                            const val = calculateFaseValue(fase);
                            const percentage = maxVal > 0 ? (val / maxVal) * 100 : 0;

                            return (
                              <div key={fase} className="flex-1 flex flex-col items-center h-full justify-end relative group z-10 mx-1">
                                {/* Value displayed on top of the bar */}
                                <div
                                  style={{ bottom: `${percentage}%` }}
                                  className="absolute mb-1 text-center text-[9px] font-mono font-black text-slate-700 bg-white/95 border border-slate-200 rounded px-1 shadow-sm whitespace-nowrap"
                                >
                                  {val.toLocaleString("id-ID", { maximumFractionDigits: 1 })}
                                </div>

                                {/* Bar shape */}
                                <div
                                  style={{ height: `${Math.max(5, percentage)}%` }}
                                  className={`w-full max-w-[32px] rounded-t border-t-2 border-x-2 border-[--color-brand-coal] shadow-sm transition-all duration-300 ${
                                    simType === "growth" ? "bg-[--color-brand-green]" : "bg-[--color-brand-pink]"
                                  }`}
                                ></div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* X-Axis labels underneath */}
                      <div className="flex">
                        {/* Offset for Y-Axis labels */}
                        <div className="w-12 shrink-0"></div>
                        {/* X-Axis labels */}
                        <div className="flex-1 flex justify-around px-2">
                          {chartFases.map((_, fase) => (
                            <div key={fase} className="w-full max-w-[32px] text-center text-[10px] font-mono font-black text-slate-600 mt-1">
                              F{fase}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MATERI RANGKUMAN BUKU */}
      {activeTab === "materi" && (
        <div className="space-y-6 w-full animate-fade-in">
          {/* Segmented Control */}
          <div className="flex bg-slate-100 p-1.5 rounded-2xl border-2 border-[--color-brand-coal] max-w-xl mx-auto shadow-[2px_2px_0px_0px_var(--color-brand-coal)]">
            <button
              onClick={() => setMateriMode("interactive")}
              className={`flex-1 py-2.5 text-xs font-black rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer ${
                materiMode === "interactive"
                  ? "bg-[--color-brand-yellow] border-2 border-[--color-brand-coal] text-[--color-brand-coal] shadow-[1px_1px_0px_0px_var(--color-brand-coal)]"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              🛠️ Simulasi Sifat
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
              {/* Left Column: Sidebar List (4 cols) */}
              <div className="md:col-span-4 space-y-2">
                <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider mb-2">PILIH SIFAT & MATERI:</span>
            <div className="flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-2 md:pb-0 scrollbar-none">
              {[
                { id: "s1", label: "Sifat 1: Perkalian", icon: "⭐", formula: "aᵐ × aⁿ = aᵐ⁺ⁿ" },
                { id: "s2", label: "Sifat 2: Pembagian", icon: "➕", formula: "aᵐ / aⁿ = aᵐ⁻ⁿ" },
                { id: "s3", label: "Sifat 3: Perpangkatan", icon: "⚡", formula: "(aᵐ)ⁿ = aᵐ×ⁿ" },
                { id: "s4", label: "Sifat 4: Kali Berpangkat", icon: "🔥", formula: "(a·b)ᵐ = aᵐ · bᵐ" },
                { id: "s5", label: "Sifat 5: Bagi Berpangkat", icon: "📐", formula: "(a/b)ᵐ = aᵐ / bᵐ" },
                { id: "s6", label: "Sifat 6: Pangkat Nol", icon: "⭕", formula: "a⁰ = 1 (a ≠ 0)" },
                { id: "s7", label: "Sifat 7: Pangkat Negatif", icon: "❄️", formula: "a⁻ⁿ = 1/aⁿ" },
                { id: "s8", label: "Sifat 8: Pangkat Pecahan", icon: "💎", formula: "aᵐ/ⁿ = ⁿ√aᵐ" },
                { id: "akar", label: "Bentuk Akar & Merasional", icon: "🪵", formula: "c / (√a + √b)" },
                { id: "cerita", label: "Soal Cerita Eksponen", icon: "📖", formula: "Pertumbuhan & Peluruhan" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedSifat(item.id)}
                  className={`w-48 md:w-full p-3 rounded-xl border-2 text-left font-sans text-xs sm:text-sm font-bold transition-all cursor-pointer shrink-0 flex flex-col justify-between ${
                    selectedSifat === item.id
                      ? "bg-[--color-brand-pink] text-[--color-brand-coal] border-4 border-[--color-brand-coal] shadow-[2px_2px_0px_0px_var(--color-brand-coal)] translate-y-[-1px]"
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

          {/* Right Column: Detailed Explorer & Step-by-Step Calculator (8 cols) */}
          <div className="md:col-span-8 space-y-6">
            <div className="neo-card bg-white p-6 sm:p-8 space-y-6">
              {/* Render Sifat 1 */}
              {selectedSifat === "s1" && (
                <div className="space-y-4">
                  <div className="border-b-4 border-[--color-brand-coal] pb-3">
                    <span className="text-[10px] font-bold text-[--color-brand-pink] uppercase tracking-wider block">Sifat 1: Perkalian Eksponen</span>
                    <h4 className="font-display font-black text-xl sm:text-2xl text-[--color-brand-coal] mt-1">
                      aᵐ &middot; aⁿ = aᵐ⁺ⁿ
                    </h4>
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Jika kita mengalikan dua bilangan berpangkat dengan <strong>basis yang sama</strong> (yaitu <em>a</em>), maka hasil pangkat akhirnya adalah <strong>jumlah dari kedua pangkat tersebut</strong> (<em>m + n</em>).
                  </p>
                  
                  {/* Textbook Example */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase mb-1">CONTOH SOAL BUKU PAKET (Hlm 8):</span>
                    <p className="font-sans font-bold text-slate-800 text-xs sm:text-sm">
                      Sederhanakan bentuk eksponen berikut: 2⁵ &times; 2³
                    </p>
                    <div className="font-mono text-xs text-emerald-700 mt-2 space-y-1 bg-white p-2.5 rounded border border-slate-100">
                      <p>Langkah 1: Identifikasi basis (a = 2), pangkat m = 5, n = 3.</p>
                      <p>Langkah 2: Sesuai Sifat 1: 2⁵ &times; 2³ = 2⁵⁺³</p>
                      <p>Langkah 3: Hitung hasil tambah pangkat: 2⁸ = 256.</p>
                    </div>
                  </div>

                  {/* Interactive Demonstrator */}
                  <div className="bg-[--color-brand-yellow]/10 border-2 border-[--color-brand-coal] rounded-xl p-4 space-y-3">
                    <span className="text-[10px] font-mono font-bold text-[--color-brand-coal] block uppercase">📐 UJI COBA INTERAKTIF SIFAT 1:</span>
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Basis (a):</label>
                        <input type="number" value={materiA} onChange={(e) => setMateriA(Number(e.target.value))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Pangkat m:</label>
                        <input type="number" value={materiM} onChange={(e) => setMateriM(Number(e.target.value))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Pangkat n:</label>
                        <input type="number" value={materiN} onChange={(e) => setMateriN(Number(e.target.value))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" />
                      </div>
                    </div>
                    <div className="bg-slate-900 text-yellow-300 p-3 rounded font-mono text-xs space-y-1 border border-slate-950">
                      <p className="text-white font-bold">&gt; Proses Penyederhanaan:</p>
                      <p>{materiA}<sup>{materiM}</sup> &times; {materiA}<sup>{materiN}</sup> = {materiA}<sup>{materiM} + {materiN}</sup></p>
                      <p>= {materiA}<sup>{materiM + materiN}</sup></p>
                      <p className="text-emerald-400 font-bold">= {Math.pow(materiA, materiM + materiN).toLocaleString("id-ID")}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Render Sifat 2 */}
              {selectedSifat === "s2" && (
                <div className="space-y-4">
                  <div className="border-b-4 border-[--color-brand-coal] pb-3">
                    <span className="text-[10px] font-bold text-[--color-brand-pink] uppercase tracking-wider block">Sifat 2: Pembagian Eksponen</span>
                    <h4 className="font-display font-black text-xl sm:text-2xl text-[--color-brand-coal] mt-1">
                      aᵐ / aⁿ = aᵐ⁻ⁿ
                    </h4>
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Jika kita membagi dua bilangan berpangkat dengan <strong>basis yang sama</strong> (yaitu <em>a</em>), maka pangkat akhir pembilang dikurangi dengan pangkat penyebutnya (<em>m - n</em>).
                  </p>
                  
                  {/* Textbook Example */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase mb-1">CONTOH SOAL BUKU PAKET (Hlm 8):</span>
                    <p className="font-sans font-bold text-slate-800 text-xs sm:text-sm">
                      Sederhanakan bentuk eksponen berikut: 3⁶ / 3²
                    </p>
                    <div className="font-mono text-xs text-emerald-700 mt-2 space-y-1 bg-white p-2.5 rounded border border-slate-100">
                      <p>Langkah 1: Identifikasi basis (a = 3), pangkat pembilang m = 6, penyebut n = 2.</p>
                      <p>Langkah 2: Sesuai Sifat 2: 3⁶ / 3² = 3⁶⁻²</p>
                      <p>Langkah 3: Hitung hasil pengurangan pangkat: 3⁴ = 81.</p>
                    </div>
                  </div>

                  {/* Interactive Demonstrator */}
                  <div className="bg-[--color-brand-yellow]/10 border-2 border-[--color-brand-coal] rounded-xl p-4 space-y-3">
                    <span className="text-[10px] font-mono font-bold text-[--color-brand-coal] block uppercase">📐 UJI COBA INTERAKTIF SIFAT 2:</span>
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Basis (a):</label>
                        <input type="number" value={materiA} onChange={(e) => setMateriA(Number(e.target.value))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Pangkat m:</label>
                        <input type="number" value={materiM} onChange={(e) => setMateriM(Number(e.target.value))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Pangkat n:</label>
                        <input type="number" value={materiN} onChange={(e) => setMateriN(Number(e.target.value))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" />
                      </div>
                    </div>
                    <div className="bg-slate-900 text-yellow-300 p-3 rounded font-mono text-xs space-y-1 border border-slate-950">
                      <p className="text-white font-bold">&gt; Proses Penyederhanaan:</p>
                      <p>{materiA}<sup>{materiM}</sup> / {materiA}<sup>{materiN}</sup> = {materiA}<sup>{materiM} - {materiN}</sup></p>
                      <p>= {materiA}<sup>{materiM - materiN}</sup></p>
                      <p className="text-emerald-400 font-bold">= {Math.pow(materiA, materiM - materiN).toLocaleString("id-ID", { maximumFractionDigits: 4 })}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Render Sifat 3 */}
              {selectedSifat === "s3" && (
                <div className="space-y-4">
                  <div className="border-b-4 border-[--color-brand-coal] pb-3">
                    <span className="text-[10px] font-bold text-[--color-brand-pink] uppercase tracking-wider block">Sifat 3: Perpangkatan Eksponen</span>
                    <h4 className="font-display font-black text-xl sm:text-2xl text-[--color-brand-coal] mt-1">
                      (aᵐ)ⁿ = aᵐ&times;ⁿ
                    </h4>
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Jika suatu bilangan berpangkat dipangkatkan kembali, pangkatnya <strong>dikalikan</strong> satu sama lain (<em>m &times; n</em>).
                  </p>
                  
                  {/* Textbook Example */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase mb-1">CONTOH SOAL BUKU PAKET (Hlm 8):</span>
                    <p className="font-sans font-bold text-slate-800 text-xs sm:text-sm">
                      Sederhanakan bentuk eksponen berikut: (2³)²
                    </p>
                    <div className="font-mono text-xs text-emerald-700 mt-2 space-y-1 bg-white p-2.5 rounded border border-slate-100">
                      <p>Langkah 1: Identifikasi basis (a = 2), pangkat m = 3, n = 2.</p>
                      <p>Langkah 2: Sesuai Sifat 3: (2³)² = 2³&times;²</p>
                      <p>Langkah 3: Hitung hasil kali pangkat: 2⁶ = 64.</p>
                    </div>
                  </div>

                  {/* Interactive Demonstrator */}
                  <div className="bg-[--color-brand-yellow]/10 border-2 border-[--color-brand-coal] rounded-xl p-4 space-y-3">
                    <span className="text-[10px] font-mono font-bold text-[--color-brand-coal] block uppercase">📐 UJI COBA INTERAKTIF SIFAT 3:</span>
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Basis (a):</label>
                        <input type="number" value={materiA} onChange={(e) => setMateriA(Number(e.target.value))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Pangkat m:</label>
                        <input type="number" value={materiM} onChange={(e) => setMateriM(Number(e.target.value))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Pangkat n:</label>
                        <input type="number" value={materiN} onChange={(e) => setMateriN(Number(e.target.value))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" />
                      </div>
                    </div>
                    <div className="bg-slate-900 text-yellow-300 p-3 rounded font-mono text-xs space-y-1 border border-slate-950">
                      <p className="text-white font-bold">&gt; Proses Penyederhanaan:</p>
                      <p>({materiA}<sup>{materiM}</sup>)<sup>{materiN}</sup> = {materiA}<sup>{materiM} &times; {materiN}</sup></p>
                      <p>= {materiA}<sup>{materiM * materiN}</sup></p>
                      <p className="text-emerald-400 font-bold">= {Math.pow(materiA, materiM * materiN).toLocaleString("id-ID")}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Render Sifat 4 */}
              {selectedSifat === "s4" && (
                <div className="space-y-4">
                  <div className="border-b-4 border-[--color-brand-coal] pb-3">
                    <span className="text-[10px] font-bold text-[--color-brand-pink] uppercase tracking-wider block">Sifat 4: Perpangkatan Perkalian</span>
                    <h4 className="font-display font-black text-xl sm:text-2xl text-[--color-brand-coal] mt-1">
                      (a &middot; b)ᵐ = aᵐ &middot; bᵐ
                    </h4>
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Apabila ada perkalian dua bilangan (<em>a</em> dan <em>b</em>) dipangkatkan bersama, itu sama artinya dengan masing-masing bilangan dipangkatkan lalu dikalikan.
                  </p>
                  
                  {/* Textbook Example */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase mb-1">CONTOH SOAL BUKU PAKET (Hlm 8):</span>
                    <p className="font-sans font-bold text-slate-800 text-xs sm:text-sm">
                      Sederhanakan bentuk eksponen berikut: (2 &times; y)³
                    </p>
                    <div className="font-mono text-xs text-emerald-700 mt-2 space-y-1 bg-white p-2.5 rounded border border-slate-100">
                      <p>Langkah 1: Gunakan Sifat 4 untuk memisahkan basis.</p>
                      <p>Langkah 2: (2 &times; y)³ = 2³ &times; y³</p>
                      <p>Langkah 3: Hitung hasil pangkat angka: 8y³.</p>
                    </div>
                  </div>

                  {/* Interactive Demonstrator */}
                  <div className="bg-[--color-brand-yellow]/10 border-2 border-[--color-brand-coal] rounded-xl p-4 space-y-3">
                    <span className="text-[10px] font-mono font-bold text-[--color-brand-coal] block uppercase">📐 UJI COBA INTERAKTIF SIFAT 4:</span>
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Basis a:</label>
                        <input type="number" value={materiA} onChange={(e) => setMateriA(Number(e.target.value))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Basis b:</label>
                        <input type="number" value={materiB} onChange={(e) => setMateriB(Number(e.target.value))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Pangkat m:</label>
                        <input type="number" value={materiM} onChange={(e) => setMateriM(Number(e.target.value))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" />
                      </div>
                    </div>
                    <div className="bg-slate-900 text-yellow-300 p-3 rounded font-mono text-xs space-y-1 border border-slate-950">
                      <p className="text-white font-bold">&gt; Proses Penyederhanaan:</p>
                      <p>({materiA} &middot; {materiB})<sup>{materiM}</sup> = {materiA}<sup>{materiM}</sup> &middot; {materiB}<sup>{materiM}</sup></p>
                      <p>= {Math.pow(materiA, materiM)} &middot; {Math.pow(materiB, materiM)}</p>
                      <p className="text-emerald-400 font-bold">= {Math.pow(materiA * materiB, materiM).toLocaleString("id-ID")}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Render Sifat 5 */}
              {selectedSifat === "s5" && (
                <div className="space-y-4">
                  <div className="border-b-4 border-[--color-brand-coal] pb-3">
                    <span className="text-[10px] font-bold text-[--color-brand-pink] uppercase tracking-wider block">Sifat 5: Perpangkatan Pembagian</span>
                    <h4 className="font-display font-black text-xl sm:text-2xl text-[--color-brand-coal] mt-1">
                      (a / b)ᵐ = aᵐ / bᵐ
                    </h4>
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Apabila ada pecahan dipangkatkan bersama, itu sama artinya dengan pembilang dipangkatkan dibagi penyebut berpangkat tersebut (dengan b ≠ 0).
                  </p>
                  
                  {/* Textbook Example */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase mb-1">CONTOH SOAL BUKU PAKET (Hlm 8):</span>
                    <p className="font-sans font-bold text-slate-800 text-xs sm:text-sm">
                      Sederhanakan bentuk eksponen berikut: (6 / 2)³
                    </p>
                    <div className="font-mono text-xs text-emerald-700 mt-2 space-y-1 bg-white p-2.5 rounded border border-slate-100">
                      <p>Langkah 1: (6 / 2)³ = 6³ / 2³</p>
                      <p>Langkah 2: Hitung masing-masing pangkat: 216 / 8</p>
                      <p>Langkah 3: Hitung hasil pembagiannya: 27.</p>
                    </div>
                  </div>

                  {/* Interactive Demonstrator */}
                  <div className="bg-[--color-brand-yellow]/10 border-2 border-[--color-brand-coal] rounded-xl p-4 space-y-3">
                    <span className="text-[10px] font-mono font-bold text-[--color-brand-coal] block uppercase">📐 UJI COBA INTERAKTIF SIFAT 5:</span>
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Basis a:</label>
                        <input type="number" value={materiA} onChange={(e) => setMateriA(Number(e.target.value))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Basis b:</label>
                        <input type="number" value={materiB === 0 ? 1 : materiB} onChange={(e) => setMateriB(Number(e.target.value) === 0 ? 1 : Number(e.target.value))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Pangkat m:</label>
                        <input type="number" value={materiM} onChange={(e) => setMateriM(Number(e.target.value))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" />
                      </div>
                    </div>
                    <div className="bg-slate-900 text-yellow-300 p-3 rounded font-mono text-xs space-y-1 border border-slate-950">
                      <p className="text-white font-bold">&gt; Proses Penyederhanaan:</p>
                      <p>({materiA} / {materiB})<sup>{materiM}</sup> = {materiA}<sup>{materiM}</sup> / {materiB}<sup>{materiM}</sup></p>
                      <p>= {Math.pow(materiA, materiM)} / {Math.pow(materiB, materiM)}</p>
                      <p className="text-emerald-400 font-bold">= {Math.round(Math.pow(materiA / materiB, materiM) * 1000) / 1000}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Render Sifat 6 */}
              {selectedSifat === "s6" && (
                <div className="space-y-4">
                  <div className="border-b-4 border-[--color-brand-coal] pb-3">
                    <span className="text-[10px] font-bold text-[--color-brand-pink] uppercase tracking-wider block">Sifat 6: Pangkat Nol</span>
                    <h4 className="font-display font-black text-xl sm:text-2xl text-[--color-brand-coal] mt-1">
                      a⁰ = 1 (dengan a ≠ 0)
                    </h4>
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Semua bilangan real kecuali 0, bila dipangkatkan dengan 0 hasilnya adalah <strong>1</strong>. Ini berasal dari pembagian bilangan berpangkat yang sama: aᵐ / aᵐ = aᵐ⁻ᵐ = a⁰ = 1.
                  </p>
                  
                  {/* Textbook Example */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase mb-1">CONTOH SOAL BUKU PAKET (Hlm 8):</span>
                    <p className="font-sans font-bold text-slate-800 text-xs sm:text-sm">
                      Berapakah hasil nilai dari 5⁰?
                    </p>
                    <div className="font-mono text-xs text-emerald-700 mt-2 space-y-1 bg-white p-2.5 rounded border border-slate-100">
                      <p>Pembahasan: Berdasarkan definisi pangkat nol, semua bilangan real yang dipangkatkan nol adalah 1. Maka 5⁰ = 1.</p>
                    </div>
                  </div>

                  {/* Interactive Demonstrator */}
                  <div className="bg-[--color-brand-yellow]/10 border-2 border-[--color-brand-coal] rounded-xl p-4 space-y-3">
                    <span className="text-[10px] font-mono font-bold text-[--color-brand-coal] block uppercase">📐 UJI COBA INTERAKTIF SIFAT 6:</span>
                    <div className="flex gap-4 items-center">
                      <div className="w-32">
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Basis (a):</label>
                        <input type="number" value={materiA} onChange={(e) => setMateriA(Number(e.target.value))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" />
                      </div>
                      <div className="text-xs font-sans font-bold text-slate-600 pt-3">
                        Dipangkatkan 0 (a⁰)
                      </div>
                    </div>
                    <div className="bg-slate-900 text-yellow-300 p-3 rounded font-mono text-xs space-y-1 border border-slate-950">
                      <p className="text-white font-bold">&gt; Proses Penyederhanaan:</p>
                      <p>{materiA}⁰ = 1</p>
                      <p className="text-emerald-400 font-bold">= 1</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Render Sifat 7 */}
              {selectedSifat === "s7" && (
                <div className="space-y-4">
                  <div className="border-b-4 border-[--color-brand-coal] pb-3">
                    <span className="text-[10px] font-bold text-[--color-brand-pink] uppercase tracking-wider block">Sifat 7: Pangkat Bulat Negatif</span>
                    <h4 className="font-display font-black text-xl sm:text-2xl text-[--color-brand-coal] mt-1">
                      a⁻ⁿ = 1 / aⁿ
                    </h4>
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Bilangan berpangkat negatif merupakan representasi dari pecahan kebalikannya. Pangkat negatif membantu menulis desimal kecil secara ringkas.
                  </p>
                  
                  {/* Textbook Example */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase mb-1">CONTOH SOAL BUKU PAKET (Hlm 8):</span>
                    <p className="font-sans font-bold text-slate-800 text-xs sm:text-sm">
                      Sederhanakan bentuk pangkat negatif berikut: 5⁻²
                    </p>
                    <div className="font-mono text-xs text-emerald-700 mt-2 space-y-1 bg-white p-2.5 rounded border border-slate-100">
                      <p>Langkah 1: Ubah pangkat negatif menjadi pembagian pecahan dengan pangkat positif.</p>
                      <p>Langkah 2: 5⁻² = 1 / 5²</p>
                      <p>Langkah 3: Hitung penyebutnya: 1 / 25 = 0.04.</p>
                    </div>
                  </div>

                  {/* Interactive Demonstrator */}
                  <div className="bg-[--color-brand-yellow]/10 border-2 border-[--color-brand-coal] rounded-xl p-4 space-y-3">
                    <span className="text-[10px] font-mono font-bold text-[--color-brand-coal] block uppercase">📐 UJI COBA INTERAKTIF SIFAT 7:</span>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Basis (a):</label>
                        <input type="number" value={materiA} onChange={(e) => setMateriA(Number(e.target.value))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Pangkat Negatif (-n):</label>
                        <input type="number" value={materiN} onChange={(e) => setMateriN(Math.abs(Number(e.target.value)))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" />
                      </div>
                    </div>
                    <div className="bg-slate-900 text-yellow-300 p-3 rounded font-mono text-xs space-y-1 border border-slate-950">
                      <p className="text-white font-bold">&gt; Proses Penyederhanaan:</p>
                      <p>{materiA}<sup>-{materiN}</sup> = 1 / ({materiA}<sup>{materiN}</sup>)</p>
                      <p>= 1 / {Math.pow(materiA, materiN)}</p>
                      <p className="text-emerald-400 font-bold">= {(1 / Math.pow(materiA, materiN)).toLocaleString("id-ID", { maximumFractionDigits: 6 })}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Render Sifat 8 */}
              {selectedSifat === "s8" && (
                <div className="space-y-4">
                  <div className="border-b-4 border-[--color-brand-coal] pb-3">
                    <span className="text-[10px] font-bold text-[--color-brand-pink] uppercase tracking-wider block">Sifat 8: Pangkat Pecahan / Bentuk Akar</span>
                    <h4 className="font-display font-black text-xl sm:text-2xl text-[--color-brand-coal] mt-1">
                      aᵐ/ⁿ = ⁿ&radic;aᵐ
                    </h4>
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Bilangan berpangkat pecahan merupakan representasi dari operasi bentuk akar. Pembilang pecahan menjadi pangkat di dalam akar, dan penyebut pecahan menjadi pangkat indeks akar tersebut.
                  </p>
                  
                  {/* Textbook Example */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase mb-1">CONTOH SOAL BUKU PAKET (Hlm 8):</span>
                    <p className="font-sans font-bold text-slate-800 text-xs sm:text-sm">
                      Sederhanakan bentuk pangkat pecahan berikut: 8^(2/3)
                    </p>
                    <div className="font-mono text-xs text-emerald-700 mt-2 space-y-1 bg-white p-2.5 rounded border border-slate-100">
                      <p>Langkah 1: Representasikan 8 sebagai bentuk pangkat basis terkecil: 8 = 2³.</p>
                      <p>Langkah 2: (2³)^(2/3) = 2^(3 &times; 2/3) = 2².</p>
                      <p>Langkah 3: Hitung hasil akhir: 2² = 4.</p>
                      <p>Alternatif via bentuk akar: ³&radic;(8²) = ³&radic;64 = 4.</p>
                    </div>
                  </div>

                  {/* Interactive Demonstrator */}
                  <div className="bg-[--color-brand-yellow]/10 border-2 border-[--color-brand-coal] rounded-xl p-4 space-y-3">
                    <span className="text-[10px] font-mono font-bold text-[--color-brand-coal] block uppercase">📐 UJI COBA INTERAKTIF SIFAT 8:</span>
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Basis (a):</label>
                        <input type="number" value={materiA} onChange={(e) => setMateriA(Number(e.target.value))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Pangkat Pembilang m:</label>
                        <input type="number" value={materiM} onChange={(e) => setMateriM(Number(e.target.value))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-0.5">Pangkat Penyebut n:</label>
                        <input type="number" value={materiN === 0 ? 1 : materiN} onChange={(e) => setMateriN(Number(e.target.value) === 0 ? 1 : Number(e.target.value))} className="w-full px-2 py-1 border-2 border-[--color-brand-coal] rounded text-xs font-mono font-bold" />
                      </div>
                    </div>
                    <div className="bg-slate-900 text-yellow-300 p-3 rounded font-mono text-xs space-y-1 border border-slate-950">
                      <p className="text-white font-bold">&gt; Proses Penyederhanaan:</p>
                      <p>{materiA}<sup>{materiM}/{materiN}</sup> = <sup>{materiN}</sup>&radic;({materiA}<sup>{materiM}</sup>)</p>
                      <p>= <sup>{materiN}</sup>&radic;({Math.pow(materiA, materiM)})</p>
                      <p className="text-emerald-400 font-bold">= {Math.pow(materiA, materiM / materiN).toLocaleString("id-ID", { maximumFractionDigits: 4 })}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Render Bentuk Akar & Merasional */}
              {selectedSifat === "akar" && (
                <div className="space-y-4">
                  <div className="border-b-4 border-[--color-brand-coal] pb-3">
                    <span className="text-[10px] font-bold text-[--color-brand-pink] uppercase tracking-wider block">Materi Pelengkap: Merasional Akar</span>
                    <h4 className="font-display font-black text-xl sm:text-2xl text-[--color-brand-coal] mt-1">
                      Merasionalkan Penyebut Pecahan Bentuk Akar
                    </h4>
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Pecahan Aljabar tidak disukai jika penyebutnya berbentuk akar. Kita merasionalkannya dengan mengalikan pembilang dan penyebut dengan <strong>sekawan penyebut</strong> tersebut, sehingga penyebut menjadi bilangan rasional bulat.
                  </p>

                  <div className="bg-white border-2 border-[--color-brand-coal] p-4 rounded-xl space-y-3 font-sans">
                    <p className="font-extrabold text-xs text-slate-700 block uppercase">CONTOH SOAL BUKU PAKET (Hlm 21):</p>
                    
                    {/* Contoh 1 */}
                    <div className="border-l-4 border-[--color-brand-pink] pl-3 py-1 space-y-1">
                      <p className="font-bold text-xs text-slate-800">Contoh 1: Sederhanakan bentuk: 2 / &radic;3</p>
                      <p className="font-mono text-xs text-slate-500">Penyelesaian:</p>
                      <p className="font-mono text-xs text-emerald-800 font-bold">2 / &radic;3 = (2 / &radic;3) &times; (&radic;3 / &radic;3) = 2&radic;3 / 3 = &sup2;&frasl;₃&radic;3</p>
                    </div>

                    {/* Contoh 2 */}
                    <div className="border-l-4 border-[--color-brand-yellow] pl-3 py-1 space-y-1">
                      <p className="font-bold text-xs text-slate-800">Contoh 2: Rasionalkan bentuk: 2 / (&radic;5 + &radic;3)</p>
                      <p className="font-mono text-xs text-slate-500">Penyelesaian (Kalikan sekawan (&radic;5 - &radic;3)):</p>
                      <p className="font-mono text-[11px] text-emerald-800 font-bold leading-relaxed">
                        2 / (&radic;5 + &radic;3) &times; (&radic;5 - &radic;3)/(&radic;5 - &radic;3)<br />
                        = 2(&radic;5 - &radic;3) / (5 - 3)<br />
                        = 2(&radic;5 - &radic;3) / 2 = &radic;5 - &radic;3
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Render Soal Cerita Eksponen */}
              {selectedSifat === "cerita" && (
                <div className="space-y-4">
                  <div className="border-b-4 border-[--color-brand-coal] pb-3">
                    <span className="text-[10px] font-bold text-[--color-brand-pink] uppercase tracking-wider block">Aplikasi Nyata: Soal Cerita Eksponen</span>
                    <h4 className="font-display font-black text-xl sm:text-2xl text-[--color-brand-coal] mt-1">
                      Penerapan Eksponen pada Pertumbuhan & Peluruhan
                    </h4>
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Eksponen sangat penting untuk menghitung pertumbuhan populasi (bakteri, virus, manusia) serta peluruhan zat (radioaktif, dosis obat, nilai aset keuangan).
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Kasus Pertumbuhan */}
                    <div className="bg-emerald-50 border-2 border-[--color-brand-coal] p-4 rounded-xl space-y-2">
                      <div className="flex items-center gap-1.5">
                        <span className="text-lg">📈</span>
                        <h5 className="font-display font-extrabold text-xs sm:text-sm text-emerald-950">Pertumbuhan Eksponensial</h5>
                      </div>
                      <p className="text-[11px] text-slate-600 leading-relaxed font-sans">
                        Rumus umum:<br /><strong>P(t) = P₀ &times; r<sup>t / T</sup></strong>
                      </p>
                      <div className="p-2.5 bg-white rounded border border-emerald-200 font-sans text-[11px] text-slate-700 leading-relaxed space-y-1">
                        <p className="font-bold text-slate-800">Bakteri E.coli (Hlm 15):</p>
                        <p>Mula-mula ada 50 bakteri, membelah jadi 2 setiap 15 menit. Berapa jumlah setelah 1 jam?</p>
                        <p className="font-mono text-[10px] text-emerald-800 font-bold mt-1">
                          f(4) = 50 &times; 2⁴ = 50 &times; 16 = 800 bakteri.
                        </p>
                      </div>
                    </div>

                    {/* Kasus Peluruhan */}
                    <div className="bg-rose-50 border-2 border-[--color-brand-coal] p-4 rounded-xl space-y-2">
                      <div className="flex items-center gap-1.5">
                        <span className="text-lg">📉</span>
                        <h5 className="font-display font-extrabold text-xs sm:text-sm text-rose-950">Peluruhan Eksponensial</h5>
                      </div>
                      <p className="text-[11px] text-slate-600 leading-relaxed font-sans">
                        Rumus umum:<br /><strong>A(t) = A₀ &times; (d)<sup>t / T</sup></strong>
                      </p>
                      <div className="p-2.5 bg-white rounded border border-rose-200 font-sans text-[11px] text-slate-700 leading-relaxed space-y-1">
                        <p className="font-bold text-slate-800">Peluruhan Zat Obat (Hlm 18):</p>
                        <p>Zat disuntikkan 200 mg. Setiap jam, 50% zat dikeluarkan. Berapa sisa setelah 5 jam?</p>
                        <p className="font-mono text-[10px] text-rose-800 font-bold mt-1">
                          f(5) = 200 &times; (0.5)⁵ = 200 &times; 1/32 = 6.25 mg.
                        </p>
                      </div>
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
            <div className="neo-card bg-[--color-brand-yellow]/10 p-5 border-4 border-[--color-brand-coal] rounded-2xl flex flex-col sm:flex-row items-center gap-4 shadow-[4px_4px_0px_0px_var(--color-brand-coal)]">
              <span className="text-4xl">📚</span>
              <div>
                <h4 className="font-display font-black text-lg text-[--color-brand-coal]">Buku Siswa Matematika Kelas X (Fase E)</h4>
                <p className="text-xs text-slate-600 font-sans leading-relaxed">
                  Merangkum seluruh <strong>Contoh Soal Resmi</strong> dan <strong>Latihan Mandiri (1.1 s.d 1.4)</strong> dari Buku Cetak Kemendikbudristek RI. Di sini kamu bisa mempelajari langkah-langkah penyelesaian rinci dari buku cetak, sekaligus berlatih dengan <strong>soal tantangan serupa dengan angka yang dimodifikasi</strong> untuk menguji pemahamanmu!
                </p>
              </div>
            </div>

            {/* SECTION 1: SIFAT-SIFAT EKSPONEN */}
            <div className="neo-card bg-white p-6 sm:p-8 border-4 border-[--color-brand-coal] rounded-2xl space-y-6 shadow-[4px_4px_0px_0px_var(--color-brand-coal)]">
              <div className="border-b-4 border-[--color-brand-coal] pb-3">
                <span className="text-[10px] font-mono font-bold text-[--color-brand-pink] uppercase tracking-wider block">Bagian 1 &bull; Halaman 4-8</span>
                <h4 className="font-display font-black text-xl sm:text-2xl text-[--color-brand-coal] mt-1">Eksponen & Sifat-Sifatnya</h4>
              </div>
              
              <div className="space-y-6">
                {/* CONTOH BUKU */}
                <div>
                  <h5 className="font-display font-black text-sm text-[--color-brand-coal] flex items-center gap-2 mb-2">
                    <span className="bg-[--color-brand-pink] text-white text-[10px] font-mono px-2 py-0.5 rounded border border-[--color-brand-coal]">CONTOH SOAL BUKU</span>
                    Sederhanakan Bentuk Eksponen (Contoh 1, Hlm 5)
                  </h5>
                  <div className="bg-slate-50 border-2 border-slate-200 p-4 rounded-xl space-y-3 text-xs sm:text-sm">
                    <p className="font-sans font-bold text-slate-800">
                      Sederhanakan bentuk: a) 2⁵ × 2³, &nbsp;&nbsp; b) (x³y⁴z)/(x y²), &nbsp;&nbsp; c) ((p⁵q⁻¹⁰)/(p⁵q⁻⁴))¹/²
                    </p>
                    <div className="bg-white p-3 rounded-lg font-mono text-[11px] text-emerald-800 leading-relaxed border border-slate-200 space-y-2">
                      <p className="font-sans font-black text-xs text-emerald-950">&gt; Langkah Penyelesaian Lengkap:</p>
                      <div>
                        <p className="font-bold">Penyelesaian a):</p>
                        <p>Menggunakan Sifat Perkalian Eksponen: aᵐ × aⁿ = aᵐ⁺ⁿ</p>
                        <p>⇒ 2⁵ × 2³ = 2⁵⁺³ = 2⁸</p>
                        <p>⇒ 2⁸ = 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 = 256.</p>
                      </div>
                      <div className="border-t border-slate-100 pt-2">
                        <p className="font-bold">Penyelesaian b):</p>
                        <p>Menggunakan Sifat Pembagian Eksponen: aᵐ / aⁿ = aᵐ⁻ⁿ</p>
                        <p>⇒ (x³y⁴z)/(x y²) = x³⁻¹ · y⁴⁻² · z¹</p>
                        <p>⇒ Hasil = x²y²z.</p>
                      </div>
                      <div className="border-t border-slate-100 pt-2">
                        <p className="font-bold">Penyelesaian c):</p>
                        <p>1. Sederhanakan bagian dalam kurung terlebih dahulu dengan sifat pembagian:</p>
                        <p>&nbsp;&nbsp;&nbsp; p⁵/p⁵ = p⁵⁻⁵ = p⁰ = 1</p>
                        <p>&nbsp;&nbsp;&nbsp; q⁻¹⁰/q⁻⁴ = q⁻¹⁰⁻⁽⁻⁴⁾ = q⁻⁶</p>
                        <p>2. Kalikan pangkat luar menggunakan sifat pangkat: (aᵐ)ⁿ = aᵐ·ⁿ</p>
                        <p>&nbsp;&nbsp;&nbsp; (q⁻⁶)¹/² = q⁻⁶ × ¹/² = q⁻³</p>
                        <p>3. Ubah pangkat negatif menjadi positif: a⁻ⁿ = 1/aⁿ</p>
                        <p>⇒ Hasil = 1/q³.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t-2 border-dashed border-slate-200 my-6"></div>

                <h5 className="font-display font-black text-sm text-[--color-brand-coal] flex items-center gap-2 pt-2">
                  <span className="bg-[--color-brand-pink] text-white text-[10px] font-mono px-2 py-0.5 rounded border border-[--color-brand-coal]">LATIHAN 1.1 (HLM 8)</span>
                  Latihan Soal Resmi & Variasi Mandiri
                </h5>

                {/* Lat 1.1 No 1 */}
                <div className="bg-slate-50 border-2 border-[--color-brand-coal] p-4 rounded-xl space-y-4 shadow-[2px_2px_0px_0px_var(--color-brand-coal)]">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <p className="font-sans font-extrabold text-xs text-slate-800 leading-relaxed">
                        📘 <strong className="text-[--color-brand-pink]">Soal Asli Buku Cetak No 1:</strong>
                        <br />Sederhanakan bentuk:
                        <br />a) (2⁴ &times; 3⁶)/(2³ &times; 3²) &nbsp;&nbsp;&nbsp;&nbsp; b) (3a⁻²b)/(ab⁻⁴) &nbsp;&nbsp;&nbsp;&nbsp; c) (a³b⁻²)⁴ / (a²b³)
                      </p>
                      <button onClick={() => toggleSolution("lat11_1")} className="bg-slate-900 hover:bg-slate-800 text-white font-mono text-[9px] px-2 py-1 rounded cursor-pointer font-bold shrink-0">
                        {openSolutions["lat11_1"] ? "TUTUP SOLUSI" : "LIHAT SOLUSI"}
                      </button>
                    </div>
                    {openSolutions["lat11_1"] && (
                      <div className="bg-slate-950 text-yellow-300 p-4 rounded-lg font-mono text-xs space-y-3 border-2 border-slate-900 animate-fade-in leading-relaxed">
                        <p className="text-white font-sans font-bold border-b border-slate-800 pb-1">📐 Langkah Penyelesaian Lengkap (Soal Asli):</p>
                        <div>
                          <p><strong>a)</strong> Kelompokkan basis yang sama:</p>
                          <p>&nbsp;&nbsp;&nbsp; (2⁴/2³) &times; (3⁶/3²) = 2⁴⁻³ &middot; 3⁶⁻²</p>
                          <p>&nbsp;&nbsp;&nbsp; = 2¹ &times; 3⁴ = 2 &times; 81 = 162.</p>
                        </div>
                        <div>
                          <p><strong>b)</strong> Kurangi pangkat pembilang dengan penyebut:</p>
                          <p>&nbsp;&nbsp;&nbsp; 3 &middot; a⁻²⁻¹ &middot; b¹⁻⁽⁻⁴⁾ = 3 &middot; a⁻³ &middot; b¹⁺⁴</p>
                          <p>&nbsp;&nbsp;&nbsp; = 3a⁻³b⁵ = 3b⁵ / a³.</p>
                        </div>
                        <div>
                          <p><strong>c)</strong> Kalikan pangkat dalam dengan pangkat luar 4:</p>
                          <p>&nbsp;&nbsp;&nbsp; (a³)⁴ &middot; (b⁻²)⁴ / (a²b³) = (a¹² &middot; b⁻⁸) / (a² &middot; b³)</p>
                          <p>&nbsp;&nbsp;&nbsp; Sederhanakan: a¹²⁻² &middot; b⁻⁸⁻³ = a¹⁰ &middot; b⁻¹¹ = a¹⁰ / b¹¹.</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Variasi No 1 */}
                  <div className="bg-yellow-50/60 border-t-2 border-dashed border-yellow-200 pt-3 space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <p className="font-sans text-xs text-slate-700 leading-relaxed">
                        ✍️ <strong className="text-amber-800 font-extrabold">Variasi Mandiri (Angka Baru):</strong>
                        <br />Sederhanakan bentuk:
                        <br />a) (5³ &times; 2⁵)/(5² &times; 2³) &nbsp;&nbsp;&nbsp;&nbsp; b) (4x⁻³y)/(xy⁻⁵) &nbsp;&nbsp;&nbsp;&nbsp; c) (m²n⁻³)³ / (m³n²)
                      </p>
                      <button onClick={() => toggleSolution("lat11_1_var")} className="bg-amber-700 hover:bg-amber-800 text-white font-mono text-[9px] px-2 py-1 rounded cursor-pointer font-bold shrink-0">
                        {openSolutions["lat11_1_var"] ? "TUTUP SOAL BARU" : "SOLUSI SOAL BARU"}
                      </button>
                    </div>
                    {openSolutions["lat11_1_var"] && (
                      <div className="bg-amber-950 text-amber-100 p-4 rounded-lg font-mono text-xs space-y-3 border border-amber-900 animate-fade-in leading-relaxed">
                        <p className="text-amber-300 font-sans font-bold border-b border-amber-900 pb-1">📐 Langkah Penyelesaian Lengkap (Variasi Angka Baru):</p>
                        <div>
                          <p><strong>a)</strong> (5³ &times; 2⁵)/(5² &times; 2³) = 5³⁻² &times; 2⁵⁻³</p>
                          <p>&nbsp;&nbsp;&nbsp; = 5¹ &times; 2² = 5 &times; 4 = 20.</p>
                        </div>
                        <div>
                          <p><strong>b)</strong> 4 &middot; x⁻³⁻¹ &middot; y¹⁻⁽⁻⁵⁾ = 4 &middot; x⁻⁴ &middot; y⁶</p>
                          <p>&nbsp;&nbsp;&nbsp; = 4y⁶ / x⁴.</p>
                        </div>
                        <div>
                          <p><strong>c)</strong> Kalikan pangkat pembilang dengan pangkat luar 3:</p>
                          <p>&nbsp;&nbsp;&nbsp; (m⁶ &middot; n⁻⁹) / (m³ &middot; n²) = m⁶⁻³ &middot; n⁻⁹⁻²</p>
                          <p>&nbsp;&nbsp;&nbsp; = m³ &middot; n⁻¹¹ = m³ / n¹¹.</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Lat 1.1 No 2 */}
                <div className="bg-slate-50 border-2 border-[--color-brand-coal] p-4 rounded-xl space-y-4 shadow-[2px_2px_0px_0px_var(--color-brand-coal)]">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <p className="font-sans font-extrabold text-xs text-slate-800 leading-relaxed">
                        📘 <strong className="text-[--color-brand-pink]">Soal Asli Buku Cetak No 2:</strong>
                        <br />Sederhanakan dalam pangkat paling sederhana:
                        <br />a) 4³ &times; 8² &nbsp;&nbsp;&nbsp;&nbsp; b) 9⁴ &divide; 27²
                      </p>
                      <button onClick={() => toggleSolution("lat11_2")} className="bg-slate-900 hover:bg-slate-800 text-white font-mono text-[9px] px-2 py-1 rounded cursor-pointer font-bold shrink-0">
                        {openSolutions["lat11_2"] ? "TUTUP SOLUSI" : "LIHAT SOLUSI"}
                      </button>
                    </div>
                    {openSolutions["lat11_2"] && (
                      <div className="bg-slate-950 text-yellow-300 p-4 rounded-lg font-mono text-xs space-y-3 border-2 border-slate-900 animate-fade-in leading-relaxed">
                        <p className="text-white font-sans font-bold border-b border-slate-800 pb-1">📐 Langkah Penyelesaian Lengkap (Soal Asli):</p>
                        <div>
                          <p><strong>a) 4³ &times; 8²</strong></p>
                          <p>Ubah basis ke bentuk prima terkecil yaitu 2:</p>
                          <p>&nbsp;&nbsp;&nbsp; 4 = 2² &nbsp;&rArr;&nbsp; 4³ = (2²)³ = 2⁶</p>
                          <p>&nbsp;&nbsp;&nbsp; 8 = 2³ &nbsp;&rArr;&nbsp; 8² = (2³)² = 2⁶</p>
                          <p>Kalikan: 2⁶ &times; 2⁶ = 2⁶⁺⁶ = 2¹².</p>
                        </div>
                        <div>
                          <p><strong>b) 9⁴ &divide; 27²</strong></p>
                          <p>Ubah basis ke bentuk prima terkecil yaitu 3:</p>
                          <p>&nbsp;&nbsp;&nbsp; 9 = 3² &nbsp;&rArr;&nbsp; 9⁴ = (3²)⁴ = 3⁸</p>
                          <p>&nbsp;&nbsp;&nbsp; 27 = 3³ &nbsp;&rArr;&nbsp; 27² = (3³)² = 3⁶</p>
                          <p>Bagi: 3⁸ &divide; 3⁶ = 3⁸⁻⁶ = 3² = 9.</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Variasi No 2 */}
                  <div className="bg-yellow-50/60 border-t-2 border-dashed border-yellow-200 pt-3 space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <p className="font-sans text-xs text-slate-700 leading-relaxed">
                        ✍️ <strong className="text-amber-800 font-extrabold">Variasi Mandiri (Angka Baru):</strong>
                        <br />Sederhanakan dalam pangkat prima paling sederhana:
                        <br />a) 9³ &times; 27² &nbsp;&nbsp;&nbsp;&nbsp; b) 8⁴ &divide; 16³
                      </p>
                      <button onClick={() => toggleSolution("lat11_2_var")} className="bg-amber-700 hover:bg-amber-800 text-white font-mono text-[9px] px-2 py-1 rounded cursor-pointer font-bold shrink-0">
                        {openSolutions["lat11_2_var"] ? "TUTUP SOAL BARU" : "SOLUSI SOAL BARU"}
                      </button>
                    </div>
                    {openSolutions["lat11_2_var"] && (
                      <div className="bg-amber-950 text-amber-100 p-4 rounded-lg font-mono text-xs space-y-3 border border-amber-900 animate-fade-in leading-relaxed">
                        <p className="text-amber-300 font-sans font-bold border-b border-amber-900 pb-1">📐 Langkah Penyelesaian Lengkap (Variasi Angka Baru):</p>
                        <div>
                          <p><strong>a) 9³ &times; 27²</strong></p>
                          <p>Ubah basis ke bentuk pangkat dari 3:</p>
                          <p>&nbsp;&nbsp;&nbsp; 9³ = (3²)³ = 3⁶</p>
                          <p>&nbsp;&nbsp;&nbsp; 27² = (3³)² = 3⁶</p>
                          <p>&nbsp;&nbsp;&nbsp; Hasil: 3⁶ &times; 3⁶ = 3⁶⁺⁶ = 3¹².</p>
                        </div>
                        <div>
                          <p><strong>b) 8⁴ &divide; 16³</strong></p>
                          <p>Ubah basis ke pangkat dari 2:</p>
                          <p>&nbsp;&nbsp;&nbsp; 8⁴ = (2³)⁴ = 2¹²</p>
                          <p>&nbsp;&nbsp;&nbsp; 16³ = (2⁴)³ = 2¹²</p>
                          <p>&nbsp;&nbsp;&nbsp; Hasil: 2¹² &divide; 2¹² = 2¹²⁻¹² = 2⁰ = 1.</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Lat 1.1 No 3 */}
                <div className="bg-slate-50 border-2 border-[--color-brand-coal] p-4 rounded-xl space-y-4 shadow-[2px_2px_0px_0px_var(--color-brand-coal)]">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <p className="font-sans font-extrabold text-xs text-slate-800 leading-relaxed">
                        📘 <strong className="text-[--color-brand-pink]">Soal Asli Buku Cetak No 3:</strong>
                        <br />Sederhanakan: ((p⁵q⁻¹⁰)/(p⁵q⁻⁴))¹/² &times; ((p¹/⁴q⁻¹/²)/(p⁻¹/²q⁻¹/²))
                      </p>
                      <button onClick={() => toggleSolution("lat11_3")} className="bg-slate-900 hover:bg-slate-800 text-white font-mono text-[9px] px-2 py-1 rounded cursor-pointer font-bold shrink-0">
                        {openSolutions["lat11_3"] ? "TUTUP SOLUSI" : "LIHAT SOLUSI"}
                      </button>
                    </div>
                    {openSolutions["lat11_3"] && (
                      <div className="bg-slate-950 text-yellow-300 p-4 rounded-lg font-mono text-xs space-y-3 border-2 border-slate-900 animate-fade-in leading-relaxed">
                        <p className="text-white font-sans font-bold border-b border-slate-800 pb-1">📐 Langkah Penyelesaian Lengkap (Soal Asli):</p>
                        <div>
                          <p><strong>1. Sederhanakan Bagian Kiri:</strong></p>
                          <p>&nbsp;&nbsp;&nbsp; ((p⁵q⁻¹⁰)/(p⁵q⁻⁴))¹/² = (p⁵⁻⁵ &middot; q⁻¹⁰⁻⁽⁻⁴⁾)¹/²</p>
                          <p>&nbsp;&nbsp;&nbsp; = (p⁰ &middot; q⁻⁶)¹/² = (q⁻⁶)¹/² = q⁻³.</p>
                        </div>
                        <div>
                          <p><strong>2. Sederhanakan Bagian Kanan:</strong></p>
                          <p>&nbsp;&nbsp;&nbsp; ((p¹/⁴q⁻¹/²)/(p⁻¹/²q⁻¹/²)) = p^(1/4 - (-1/2)) &middot; q^(-1/2 - (-1/2))</p>
                          <p>&nbsp;&nbsp;&nbsp; = p^(1/4 + 2/4) &middot; q⁰ = p^(3/4) &middot; 1 = p^(3/4).</p>
                        </div>
                        <div>
                          <p><strong>3. Kalikan Kedua Bagian:</strong></p>
                          <p>&nbsp;&nbsp;&nbsp; Hasil = q⁻³ &times; p^(3/4) = p^(3/4) / q³.</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Variasi No 3 */}
                  <div className="bg-yellow-50/60 border-t-2 border-dashed border-yellow-200 pt-3 space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <p className="font-sans text-xs text-slate-700 leading-relaxed">
                        ✍️ <strong className="text-amber-800 font-extrabold">Variasi Mandiri (Angka Baru):</strong>
                        <br />Sederhanakan: ((a⁶b⁻⁸)/(a⁶b⁻⁴))¹/² &times; ((a¹/³b⁻¹/³)/(a⁻²/³b⁻¹/³))
                      </p>
                      <button onClick={() => toggleSolution("lat11_3_var")} className="bg-amber-700 hover:bg-amber-800 text-white font-mono text-[9px] px-2 py-1 rounded cursor-pointer font-bold shrink-0">
                        {openSolutions["lat11_3_var"] ? "TUTUP SOAL BARU" : "SOLUSI SOAL BARU"}
                      </button>
                    </div>
                    {openSolutions["lat11_3_var"] && (
                      <div className="bg-amber-950 text-amber-100 p-4 rounded-lg font-mono text-xs space-y-3 border border-amber-900 animate-fade-in leading-relaxed">
                        <p className="text-amber-300 font-sans font-bold border-b border-amber-900 pb-1">📐 Langkah Penyelesaian Lengkap (Variasi Angka Baru):</p>
                        <div>
                          <p><strong>1. Sederhanakan Bagian Kiri:</strong></p>
                          <p>&nbsp;&nbsp;&nbsp; ((a⁶b⁻⁸)/(a⁶b⁻⁴))¹/² = (a⁶⁻⁶ &middot; b⁻⁸⁻⁽⁻⁴⁾)¹/² = (a⁰ b⁻⁴)¹/²</p>
                          <p>&nbsp;&nbsp;&nbsp; = (b⁻⁴)¹/² = b⁻².</p>
                        </div>
                        <div>
                          <p><strong>2. Sederhanakan Bagian Kanan:</strong></p>
                          <p>&nbsp;&nbsp;&nbsp; ((a¹/³b⁻¹/³)/(a⁻²/³b⁻¹/³)) = a^(1/3 - (-2/3)) &middot; b^(-1/3 - (-1/3))</p>
                          <p>&nbsp;&nbsp;&nbsp; = a^(1/3 + 2/3) &middot; b⁰ = a¹ &middot; 1 = a.</p>
                        </div>
                        <div>
                          <p><strong>3. Kalikan Kedua Bagian:</strong></p>
                          <p>&nbsp;&nbsp;&nbsp; Hasil = b⁻² &times; a = a / b².</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* SECTION 2: PERTUMBUHAN EKSPONEN */}
            <div className="neo-card bg-white p-6 sm:p-8 border-4 border-[--color-brand-coal] rounded-2xl space-y-6 shadow-[4px_4px_0px_0px_var(--color-brand-coal)]">
              <div className="border-b-4 border-[--color-brand-coal] pb-3">
                <span className="text-[10px] font-mono font-bold text-[--color-brand-pink] uppercase tracking-wider block">Bagian 2 &bull; Halaman 10-15</span>
                <h4 className="font-display font-black text-xl sm:text-2xl text-[--color-brand-coal] mt-1">Fungsi Pertumbuhan Eksponen</h4>
              </div>

              <div className="space-y-6">
                <div>
                  <h5 className="font-display font-black text-sm text-[--color-brand-coal] flex items-center gap-2 mb-2">
                    <span className="bg-[--color-brand-pink] text-white text-[10px] font-mono px-2 py-0.5 rounded border border-[--color-brand-coal]">CONTOH SOAL BUKU</span>
                    Pembelahan Bakteri E.coli (Hlm 13)
                  </h5>
                  <div className="bg-slate-50 border-2 border-slate-200 p-4 rounded-xl space-y-3 text-xs sm:text-sm">
                    <p className="font-sans font-bold text-slate-800">
                      Bakteri E.coli membelah diri menjadi 2 setiap 10 menit. Jika semula ada 1.000 bakteri, tentukan jumlah setelah: a) 50 menit, &nbsp;&nbsp; b) 100 menit.
                    </p>
                    <div className="bg-white p-3 rounded-lg font-mono text-[11px] text-emerald-800 leading-relaxed border border-slate-200 space-y-2">
                      <p className="font-sans font-black text-xs text-emerald-950">&gt; Langkah Penyelesaian Lengkap:</p>
                      <p>Gunakan rumus pertumbuhan geometri / eksponen:</p>
                      <p className="font-bold">f(n) = P₀ &times; rⁿ</p>
                      <p>Keterangan: P₀ = jumlah mula-mula (1.000), r = rasio pembelahan (2).</p>
                      <div className="border-t border-slate-100 pt-2">
                        <p><strong>a) Setelah 50 menit:</strong></p>
                        <p>Hitung berapa kali pembelahan (n) terjadi:</p>
                        <p>&nbsp;&nbsp;&nbsp; n = total waktu / waktu pembelahan = 50 / 10 = 5 kali.</p>
                        <p>Substitusikan ke rumus:</p>
                        <p>&nbsp;&nbsp;&nbsp; f(5) = 1.000 &times; 2⁵ = 1.000 &times; 32 = 32.000 bakteri.</p>
                      </div>
                      <div className="border-t border-slate-100 pt-2">
                        <p><strong>b) Setelah 100 menit:</strong></p>
                        <p>Hitung n:</p>
                        <p>&nbsp;&nbsp;&nbsp; n = 100 / 10 = 10 kali.</p>
                        <p>Substitusikan ke rumus:</p>
                        <p>&nbsp;&nbsp;&nbsp; f(10) = 1.000 &times; 2¹⁰ = 1.000 &times; 1.024 = 1.024.000 bakteri.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t-2 border-dashed border-slate-200 my-6"></div>

                <h5 className="font-display font-black text-sm text-[--color-brand-coal] flex items-center gap-2 pt-2">
                  <span className="bg-[--color-brand-pink] text-white text-[10px] font-mono px-2 py-0.5 rounded border border-[--color-brand-coal]">LATIHAN 1.2 (HLM 15)</span>
                  Latihan Soal Resmi & Variasi Mandiri
                </h5>

                {/* Lat 1.2 No 1 */}
                <div className="bg-slate-50 border-2 border-[--color-brand-coal] p-4 rounded-xl space-y-4 shadow-[2px_2px_0px_0px_var(--color-brand-coal)]">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <p className="font-sans font-extrabold text-xs text-slate-800 leading-relaxed">
                        📘 <strong className="text-[--color-brand-pink]">Soal Asli Buku Cetak No 1:</strong>
                        <br />Bakteri pembusuk membelah diri menjadi 2 setiap 20 menit. Jika semula ada 40 bakteri, tentukan jumlah setelah 2 jam!
                      </p>
                      <button onClick={() => toggleSolution("lat12_1")} className="bg-slate-900 hover:bg-slate-800 text-white font-mono text-[9px] px-2 py-1 rounded cursor-pointer font-bold shrink-0">
                        {openSolutions["lat12_1"] ? "TUTUP SOLUSI" : "LIHAT SOLUSI"}
                      </button>
                    </div>
                    {openSolutions["lat12_1"] && (
                      <div className="bg-slate-950 text-yellow-300 p-4 rounded-lg font-mono text-xs space-y-3 border-2 border-slate-900 animate-fade-in leading-relaxed">
                        <p className="text-white font-sans font-bold border-b border-slate-800 pb-1">📐 Langkah Penyelesaian Lengkap (Soal Asli):</p>
                        <p>1. <strong>Identifikasi Nilai:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; P₀ = 40, r = 2, Periode T = 20 menit.</p>
                        <p>2. <strong>Hitung nilai n (fase pembelahan):</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; Total waktu t = 2 jam = 120 menit.</p>
                        <p>&nbsp;&nbsp;&nbsp; n = t / T = 120 / 20 = 6 kali pembelahan.</p>
                        <p>3. <strong>Hitung Populasi Akhir:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; P(6) = 40 &times; 2⁶ = 40 &times; 64 = 2.560 bakteri.</p>
                      </div>
                    )}
                  </div>

                  {/* Variasi Lat 1.2 No 1 */}
                  <div className="bg-yellow-50/60 border-t-2 border-dashed border-yellow-200 pt-3 space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <p className="font-sans text-xs text-slate-700 leading-relaxed">
                        ✍️ <strong className="text-amber-800 font-extrabold">Variasi Mandiri (Angka Baru):</strong>
                        <br />Bakteri pembusuk membelah diri menjadi 2 setiap 15 menit. Jika semula ada 50 bakteri, tentukan jumlah setelah 1,5 jam!
                      </p>
                      <button onClick={() => toggleSolution("lat12_1_var")} className="bg-amber-700 hover:bg-amber-800 text-white font-mono text-[9px] px-2 py-1 rounded cursor-pointer font-bold shrink-0">
                        {openSolutions["lat12_1_var"] ? "TUTUP SOAL BARU" : "SOLUSI SOAL BARU"}
                      </button>
                    </div>
                    {openSolutions["lat12_1_var"] && (
                      <div className="bg-amber-950 text-amber-100 p-4 rounded-lg font-mono text-xs space-y-3 border border-amber-900 animate-fade-in leading-relaxed">
                        <p className="text-amber-300 font-sans font-bold border-b border-amber-900 pb-1">📐 Langkah Penyelesaian Lengkap (Variasi Angka Baru):</p>
                        <p>1. <strong>Identifikasi Nilai:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; P₀ = 50, r = 2, Periode T = 15 menit.</p>
                        <p>2. <strong>Hitung n:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; Total waktu t = 1.5 jam = 90 menit.</p>
                        <p>&nbsp;&nbsp;&nbsp; n = 90 / 15 = 6 kali pembelahan.</p>
                        <p>3. <strong>Hitung hasil akhir:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; P(6) = 50 &times; 2⁶ = 50 &times; 64 = 3.200 bakteri.</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Lat 1.2 No 2 */}
                <div className="bg-slate-50 border-2 border-[--color-brand-coal] p-4 rounded-xl space-y-4 shadow-[2px_2px_0px_0px_var(--color-brand-coal)]">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <p className="font-sans font-extrabold text-xs text-slate-800 leading-relaxed">
                        📘 <strong className="text-[--color-brand-pink]">Soal Asli Buku Cetak No 2:</strong>
                        <br />Virus influenza membelah diri menjadi 3 setiap jam. Jika semula ada 10 virus, tentukan jumlah setelah 6 jam!
                      </p>
                      <button onClick={() => toggleSolution("lat12_2")} className="bg-slate-900 hover:bg-slate-800 text-white font-mono text-[9px] px-2 py-1 rounded cursor-pointer font-bold shrink-0">
                        {openSolutions["lat12_2"] ? "TUTUP SOLUSI" : "LIHAT SOLUSI"}
                      </button>
                    </div>
                    {openSolutions["lat12_2"] && (
                      <div className="bg-slate-950 text-yellow-300 p-4 rounded-lg font-mono text-xs space-y-3 border-2 border-slate-900 animate-fade-in leading-relaxed">
                        <p className="text-white font-sans font-bold border-b border-slate-800 pb-1">📐 Langkah Penyelesaian Lengkap (Soal Asli):</p>
                        <p>1. <strong>Identifikasi Nilai:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; P₀ = 10, r = 3, Periode T = 1 jam.</p>
                        <p>2. <strong>Hitung n:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; t = 6 jam &rArr; n = 6 / 1 = 6 kali pembelahan.</p>
                        <p>3. <strong>Hitung hasil akhir:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; P(6) = 10 &times; 3⁶</p>
                        <p>&nbsp;&nbsp;&nbsp; Karena 3⁶ = 729,</p>
                        <p>&nbsp;&nbsp;&nbsp; P(6) = 10 &times; 729 = 7.290 virus.</p>
                      </div>
                    )}
                  </div>

                  {/* Variasi Lat 1.2 No 2 */}
                  <div className="bg-yellow-50/60 border-t-2 border-dashed border-yellow-200 pt-3 space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <p className="font-sans text-xs text-slate-700 leading-relaxed">
                        ✍️ <strong className="text-amber-800 font-extrabold">Variasi Mandiri (Angka Baru):</strong>
                        <br />Virus influenza membelah diri menjadi 3 setiap 2 jam. Jika semula ada 5 virus, tentukan jumlah setelah 8 jam!
                      </p>
                      <button onClick={() => toggleSolution("lat12_2_var")} className="bg-amber-700 hover:bg-amber-800 text-white font-mono text-[9px] px-2 py-1 rounded cursor-pointer font-bold shrink-0">
                        {openSolutions["lat12_2_var"] ? "TUTUP SOAL BARU" : "SOLUSI SOAL BARU"}
                      </button>
                    </div>
                    {openSolutions["lat12_2_var"] && (
                      <div className="bg-amber-950 text-amber-100 p-4 rounded-lg font-mono text-xs space-y-3 border border-amber-900 animate-fade-in leading-relaxed">
                        <p className="text-amber-300 font-sans font-bold border-b border-amber-900 pb-1">📐 Langkah Penyelesaian Lengkap (Variasi Angka Baru):</p>
                        <p>1. <strong>Identifikasi Nilai:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; P₀ = 5, r = 3, Periode T = 2 jam.</p>
                        <p>2. <strong>Hitung n:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; t = 8 jam &rArr; n = 8 / 2 = 4 kali pembelahan.</p>
                        <p>3. <strong>Hitung hasil akhir:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; P(4) = 5 &times; 3⁴</p>
                        <p>&nbsp;&nbsp;&nbsp; Karena 3⁴ = 81,</p>
                        <p>&nbsp;&nbsp;&nbsp; P(4) = 5 &times; 81 = 405 virus.</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* SECTION 3: PELURUHAN EKSPONEN */}
            <div className="neo-card bg-white p-6 sm:p-8 border-4 border-[--color-brand-coal] rounded-2xl space-y-6 shadow-[4px_4px_0px_0px_var(--color-brand-coal)]">
              <div className="border-b-4 border-[--color-brand-coal] pb-3">
                <span className="text-[10px] font-mono font-bold text-[--color-brand-pink] uppercase tracking-wider block">Bagian 3 &bull; Halaman 16-18</span>
                <h4 className="font-display font-black text-xl sm:text-2xl text-[--color-brand-coal] mt-1">Fungsi Peluruhan Eksponen</h4>
              </div>

              <div className="space-y-6">
                <div>
                  <h5 className="font-display font-black text-sm text-[--color-brand-coal] flex items-center gap-2 mb-2">
                    <span className="bg-[--color-brand-pink] text-white text-[10px] font-mono px-2 py-0.5 rounded border border-[--color-brand-coal]">CONTOH SOAL BUKU</span>
                    Massa Zat Radioaktif (Hlm 16)
                  </h5>
                  <div className="bg-slate-50 border-2 border-slate-200 p-4 rounded-xl space-y-3 text-xs sm:text-sm">
                    <p className="font-sans font-bold text-slate-800">
                      Zat radioaktif 500 gram meluruh 10% setiap jam. Tentukan sisa zat setelah 5 jam!
                    </p>
                    <div className="bg-white p-3 rounded-lg font-mono text-[11px] text-emerald-800 leading-relaxed border border-slate-200 space-y-2">
                      <p className="font-sans font-black text-xs text-emerald-950">&gt; Langkah Penyelesaian Lengkap:</p>
                      <p>Gunakan rumus peluruhan geometri / eksponen:</p>
                      <p className="font-bold">A(t) = A₀ &times; (1 - r)ᵗ</p>
                      <p>Keterangan:</p>
                      <p>&nbsp;&nbsp;&nbsp; A₀ = Massa awal (500 gram)</p>
                      <p>&nbsp;&nbsp;&nbsp; r = Laju peluruhan per jam (10% = 0.1)</p>
                      <p>&nbsp;&nbsp;&nbsp; t = Waktu dalam jam (5 jam)</p>
                      <div className="border-t border-slate-100 pt-2">
                        <p><strong>Substitusikan:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; A(5) = 500 &times; (1 - 0.1)⁵</p>
                        <p>&nbsp;&nbsp;&nbsp; A(5) = 500 &times; (0.9)⁵</p>
                        <p>Hitung (0.9)⁵ = 0.9 &times; 0.9 &times; 0.9 &times; 0.9 &times; 0.9 = 0.59049.</p>
                        <p>&nbsp;&nbsp;&nbsp; A(5) = 500 &times; 0.59049 = 295.245 gram.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t-2 border-dashed border-slate-200 my-6"></div>

                <h5 className="font-display font-black text-sm text-[--color-brand-coal] flex items-center gap-2 pt-2">
                  <span className="bg-[--color-brand-pink] text-white text-[10px] font-mono px-2 py-0.5 rounded border border-[--color-brand-coal]">LATIHAN 1.3 (HLM 18)</span>
                  Latihan Soal Resmi & Variasi Mandiri
                </h5>

                {/* Lat 1.3 No 1 */}
                <div className="bg-slate-50 border-2 border-[--color-brand-coal] p-4 rounded-xl space-y-4 shadow-[2px_2px_0px_0px_var(--color-brand-coal)]">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <p className="font-sans font-extrabold text-xs text-slate-800 leading-relaxed">
                        📘 <strong className="text-[--color-brand-pink]">Soal Asli Buku Cetak No 1:</strong>
                        <br />Obat bius 200 mg berkurang 50% setiap jam di tubuh pasien. Tentukan sisa obat setelah 5 jam!
                      </p>
                      <button onClick={() => toggleSolution("lat13_1")} className="bg-slate-900 hover:bg-slate-800 text-white font-mono text-[9px] px-2 py-1 rounded cursor-pointer font-bold shrink-0">
                        {openSolutions["lat13_1"] ? "TUTUP SOLUSI" : "LIHAT SOLUSI"}
                      </button>
                    </div>
                    {openSolutions["lat13_1"] && (
                      <div className="bg-slate-950 text-yellow-300 p-4 rounded-lg font-mono text-xs space-y-3 border-2 border-slate-900 animate-fade-in leading-relaxed">
                        <p className="text-white font-sans font-bold border-b border-slate-800 pb-1">📐 Langkah Penyelesaian Lengkap (Soal Asli):</p>
                        <p>1. <strong>Identifikasi Nilai:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; A₀ = 200, r = 50% = 0.5, t = 5 jam.</p>
                        <p>2. <strong>Substitusikan ke Rumus:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; A(5) = 200 &times; (1 - 0.5)⁵</p>
                        <p>&nbsp;&nbsp;&nbsp; A(5) = 200 &times; (0.5)⁵</p>
                        <p>3. <strong>Hitung nilai:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; (0.5)⁵ = 1/32</p>
                        <p>&nbsp;&nbsp;&nbsp; A(5) = 200 &times; 1/32 = 6.25 mg.</p>
                      </div>
                    )}
                  </div>

                  {/* Variasi Lat 1.3 No 1 */}
                  <div className="bg-yellow-50/60 border-t-2 border-dashed border-yellow-200 pt-3 space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <p className="font-sans text-xs text-slate-700 leading-relaxed">
                        ✍️ <strong className="text-amber-800 font-extrabold">Variasi Mandiri (Angka Baru):</strong>
                        <br />Obat bius 300 mg berkurang 50% setiap jam di tubuh pasien. Tentukan sisa obat setelah 4 jam!
                      </p>
                      <button onClick={() => toggleSolution("lat13_1_var")} className="bg-amber-700 hover:bg-amber-800 text-white font-mono text-[9px] px-2 py-1 rounded cursor-pointer font-bold shrink-0">
                        {openSolutions["lat13_1_var"] ? "TUTUP SOAL BARU" : "SOLUSI SOAL BARU"}
                      </button>
                    </div>
                    {openSolutions["lat13_1_var"] && (
                      <div className="bg-amber-950 text-amber-100 p-4 rounded-lg font-mono text-xs space-y-3 border border-amber-900 animate-fade-in leading-relaxed">
                        <p className="text-amber-300 font-sans font-bold border-b border-amber-900 pb-1">📐 Langkah Penyelesaian Lengkap (Variasi Angka Baru):</p>
                        <p>1. <strong>Identifikasi Nilai:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; A₀ = 300 mg, r = 50% = 0.5, t = 4 jam.</p>
                        <p>2. <strong>Substitusikan:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; A(4) = 300 &times; (0.5)⁴</p>
                        <p>3. <strong>Hitung:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; (0.5)⁴ = 1/16</p>
                        <p>&nbsp;&nbsp;&nbsp; A(4) = 300 / 16 = 18.75 mg.</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Lat 1.3 No 2 */}
                <div className="bg-slate-50 border-2 border-[--color-brand-coal] p-4 rounded-xl space-y-4 shadow-[2px_2px_0px_0px_var(--color-brand-coal)]">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <p className="font-sans font-extrabold text-xs text-slate-800 leading-relaxed">
                        📘 <strong className="text-[--color-brand-pink]">Soal Asli Buku Cetak No 2:</strong>
                        <br />Populasi badak jawa 80 ekor berkurang 5% setiap tahun. Tentukan estimasi populasi setelah 10 tahun!
                      </p>
                      <button onClick={() => toggleSolution("lat13_2")} className="bg-slate-900 hover:bg-slate-800 text-white font-mono text-[9px] px-2 py-1 rounded cursor-pointer font-bold shrink-0">
                        {openSolutions["lat13_2"] ? "TUTUP SOLUSI" : "LIHAT SOLUSI"}
                      </button>
                    </div>
                    {openSolutions["lat13_2"] && (
                      <div className="bg-slate-950 text-yellow-300 p-4 rounded-lg font-mono text-xs space-y-3 border-2 border-slate-900 animate-fade-in leading-relaxed">
                        <p className="text-white font-sans font-bold border-b border-slate-800 pb-1">📐 Langkah Penyelesaian Lengkap (Soal Asli):</p>
                        <p>1. <strong>Identifikasi Nilai:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; P₀ = 80, r = 5% = 0.05, t = 10 tahun.</p>
                        <p>2. <strong>Substitusikan ke Rumus:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; P(10) = 80 &times; (1 - 0.05)¹⁰</p>
                        <p>&nbsp;&nbsp;&nbsp; P(10) = 80 &times; (0.95)¹⁰</p>
                        <p>3. <strong>Hitung:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; (0.95)¹⁰ &asymp; 0.5987</p>
                        <p>&nbsp;&nbsp;&nbsp; P(10) = 80 &times; 0.5987 = 47.9 ekor.</p>
                        <p>&nbsp;&nbsp;&nbsp; Bulatkan ke bawah (karena populasi hewan): <strong>47 ekor</strong>.</p>
                      </div>
                    )}
                  </div>

                  {/* Variasi Lat 1.3 No 2 */}
                  <div className="bg-yellow-50/60 border-t-2 border-dashed border-yellow-200 pt-3 space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <p className="font-sans text-xs text-slate-700 leading-relaxed">
                        ✍️ <strong className="text-amber-800 font-extrabold">Variasi Mandiri (Angka Baru):</strong>
                        <br />Populasi gajah sumatera 100 ekor berkurang 4% setiap tahun. Tentukan estimasi populasi setelah 5 tahun!
                      </p>
                      <button onClick={() => toggleSolution("lat13_2_var")} className="bg-amber-700 hover:bg-amber-800 text-white font-mono text-[9px] px-2 py-1 rounded cursor-pointer font-bold shrink-0">
                        {openSolutions["lat13_2_var"] ? "TUTUP SOAL BARU" : "SOLUSI SOAL BARU"}
                      </button>
                    </div>
                    {openSolutions["lat13_2_var"] && (
                      <div className="bg-amber-950 text-amber-100 p-4 rounded-lg font-mono text-xs space-y-3 border border-amber-900 animate-fade-in leading-relaxed">
                        <p className="text-amber-300 font-sans font-bold border-b border-amber-900 pb-1">📐 Langkah Penyelesaian Lengkap (Variasi Angka Baru):</p>
                        <p>1. <strong>Identifikasi Nilai:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; P₀ = 100, r = 4% = 0.04, t = 5 tahun.</p>
                        <p>2. <strong>Substitusikan:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; P(5) = 100 &times; (1 - 0.04)⁵ = 100 &times; (0.96)⁵</p>
                        <p>3. <strong>Hitung:</strong></p>
                        <p>&nbsp;&nbsp;&nbsp; (0.96)⁵ &asymp; 0.81537</p>
                        <p>&nbsp;&nbsp;&nbsp; P(5) = 100 &times; 0.81537 = 81.537 ekor.</p>
                        <p>&nbsp;&nbsp;&nbsp; Bulatkan ke bawah: <strong>81 ekor</strong>.</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* SECTION 4: BENTUK AKAR */}
            <div className="neo-card bg-white p-6 sm:p-8 border-4 border-[--color-brand-coal] rounded-2xl space-y-6 shadow-[4px_4px_0px_0px_var(--color-brand-coal)]">
              <div className="border-b-4 border-[--color-brand-coal] pb-3">
                <span className="text-[10px] font-mono font-bold text-[--color-brand-pink] uppercase tracking-wider block">Bagian 4 &bull; Halaman 19-21</span>
                <h4 className="font-display font-black text-xl sm:text-2xl text-[--color-brand-coal] mt-1">Bentuk Akar & Merasionalkannya</h4>
              </div>

              <div className="space-y-6">
                <div>
                  <h5 className="font-display font-black text-sm text-[--color-brand-coal] flex items-center gap-2 mb-2">
                    <span className="bg-[--color-brand-pink] text-white text-[10px] font-mono px-2 py-0.5 rounded border border-[--color-brand-coal]">CONTOH SOAL BUKU</span>
                    Sederhanakan Akar (Hlm 20)
                  </h5>
                  <div className="bg-slate-50 border-2 border-slate-200 p-4 rounded-xl space-y-3 text-xs sm:text-sm">
                    <p className="font-sans font-bold text-slate-800">
                      Sederhanakan: a) &radic;48, &nbsp;&nbsp; b) &radic;75, &nbsp;&nbsp; c) &radic;18 + &radic;8
                    </p>
                    <div className="bg-white p-3 rounded-lg font-mono text-[11px] text-emerald-800 leading-relaxed border border-slate-200 space-y-2">
                      <p className="font-sans font-black text-xs text-emerald-950">&gt; Langkah Penyelesaian Lengkap:</p>
                      <p>Sifat dasar penyederhanaan bentuk akar: &radic;(a &times; b) = &radic;a &times; &radic;b, carilah faktor kuadrat terbesar (seperti 4, 9, 16, 25, 36, 48, dll).</p>
                      <div className="border-t border-slate-100 pt-2">
                        <p><strong>Penyelesaian a): &radic;48</strong></p>
                        <p>Cari faktor dari 48 yang merupakan bilangan kuadrat terbesar: 48 = 16 &times; 3.</p>
                        <p>&nbsp;&nbsp;&nbsp; &radic;48 = &radic;(16 &times; 3) = &radic;16 &times; &radic;3 = 4&radic;3.</p>
                      </div>
                      <div className="border-t border-slate-100 pt-2">
                        <p><strong>Penyelesaian b): &radic;75</strong></p>
                        <p>75 = 25 &times; 3.</p>
                        <p>&nbsp;&nbsp;&nbsp; &radic;75 = &radic;(25 &times; 3) = &radic;25 &times; &radic;3 = 5&radic;3.</p>
                      </div>
                      <div className="border-t border-slate-100 pt-2">
                        <p><strong>Penyelesaian c): &radic;18 + &radic;8</strong></p>
                        <p>Sederhanakan masing-masing suku:</p>
                        <p>&nbsp;&nbsp;&nbsp; &radic;18 = &radic;(9 &times; 2) = 3&radic;2.</p>
                        <p>&nbsp;&nbsp;&nbsp; &radic;8 = &radic;(4 &times; 2) = 2&radic;2.</p>
                        <p>Jumlahkan:</p>
                        <p>&nbsp;&nbsp;&nbsp; 3&radic;2 + 2&radic;2 = (3 + 2)&radic;2 = 5&radic;2.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t-2 border-dashed border-slate-200 my-6"></div>

                <h5 className="font-display font-black text-sm text-[--color-brand-coal] flex items-center gap-2 pt-2">
                  <span className="bg-[--color-brand-pink] text-white text-[10px] font-mono px-2 py-0.5 rounded border border-[--color-brand-coal]">LATIHAN 1.4 (HLM 21)</span>
                  Latihan Soal Resmi & Variasi Mandiri
                </h5>

                {/* Lat 1.4 No 1 */}
                <div className="bg-slate-50 border-2 border-[--color-brand-coal] p-4 rounded-xl space-y-4 shadow-[2px_2px_0px_0px_var(--color-brand-coal)]">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <p className="font-sans font-extrabold text-xs text-slate-800 leading-relaxed">
                        📘 <strong className="text-[--color-brand-pink]">Soal Asli Buku Cetak No 1:</strong>
                        <br />Sederhanakan:
                        <br />a) &radic;12 &nbsp;&nbsp; b) &radic;32 &nbsp;&nbsp; c) 3&radic;2 + 5&radic;2 &nbsp;&nbsp; d) 3&radic;24 - &radic;150
                      </p>
                      <button onClick={() => toggleSolution("lat14_1")} className="bg-slate-900 hover:bg-slate-800 text-white font-mono text-[9px] px-2 py-1 rounded cursor-pointer font-bold shrink-0">
                        {openSolutions["lat14_1"] ? "TUTUP SOLUSI" : "LIHAT SOLUSI"}
                      </button>
                    </div>
                    {openSolutions["lat14_1"] && (
                      <div className="bg-slate-950 text-yellow-300 p-4 rounded-lg font-mono text-xs space-y-3 border-2 border-slate-900 animate-fade-in leading-relaxed">
                        <p className="text-white font-sans font-bold border-b border-slate-800 pb-1">📐 Langkah Penyelesaian Lengkap (Soal Asli):</p>
                        <p>a) &radic;12 = &radic;(4 &times; 3) = 2&radic;3.</p>
                        <p>b) &radic;32 = &radic;(16 &times; 2) = 4&radic;2.</p>
                        <p>c) 3&radic;2 + 5&radic;2 = (3 + 5)&radic;2 = 8&radic;2.</p>
                        <p>d) 3&radic;24 - &radic;150 = 3&radic;(4 &times; 6) - &radic;(25 &times; 6) = 3(2&radic;6) - 5&radic;6 = 6&radic;6 - 5&radic;6 = &radic;6.</p>
                      </div>
                    )}
                  </div>

                  {/* Variasi Lat 1.4 No 1 */}
                  <div className="bg-yellow-50/60 border-t-2 border-dashed border-yellow-200 pt-3 space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <p className="font-sans text-xs text-slate-700 leading-relaxed">
                        ✍️ <strong className="text-amber-800 font-extrabold">Variasi Mandiri (Angka Baru):</strong>
                        <br />Sederhanakan bentuk akar berikut:
                        <br />a) &radic;18 &nbsp;&nbsp; b) &radic;50 &nbsp;&nbsp; c) 4&radic;3 + 6&radic;3 &nbsp;&nbsp; d) 2&radic;27 - &radic;75
                      </p>
                      <button onClick={() => toggleSolution("lat14_1_var")} className="bg-amber-700 hover:bg-amber-800 text-white font-mono text-[9px] px-2 py-1 rounded cursor-pointer font-bold shrink-0">
                        {openSolutions["lat14_1_var"] ? "TUTUP SOAL BARU" : "SOLUSI SOAL BARU"}
                      </button>
                    </div>
                    {openSolutions["lat14_1_var"] && (
                      <div className="bg-amber-950 text-amber-100 p-4 rounded-lg font-mono text-xs space-y-3 border border-amber-900 animate-fade-in leading-relaxed">
                        <p className="text-amber-300 font-sans font-bold border-b border-amber-900 pb-1">📐 Langkah Penyelesaian Lengkap (Variasi Angka Baru):</p>
                        <p>a) &radic;18 = &radic;(9 &times; 2) = 3&radic;2.</p>
                        <p>b) &radic;50 = &radic;(25 &times; 2) = 5&radic;2.</p>
                        <p>c) 4&radic;3 + 6&radic;3 = (4 + 6)&radic;3 = 10&radic;3.</p>
                        <p>d) 2&radic;27 - &radic;75 = 2&radic;(9 &times; 3) - &radic;(25 &times; 3) = 2(3&radic;3) - 5&radic;3 = 6&radic;3 - 5&radic;3 = &radic;3.</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Lat 1.4 No 2 */}
                <div className="bg-slate-50 border-2 border-[--color-brand-coal] p-4 rounded-xl space-y-4 shadow-[2px_2px_0px_0px_var(--color-brand-coal)]">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <p className="font-sans font-extrabold text-xs text-slate-800 leading-relaxed">
                        📘 <strong className="text-[--color-brand-pink]">Soal Asli Buku Cetak No 2:</strong>
                        <br />Rasionalkan pecahan berikut:
                        <br />a) 2 / &radic;3 &nbsp;&nbsp;&nbsp;&nbsp; b) 3 / (2 + &radic;3) &nbsp;&nbsp;&nbsp;&nbsp; c) &radic;2 / (&radic;5 - &radic;3)
                      </p>
                      <button onClick={() => toggleSolution("lat14_2")} className="bg-slate-900 hover:bg-slate-800 text-white font-mono text-[9px] px-2 py-1 rounded cursor-pointer font-bold shrink-0">
                        {openSolutions["lat14_2"] ? "TUTUP SOLUSI" : "LIHAT SOLUSI"}
                      </button>
                    </div>
                    {openSolutions["lat14_2"] && (
                      <div className="bg-slate-950 text-yellow-300 p-4 rounded-lg font-mono text-xs space-y-3 border-2 border-slate-900 animate-fade-in leading-relaxed">
                        <p className="text-white font-sans font-bold border-b border-slate-800 pb-1">📐 Langkah Penyelesaian Lengkap (Soal Asli):</p>
                        <div>
                          <p><strong>a) 2 / &radic;3</strong></p>
                          <p>Kalikan pembilang dan penyebut dengan sekawan pembagi (&radic;3):</p>
                          <p>&nbsp;&nbsp;&nbsp; (2 / &radic;3) &times; (&radic;3 / &radic;3) = 2&radic;3 / 3 = &sup2;&frasl;₃&radic;3.</p>
                        </div>
                        <div>
                          <p><strong>b) 3 / (2 + &radic;3)</strong></p>
                          <p>Kalikan dengan sekawannya yaitu (2 - &radic;3):</p>
                          <p>&nbsp;&nbsp;&nbsp; (3 / (2 + &radic;3)) &times; ((2 - &radic;3) / (2 - &radic;3))</p>
                          <p>&nbsp;&nbsp;&nbsp; = 3(2 - &radic;3) / (2² - (&radic;3)²)</p>
                          <p>&nbsp;&nbsp;&nbsp; = 3(2 - &radic;3) / (4 - 3) = 3(2 - &radic;3) / 1 = 6 - 3&radic;3.</p>
                        </div>
                        <div>
                          <p><strong>c) &radic;2 / (&radic;5 - &radic;3)</strong></p>
                          <p>Kalikan dengan sekawannya yaitu (&radic;5 + &radic;3):</p>
                          <p>&nbsp;&nbsp;&nbsp; (&radic;2 / (&radic;5 - &radic;3)) &times; ((&radic;5 + &radic;3) / (&radic;5 + &radic;3))</p>
                          <p>&nbsp;&nbsp;&nbsp; = (&radic;10 + &radic;6) / (5 - 3)</p>
                          <p>&nbsp;&nbsp;&nbsp; = (&radic;10 + &radic;6) / 2 = &sup1;&frasl;&sup2;(&radic;10 + &radic;6).</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Variasi Lat 1.4 No 2 */}
                  <div className="bg-yellow-50/60 border-t-2 border-dashed border-yellow-200 pt-3 space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <p className="font-sans text-xs text-slate-700 leading-relaxed">
                        ✍️ <strong className="text-amber-800 font-extrabold">Variasi Mandiri (Angka Baru):</strong>
                        <br />Rasionalkan pecahan berikut:
                        <br />a) 5 / &radic;5 &nbsp;&nbsp;&nbsp;&nbsp; b) 4 / (3 + &radic;5) &nbsp;&nbsp;&nbsp;&nbsp; c) &radic;3 / (&radic;7 - &radic;5)
                      </p>
                      <button onClick={() => toggleSolution("lat14_2_var")} className="bg-amber-700 hover:bg-amber-800 text-white font-mono text-[9px] px-2 py-1 rounded cursor-pointer font-bold shrink-0">
                        {openSolutions["lat14_2_var"] ? "TUTUP SOAL BARU" : "SOLUSI SOAL BARU"}
                      </button>
                    </div>
                    {openSolutions["lat14_2_var"] && (
                      <div className="bg-amber-950 text-amber-100 p-4 rounded-lg font-mono text-xs space-y-3 border border-amber-900 animate-fade-in leading-relaxed">
                        <p className="text-amber-300 font-sans font-bold border-b border-amber-900 pb-1">📐 Langkah Penyelesaian Lengkap (Variasi Angka Baru):</p>
                        <div>
                          <p><strong>a) 5 / &radic;5</strong></p>
                          <p>&nbsp;&nbsp;&nbsp; (5 / &radic;5) &times; (&radic;5 / &radic;5) = 5&radic;5 / 5 = &radic;5.</p>
                        </div>
                        <div>
                          <p><strong>b) 4 / (3 + &radic;5)</strong></p>
                          <p>Kalikan sekawan (3 - &radic;5):</p>
                          <p>&nbsp;&nbsp;&nbsp; (4 / (3 + &radic;5)) &times; ((3 - &radic;5) / (3 - &radic;5))</p>
                          <p>&nbsp;&nbsp;&nbsp; = 4(3 - &radic;5) / (3² - 5)</p>
                          <p>&nbsp;&nbsp;&nbsp; = 4(3 - &radic;5) / (9 - 5) = 4(3 - &radic;5) / 4 = 3 - &radic;5.</p>
                        </div>
                        <div>
                          <p><strong>c) &radic;3 / (&radic;7 - &radic;5)</strong></p>
                          <p>Kalikan sekawan (&radic;7 + &radic;5):</p>
                          <p>&nbsp;&nbsp;&nbsp; (&radic;3 / (&radic;7 - &radic;5)) &times; ((&radic;7 + &radic;5) / (&radic;7 + &radic;5))</p>
                          <p>&nbsp;&nbsp;&nbsp; = (&radic;21 + &radic;15) / (7 - 5)</p>
                          <p>&nbsp;&nbsp;&nbsp; = &sup1;&frasl;&sup2;(&radic;21 + &radic;15).</p>
                        </div>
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

      {/* TAB 3: CHALLENGE KUIS */}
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
              <span className="text-5xl animate-bounce inline-block">🏆</span>
              <h3 className="font-display font-black text-2xl text-[--color-brand-coal]">
                MISI 1 BERHASIL DILEWATI!
              </h3>
              <p className="font-sans font-semibold text-slate-600 text-sm leading-relaxed">
                Keren sekali! Kamu berhasil menyelesaikan tantangan kuis eksponen & bentuk akar dengan skor <strong>{score} / {QUIZ_QUESTIONS.length}</strong>. Kamu telah membuka gerbang Logaritma!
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
                  className="neo-btn-sm bg-slate-100 text-[--color-brand-coal] font-display font-bold text-xs"
                >
                  Kembali ke Menu Utama
                </button>
                {onNext && (
                  <button
                    onClick={onNext}
                    className="neo-btn-sm bg-[--color-brand-pink] text-[--color-brand-coal] font-display font-black text-xs"
                  >
                    Lanjut Misi 2 (Logaritma) ➔
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
