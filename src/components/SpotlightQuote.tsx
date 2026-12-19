"use client";

import { useState, useRef, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

type Lang = "en" | "ar" | "fr" | "es" | "de";

const QUOTES: Record<Lang, { text: string, author: string, fontClass: string, dir: "ltr" | "rtl" }> = {
  ar: {
    text: "« أَحَبُّ الأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ »",
    author: "رسول الله ﷺ",
    fontClass: "font-sans text-lg md:text-xl font-medium",
    dir: "rtl"
  },
  fr: {
    text: `"Les actes les plus aimés d'Allah sont les plus constants, même s'ils sont minimes."`,
    author: "Prophète Muhammad (ﷺ)",
    fontClass: "font-mono text-xs md:text-sm",
    dir: "ltr"
  },
  es: {
    text: `"Las acciones más amadas por Allah son las constantes, aunque sean pequeñas."`,
    author: "Profeta Muhammad (ﷺ)",
    fontClass: "font-mono text-xs md:text-sm",
    dir: "ltr"
  },
  de: {
    text: `"Die beliebtesten Taten bei Allah sind jene, die beständig sind, auch wenn sie gering sind."`,
    author: "Prophet Muhammad (ﷺ)",
    fontClass: "font-mono text-xs md:text-sm",
    dir: "ltr"
  },
  en: {
    text: `"The most beloved of deeds to Allah are those that are most consistent, even if they are small."`,
    author: "Prophet Muhammad (ﷺ)",
    fontClass: "font-mono text-xs md:text-sm",
    dir: "ltr"
  }
};

function subscribeLanguage(callback: () => void) {
  window.addEventListener("languagechange", callback);
  return () => window.removeEventListener("languagechange", callback);
}

function getClientLanguage(): Lang {
  const userLang = navigator.language.toLowerCase();
  if (userLang.startsWith("ar")) return "ar";
  if (userLang.startsWith("fr")) return "fr";
  if (userLang.startsWith("es")) return "es";
  if (userLang.startsWith("de")) return "de";
  return "en";
}

export function SpotlightQuote() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);
  const lang = useSyncExternalStore<Lang>(
    subscribeLanguage,
    getClientLanguage,
    () => "en"
  );
  const divRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const currentQuote = QUOTES[lang];

  return (
    <div 
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      dir={currentQuote.dir}
      className="relative w-full flex-1 min-h-[120px] flex flex-col items-center justify-center overflow-hidden cursor-crosshair group"
    >
      {/* Background hidden text */}
      <div className={cn(currentQuote.fontClass, "flex flex-col items-center justify-center gap-3 text-slate-800/30 text-center select-none pointer-events-none italic leading-relaxed")}>
        <p>{currentQuote.text}</p>
        <span className="text-slate-800/20 font-bold">{currentQuote.author}</span>
      </div>

      {/* Spotlight revealed text using CSS masking (Mouse) */}
      <div
        className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center transition-opacity duration-200 hidden sm:flex"
        style={{
          opacity: opacity,
          WebkitMaskImage: `radial-gradient(150px circle at ${position.x}px ${position.y}px, black 15%, transparent 100%)`,
          maskImage: `radial-gradient(150px circle at ${position.x}px ${position.y}px, black 15%, transparent 100%)`
        }}
      >
        <div className={cn(currentQuote.fontClass, "flex flex-col items-center justify-center gap-3 text-cyan-400 text-center italic leading-relaxed drop-shadow-[0_0_8px_rgba(6,182,212,0.6)]")}>
          <p>{currentQuote.text}</p>
          <span className="text-cyan-600/80 font-bold">{currentQuote.author}</span>
        </div>
      </div>

      {/* Endless Shine revealed text (Mobile/Touch) */}
      <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center sm:hidden">
        <div 
          className={cn(
            currentQuote.fontClass, 
            "flex flex-col items-center justify-center gap-3 text-transparent bg-clip-text bg-gradient-to-r from-slate-600 via-cyan-400 to-slate-600 text-center italic leading-relaxed",
            currentQuote.dir === 'rtl' ? 'animate-shimmer-rtl' : 'animate-shimmer-ltr'
          )}
          style={{ backgroundSize: "200% auto" }}
        >
          <p>{currentQuote.text}</p>
          <span className="font-bold">{currentQuote.author}</span>
        </div>
      </div>
    </div>
  );
}
