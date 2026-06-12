"use client";

import { motion } from "framer-motion";
import type { SlideProps } from "@/components/deck/types";
import TextSplit from "@/components/ui/TextSplit";
import Step from "@/components/ui/Step";
import Grain from "@/components/ui/Grain";

const EXPO = [0.16, 1, 0.3, 1] as const;

/**
 * 결정적 더스트 필드 — Particles(mode="dust") 대체.
 * (Particles 의 의사난수가 x/y 축 간 격자 상관을 가져 입자가 대각선 한 줄로
 *  정렬되는 문제가 있어, 이 씬에서는 축별로 독립적인 2차 합동식을 쓴다.
 *  렌더 경로 Math.random() 금지 규칙 준수 — 전부 인덱스 기반 결정적 수식.)
 */
type DustDot = { x: number; y: number; s: number; o: number; layer: number };

const DUST: DustDot[] = Array.from({ length: 180 }, (_, i) => ({
  x: (((i * i * 7 + i * 37 + 11) % 89) / 89) * 100,
  y: (((i * i * 11 + i * 53 + 29) % 97) / 97) * 100,
  s: 1.5 + (((i * i * 5 + i * 41 + 3) % 83) / 83) * 2.2,
  o: 0.18 + (((i * i * 3 + i * 29 + 17) % 101) / 101) * 0.42,
  layer: i % 3,
}));

// 레이어별 느린 부유 드리프트 (px, 초) — 서로 다른 주기로 패럴랙스 효과
const DUST_LAYERS = [
  { dx: 11, dy: -16, dur: 26 },
  { dx: -9, dy: -22, dur: 34 },
  { dx: 7, dy: -12, dur: 21 },
] as const;

/**
 * S01 — 오프닝 히어로. "마지막 서명"
 * STEP 0: 킥커 + 메가 타이틀 + 펜 스트로크 (자동)
 * STEP 1: 서브 카피
 * STEP 2: 연사 크레딧 + 조작 안내
 */
export default function S01_Hero({ step }: SlideProps) {
  return (
    <section
      data-scene="s01"
      className="relative h-full w-full overflow-hidden bg-paper"
    >
      {/* 배경 레이어 — 부유하는 더스트 (3 패럴랙스 레이어, 결정적 분포) */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {DUST_LAYERS.map((layer, li) => (
          <motion.div
            key={li}
            className="absolute inset-0"
            initial={false}
            animate={{
              x: [0, layer.dx, 0],
              y: [0, layer.dy, 0],
            }}
            transition={{
              duration: layer.dur,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {DUST.filter((d: DustDot) => d.layer === li).map(
              (d: DustDot, di: number) => (
                <div
                  key={di}
                  className="absolute rounded-full"
                  style={{
                    left: `${d.x}%`,
                    top: `${d.y}%`,
                    width: `${d.s}px`,
                    height: `${d.s}px`,
                    backgroundColor: "#d04a02",
                    opacity: d.o,
                  }}
                />
              )
            )}
          </motion.div>
        ))}
      </div>
      {/* 하단 거대 오렌지 라디얼 글로우 — 종이 위로 잉크처럼 번지는 웜 시프트 */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-[70vh] animate-pulse-soft"
        style={{
          background:
            "radial-gradient(ellipse 85% 70% at 50% 100%, rgba(208,74,2,0.22), rgba(208,74,2,0.07) 45%, transparent 72%)",
        }}
      />
      {/* 종이 위 희미한 원장(ledger) 가로줄 — 회계의 질감 */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0 47px, #1a1610 47px 48px)",
        }}
      />

      <div className="relative z-10 mx-auto flex h-full max-w-[1500px] flex-col items-center justify-center px-[5vw] pb-[8vh] text-center">
        {/* 킥커 */}
        <motion.div
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: EXPO }}
          className="font-mono text-[11px] tracking-[0.45em] uppercase text-ink/55 md:text-xs"
        >
          SAMIL PwC — SPECIAL LECTURE · 2026. 06
        </motion.div>

        {/* 메가 타이틀 */}
        <h1 className="mt-[4vh] font-display font-black leading-[1.02] tracking-[-0.02em] text-ink">
          <div className="text-[clamp(4rem,13vw,13rem)]">
            <TextSplit text="마지막" per="char" delay={0.5} stagger={0.09} />
          </div>
          <div className="relative mt-[0.5vh] text-[clamp(4rem,13vw,13rem)]">
            <span className="relative inline-block">
              <TextSplit text="서명" per="char" delay={0.95} stagger={0.09} />
              {/* 펜 스트로크 — 서명 모티프 (마운트 자동) */}
              <svg
                viewBox="0 0 560 140"
                className="pointer-events-none absolute -bottom-[0.32em] left-[-12%] w-[124%]"
                fill="none"
                aria-hidden
              >
                <motion.path
                  d="M14 96 C 120 118, 196 52, 282 74 C 350 91, 354 118, 420 96 C 472 79, 514 88, 548 70"
                  stroke="#d04a02"
                  strokeWidth="5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.9 }}
                  transition={{ duration: 1.5, delay: 1.7, ease: EXPO }}
                />
                <motion.circle
                  cx="548"
                  cy="70"
                  r="6"
                  fill="#d04a02"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 0.9 }}
                  transition={{ duration: 0.4, delay: 3.1, ease: EXPO }}
                />
              </svg>
            </span>
          </div>
        </h1>

        {/* STEP 1 — 서브 */}
        <Step at={1} step={step} effect="blur" className="mt-[6vh]">
          <p className="text-balance-k font-display text-[clamp(1.3rem,2.4vw,2.1rem)] font-bold leading-relaxed text-ink-soft">
            AI는 모든 것을 쓸 수 있습니다 —{" "}
            <span className="text-orange">단 하나만 빼고.</span>
          </p>
        </Step>

        {/* STEP 2 — 연사 크레딧 */}
        <Step at={2} step={step} effect="rise" className="mt-[7vh]">
          <div className="flex flex-col items-center gap-3">
            <div className="h-10 w-px bg-ink/25" />
            <div className="font-mono text-[13px] tracking-[0.3em] text-ink/80 md:text-sm">
              조중규 — ㈜GL.COMM 대표이사
            </div>
            <div className="font-mono text-[10px] tracking-[0.2em] text-mute md:text-[11px]">
              이 강의는 포인터 클릭으로 진행됩니다. 한 번의 클릭이, 한 번의
              호흡입니다.
            </div>
          </div>
        </Step>
      </div>

      {/* AI의 시대 — 좌우 마진 세로 캡션 */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 2.2 }}
        className="absolute left-7 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] tracking-[0.5em] text-ink/30 md:block"
        style={{ writingMode: "vertical-rl" }}
      >
        AI의 시대, 대체 불가능한 전문가의 조건
      </motion.div>
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 2.2 }}
        className="absolute right-7 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] tracking-[0.5em] text-ink/30 md:block"
        style={{ writingMode: "vertical-rl" }}
      >
        THE LAST SIGNATURE — AN INTERACTIVE KEYNOTE
      </motion.div>

      <Grain opacity={0.045} />
    </section>
  );
}
