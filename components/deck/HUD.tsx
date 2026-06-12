"use client";

import { motion } from "framer-motion";
import type { SlideDef, SlideTheme } from "./types";

/**
 * 미니멀 HUD — 발표 화면을 해치지 않는 수준의 메타 정보.
 * 하단: 진행 바(누적 클릭) + 액트 라벨 + 슬라이드 번호 + 현재 슬라이드 스텝 도트.
 */
export default function HUD({
  slides,
  s,
  k,
  progress,
  theme,
}: {
  slides: SlideDef[];
  s: number;
  k: number;
  progress: number;
  theme: SlideTheme;
}) {
  const def = slides[s];
  const dim = theme === "night" ? "text-bone/40" : "text-ink/35";
  const strong = theme === "night" ? "text-bone/70" : "text-ink/60";
  const dotOn = theme === "night" ? "bg-bone/80" : "bg-ink/70";
  const dotOff = theme === "night" ? "bg-bone/20" : "bg-ink/15";

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40">
      <div className="flex items-end justify-between px-7 pb-4">
        <div className={`font-mono text-[10px] tracking-[0.3em] uppercase ${dim}`}>
          {def.act}
        </div>
        <div className="flex items-center gap-4">
          {def.steps > 1 && (
            <div className="flex items-center gap-[5px]">
              {Array.from({ length: def.steps }).map((_, i) => (
                <span
                  key={i}
                  className={`h-[3px] w-[3px] rounded-full transition-colors duration-300 ${
                    i <= k ? dotOn : dotOff
                  }`}
                />
              ))}
            </div>
          )}
          <div className={`font-mono text-[11px] tabular-nums ${strong}`}>
            {String(s + 1).padStart(2, "0")}
            <span className={dim}> / {String(slides.length).padStart(2, "0")}</span>
          </div>
        </div>
      </div>
      <div className={`h-[2px] w-full ${theme === "night" ? "bg-bone/10" : "bg-ink/8"}`}>
        <motion.div
          className="h-full bg-orange"
          animate={{ width: `${progress * 100}%` }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}
