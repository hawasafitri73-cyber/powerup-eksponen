import React from "react";
import { Sparkles, HelpCircle } from "lucide-react";

interface KarakterMaskotProps {
  expression?: "happy" | "thinking" | "excited" | "sad" | "talking";
  bubbleText?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export const KarakterMaskot: React.FC<KarakterMaskotProps> = ({
  expression = "happy",
  bubbleText,
  size = "md",
  className = "",
}) => {
  const getFaceEmoji = () => {
    switch (expression) {
      case "happy":
        return "(*＾▽＾*)";
      case "excited":
        return "٩(◕‿◕)۶";
      case "thinking":
        return "(・_・;)?";
      case "sad":
        return "(ಥ﹏ಥ)";
      case "talking":
        return "(＠＾▽＾＠)";
      default:
        return "(*＾▽＾*)";
    }
  };

  const getRobotColor = () => {
    switch (expression) {
      case "excited":
        return "bg-yellow-300";
      case "thinking":
        return "bg-cyan-300";
      case "sad":
        return "bg-red-300";
      default:
        return "bg-purple-300";
    }
  };

  const sizeClasses = {
    sm: "w-20 h-20 text-xs",
    md: "w-32 h-32 text-sm",
    lg: "w-44 h-44 text-base",
  };

  return (
    <div className={`flex items-center gap-4 ${className}`}>
      {/* Speech Bubble */}
      {bubbleText && (
        <div className="relative bg-white border-4 border-[--color-brand-coal] rounded-2xl p-4 shadow-[4px_4px_0px_0px_var(--color-brand-coal)] max-w-xs sm:max-w-md animate-fade-in text-[--color-brand-coal]">
          <p className="font-sans font-bold text-[--color-brand-coal] leading-relaxed">
            {bubbleText}
          </p>
          {/* Bubble Arrow */}
          <div className="absolute right-[-14px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-[--color-brand-coal] border-b-[8px] border-b-transparent"></div>
          <div className="absolute right-[-9px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-white border-b-[6px] border-b-transparent"></div>
        </div>
      )}

      {/* Alge-Bot Figure */}
      <div className="flex flex-col items-center">
        <div
          className={`relative ${sizeClasses[size]} ${getRobotColor()} border-4 border-[--color-brand-coal] rounded-3xl flex flex-col items-center justify-center p-3 shadow-[4px_4px_0px_0px_var(--color-brand-coal)] transition-colors duration-300 animate-cute`}
        >
          {/* Antena */}
          <div className="absolute -top-6 w-1.5 h-6 bg-slate-800 flex flex-col items-center">
            <div className="absolute -top-3.5 w-4.5 h-4.5 bg-yellow-300 border border-slate-700 rounded-full animate-pulse"></div>
          </div>

          {/* Ears/Sidebolts */}
          <div className="absolute -left-3 w-3 h-6 bg-slate-800 rounded-l-md border-l border-y border-slate-700"></div>
          <div className="absolute -right-3 w-3 h-6 bg-slate-800 rounded-r-md border-r border-y border-slate-700"></div>

          {/* Screen Face */}
          <div className="w-full h-2/3 bg-slate-950 rounded-xl flex flex-col items-center justify-center gap-1 p-2 border border-slate-800">
            {/* Eyes */}
            <div className="flex gap-4">
              {expression === "happy" && (
                <>
                  <span className="text-yellow-300 text-lg font-bold">^</span>
                  <span className="text-yellow-300 text-lg font-bold">^</span>
                </>
              )}
              {expression === "excited" && (
                <>
                  <Sparkles className="w-5 h-5 text-yellow-300 animate-spin" />
                  <Sparkles className="w-5 h-5 text-yellow-300 animate-spin" />
                </>
              )}
              {expression === "thinking" && (
                <>
                  <HelpCircle className="w-4 h-4 text-cyan-300" />
                  <HelpCircle className="w-4 h-4 text-cyan-300" />
                </>
              )}
              {expression === "sad" && (
                <>
                  <span className="text-red-400 font-bold font-mono">T</span>
                  <span className="text-red-400 font-bold font-mono">T</span>
                </>
              )}
              {expression === "talking" && (
                <>
                  <span className="text-green-300 text-base font-bold">O</span>
                  <span className="text-green-300 text-base font-bold">O</span>
                </>
              )}
            </div>

            {/* Mouth */}
            <div className="w-8 h-1 bg-yellow-300 rounded-full mt-1"></div>
          </div>

          {/* Little Badge */}
          <div className="mt-1 bg-slate-950 text-white font-mono text-[9px] px-1.5 py-0.5 rounded-md font-bold border border-slate-800">
            a^n
          </div>
        </div>
        <span className="mt-2 font-display font-black text-xs text-[--color-brand-coal] bg-[--color-brand-yellow] px-2.5 py-1 rounded-full border-2 border-[--color-brand-coal] shadow-[2px_2px_0px_0px_var(--color-brand-coal)]">
          ALGE-BOT
        </span>
      </div>
    </div>
  );
};
