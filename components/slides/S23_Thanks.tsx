"use client";

import { motion } from "framer-motion";
import type { SlideProps } from "@/components/deck/types";
import Particles from "@/components/ui/Particles";
import TextSplit from "@/components/ui/TextSplit";
import Step from "@/components/ui/Step";
import Grain from "@/components/ui/Grain";

const EXPO = [0.16, 1, 0.3, 1] as const;

/**
 * S23 — 에코 & 크레딧. "감사합니다."
 * STEP 0: 감사합니다 + 연락처 블록 (자동)
 * STEP 1: S03 두 질문의 에코 + 행동 제안 (오렌지)
 * STEP 2: 끝 마크 — 오렌지 수평선 + FIN. + 마이크로 크레딧
 * 무드: 모든 것이 느리고 고요하게. 라이트 덱의 마지막 호흡.
 */
export default function S23_Thanks({ step }: SlideProps) {
  return (
    <section
      data-scene="s23"
      className="relative h-full w-full overflow-hidden bg-paper"
    >
      {/* ── 배경 레이어 ─────────────────────────────── */}
      {/* 아주 옅은 부유 먼지 — S01 보다 한 옥타브 낮게 */}
      <Particles mode="dust" color="#d04a02" density={240} opacity={0.3} />

      {/* 하단 오렌지 새벽빛 — S22 의 잔광이 가라앉은 상태 */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-[-46vh] h-[78vh] animate-pulse-soft"
        style={{
          background:
            "radial-gradient(ellipse 72% 52% at 50% 100%, rgba(208,74,2,0.10), rgba(208,74,2,0.03) 45%, transparent 70%)",
        }}
      />

      {/* 센터 크림 라디얼 — 종이가 빛을 머금은 듯한 깊이 */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 62% 48% at 50% 42%, rgba(255,253,246,0.85), transparent 72%)",
        }}
      />

      {/* 원장(ledger) 괘선 — 회계의 질감, 거의 숨결 수준 */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0 47px, #1a1610 47px 48px)",
        }}
      />

      {/* 거대 서명 스트로크 워터마크 — S01 펜 스트로크의 마지막 에코 */}
      <svg
        viewBox="0 0 900 260"
        className="pointer-events-none absolute left-1/2 top-[38%] w-[72vw] -translate-x-1/2 -translate-y-1/2"
        fill="none"
        aria-hidden
      >
        <motion.path
          d="M30 178 C 160 210, 270 92, 410 128 C 520 156, 528 208, 636 172 C 722 144, 798 158, 868 122"
          stroke="#d04a02"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.08 }}
          transition={{ duration: 2.6, delay: 0.9, ease: EXPO }}
        />
      </svg>

      {/* ── 콘텐츠 레이어 ───────────────────────────── */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1500px] flex-col items-center justify-center px-[5vw] pb-[8vh] text-center">
        {/* STEP 0 — 감사합니다. */}
        <h1 className="font-display font-black leading-[1.06] tracking-[-0.02em] text-ink">
          <TextSplit
            text="감사합니다."
            per="char"
            delay={0.35}
            stagger={0.085}
            className="text-[clamp(3.2rem,8.5vw,7.5rem)]"
          />
        </h1>

        {/* STEP 0 — 연락처 블록 (마운트 인트로) */}
        <motion.div
          initial={{ opacity: 0, y: 22, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.1, delay: 1.25, ease: EXPO }}
          className="mt-[5vh] flex flex-col items-center gap-3"
        >
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.9, delay: 1.35, ease: EXPO }}
            className="h-9 w-px origin-top bg-ink/25"
          />
          <div className="font-mono text-[16px] font-medium tracking-[0.26em] text-ink md:text-[18px]">
            조중규 — ㈜GL.COMM 대표이사
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 font-mono text-[14px] tracking-[0.12em] text-ink-soft md:text-[15px]">
            <span>서울시 마포구 성지길 45</span>
            <span aria-hidden className="h-3.5 w-px bg-ink/30" />
            <span className="font-medium text-ink/85">ceo@glcom.kr</span>
            <span aria-hidden className="h-3.5 w-px bg-ink/30" />
            <span className="font-medium text-ink/85">010-5956-7777</span>
          </div>
        </motion.div>

        {/* STEP 1 — 에코: S03 의 두 질문, 작고 단정하게 */}
        <Step at={1} step={step} effect="blur" duration={1.3} className="mt-[7.5vh]">
          <div
            aria-hidden
            className="mx-auto mb-4 font-mono text-[10px] tracking-[0.45em] uppercase text-mute"
          >
            ECHO — TWO QUESTIONS
          </div>
          <div className="flex flex-col items-center gap-2.5">
            <p className="text-balance-k font-display text-[clamp(1.02rem,1.6vw,1.35rem)] font-medium leading-relaxed text-ink-soft">
              당신의 업무 중, AI가 대신할 수 있는 일은 몇 퍼센트입니까.
            </p>
            <Step at={1} step={step} effect="blur" delay={0.45} duration={1.3}>
              <p className="text-balance-k font-display text-[clamp(1.02rem,1.6vw,1.35rem)] font-medium leading-relaxed text-ink-soft">
                그리고 — <span className="font-bold text-ink">{"'당신이라서'"}</span>{" "}
                가능한 일은, 몇 퍼센트입니까.
              </p>
            </Step>
          </div>
        </Step>

        {/* STEP 1 — 행동 제안 (오렌지) */}
        <Step at={1} step={step} effect="rise" delay={1.0} className="mt-[4.5vh]">
          <p className="text-balance-k font-display text-[clamp(1.1rem,1.9vw,1.6rem)] font-bold leading-relaxed text-orange">
            이번 주 — 클라이언트 한 분의 {"'엔진'"}을 읽어 보십시오.
            <br />
            그리고 AI에게, 질문 하나를 던져 보십시오.
          </p>
        </Step>

        {/* STEP 2 — 끝 마크: 수평선 + FIN. + 마이크로 크레딧 */}
        <div className="mt-[7vh] flex flex-col items-center gap-4">
          <motion.div
            aria-hidden
            initial={false}
            animate={{
              scaleX: step >= 2 ? 1 : 0,
              opacity: step >= 2 ? 0.85 : 0,
            }}
            transition={{ duration: 1.4, ease: EXPO }}
            className="h-px w-[min(56vw,540px)] origin-center bg-orange"
          />
          <Step at={2} step={step} effect="fade" delay={0.7} duration={1.2}>
            <div className="flex items-center justify-center font-mono text-[clamp(0.9rem,1.3vw,1.15rem)] tracking-[0.55em] text-ink">
              <span className="translate-x-[0.275em]">FIN.</span>
              <span
                aria-hidden
                className="ml-3 inline-block h-[1.05em] w-[0.5em] bg-orange/90 animate-blink-caret"
              />
            </div>
          </Step>
          <Step at={2} step={step} effect="fade" delay={1.25} duration={1.4}>
            <div className="font-mono text-[10px] tracking-[0.28em] text-mute md:text-[11px]">
              마지막 서명 — 2026. 06 ·{" "}
              <span className="text-ink/65">MADE WITH AI, SIGNED BY HUMAN.</span>
            </div>
          </Step>
        </div>
      </div>

      {/* ── 좌우 마진 세로 캡션 — S01 과의 수미상관 ── */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, delay: 2.0 }}
        className="absolute left-7 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] tracking-[0.5em] text-ink/25 md:block"
        style={{ writingMode: "vertical-rl" }}
      >
        AI의 시대, 대체 불가능한 전문가의 조건
      </motion.div>
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, delay: 2.0 }}
        className="absolute right-7 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] tracking-[0.5em] text-ink/25 md:block"
        style={{ writingMode: "vertical-rl" }}
      >
        THE LAST SIGNATURE — AN INTERACTIVE KEYNOTE
      </motion.div>

      <Grain opacity={0.045} />
    </section>
  );
}
