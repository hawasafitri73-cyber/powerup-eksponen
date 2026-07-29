export interface Student {
  name: string;
  className: string;
  avatar: string;
}

export interface Progress {
  misi1Completed: boolean;
  misi2Completed: boolean;
  hotsCompleted: boolean;
  hotsScore: number;
  kktpCompleted: boolean;
  kktpReflections: {
    understanding: number; // 1-5 scale
    confidence: number;    // 1-5 scale
    feedbackText: string;
  } | null;
  achievements: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  context: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "first_step",
    title: "Pionir Eksponen",
    description: "Berhasil masuk dan memulai petualangan Eksponen & Logaritma!",
    icon: "Rocket",
    color: "bg-yellow-300",
  },
  {
    id: "quad_eq_master",
    title: "Master Eksponen & Akar",
    description: "Menguasai penyederhanaan Sifat Eksponen dan operasi Bentuk Akar di Misi 1.",
    icon: "ShieldAlert",
    color: "bg-purple-400",
  },
  {
    id: "quad_func_wizard",
    title: "Penyihir Logaritma",
    description: "Berhasil memetakan Sifat Logaritma dan mencocokkan bentuk Eksponen-Logaritma di Misi 2.",
    icon: "Sparkles",
    color: "bg-pink-300",
  },
  {
    id: "hots_champion",
    title: "Pakar Finansial & Bencana",
    description: "Menyelesaikan tantangan HOTS perhitungan bunga majemuk dan skala kekuatan gempa!",
    icon: "Terminal",
    color: "bg-green-400",
  },
  {
    id: "math_warrior",
    title: "Siswa Merdeka",
    description: "Menuntaskan refleksi belajar mandiri serta asesmen KKTP Fase E.",
    icon: "Trophy",
    color: "bg-cyan-300",
  },
];
