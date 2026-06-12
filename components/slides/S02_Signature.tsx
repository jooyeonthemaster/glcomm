"use client";

import { motion } from "framer-motion";
import type { SlideProps } from "@/components/deck/types";
import Step from "@/components/ui/Step";
import TextSplit from "@/components/ui/TextSplit";
import Particles from "@/components/ui/Particles";
import Grain from "@/components/ui/Grain";

const EXPO = [0.16, 1, 0.3, 1] as const;

/**
 * S02 — 서명의 가격
 * STEP 0: 리드 + 감사보고서 문서 카드 드롭 (마운트 자동)
 * STEP 1: 서명란에 펜 스트로크 (잉크) — 문서가 살짝 확대되며 서명란 포커스
 * STEP 2: 문서가 좌측으로 물러나며 어두워지고 — 질문에 스포트라이트
 * STEP 3: 서브 — 한 줄 위에 얹힌 것들
 * STEP 4: 전환 라인 (오렌지) — 서명의 '미래'
 */
export default function S02_Signature({ step }: SlideProps) {
  const focused = step >= 1; // 서명 포커스
  const aside = step >= 2; // 문서 양보 + 질문 스포트라이트

  return (
    <section
      data-scene="s02"
      className="relative h-full w-full overflow-hidden bg-paper"
    >
      {/* ── 배경 레이어 ─────────────────────────────────────── */}
      <Particles mode="dust" color="#d04a02" density={240} opacity={0.35} />

      {/* 원장 괘선 — 회계 종이의 질감 */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0 47px, #1a1610 47px 48px)",
        }}
      />
      {/* 원장 좌측 이중 마진 룰 */}
      <div aria-hidden className="absolute inset-y-0 left-[8.4vw] w-px bg-orange/20" />
      <div aria-hidden className="absolute inset-y-0 left-[8.9vw] w-px bg-orange/10" />

      {/* 중앙 라디얼 — 종이 위 잉크가 번진 듯한 온기 */}
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[85vh] w-[64vw] -translate-x-1/2 -translate-y-1/2"
        style={{
          background:
            "radial-gradient(ellipse 50% 45% at 50% 50%, rgba(208,74,2,0.07), transparent 70%)",
        }}
      />

      {/* 거대 ₩ 워터마크 — '가격'의 질문과 함께 떠오른다 (STEP 2) */}
      <motion.div
        aria-hidden
        initial={false}
        animate={{ opacity: aside ? 0.045 : 0, scale: aside ? 1 : 1.07 }}
        transition={{ duration: 1.8, ease: EXPO }}
        className="pointer-events-none absolute right-[1vw] top-[7vh] z-0 select-none font-display text-[54vh] font-black leading-none text-ink"
      >
        ₩
      </motion.div>

      {/* ── 콘텐츠 레이어 ───────────────────────────────────── */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1500px] flex-col px-[5vw] pb-[8vh] pt-[8vh]">
        {/* 킥커 + 리드 (STEP 0 — 마운트 인트로, STEP 2부터 음소거) */}
        <motion.div
          initial={false}
          animate={{ opacity: aside ? 0.4 : 1 }}
          transition={{ duration: 0.9, ease: EXPO }}
          className="flex flex-col items-center gap-[2.4vh] text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease: EXPO }}
            className="font-mono text-[11px] uppercase tracking-[0.45em] text-ink/50 md:text-xs"
          >
            PROLOGUE — THE PRICE OF A SIGNATURE
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 26, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.15, delay: 0.35, ease: EXPO }}
            className="text-balance-k font-display text-[clamp(1.5rem,2.7vw,2.4rem)] font-bold leading-snug text-ink"
          >
            감사보고서의, 마지막 페이지를 떠올려 보십시오.
          </motion.p>
        </motion.div>

        {/* 무대 — 문서 카드 + 질문 칼럼 */}
        <div className="relative flex-1">
          {/* 문서 카드 (STEP 0 드롭 → STEP 1 포커스 → STEP 2 좌측 양보) */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: -72, scale: 1.05, filter: "blur(9px)" }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.2, delay: 0.6, ease: EXPO }}
            >
              <motion.div
                initial={false}
                animate={{
                  x: aside ? "-19vw" : "0vw",
                  rotate: aside ? -2 : -1,
                  scale: aside ? 0.94 : focused ? 1.045 : 1,
                  opacity: aside ? 0.55 : 1,
                  filter: aside
                    ? "saturate(0.72) brightness(0.97)"
                    : "saturate(1) brightness(1)",
                }}
                transition={{ duration: 1.15, ease: EXPO }}
                style={{ transformOrigin: "50% 76%" }}
                className="w-[clamp(320px,26vw,430px)] max-w-[44vh]"
              >
                <div className="relative flex aspect-[210/285] w-full flex-col overflow-hidden rounded-[3px] border border-ink/10 bg-cream p-7 shadow-[0_38px_90px_-24px_rgba(26,22,16,0.35),0_10px_26px_-14px_rgba(26,22,16,0.2)] md:p-8">
                  {/* 접힌 모서리 */}
                  <div
                    aria-hidden
                    className="absolute right-0 top-0 border-l-[22px] border-t-[22px] border-l-transparent border-t-sand"
                  />

                  {/* 문서 헤더 */}
                  <div className="flex items-baseline justify-between font-mono text-[9px] tracking-[0.26em] text-ink/45">
                    <span>독립된 감사인의 감사보고서</span>
                    <span>04 / 04</span>
                  </div>
                  <div className="mt-2 h-px w-full bg-ink/15" />

                  {/* 의견 문단 — 흐릿한 모노 텍스처 */}
                  <div className="mt-5 blur-[0.6px]">
                    <p className="font-mono text-[8px] tracking-[0.3em] text-ink/40">
                      OPINION — 감사의견
                    </p>
                    <p className="mt-2 font-mono text-[10px] leading-[1.95] text-ink/55">
                      우리의 의견으로는, 회사의 재무제표는 회사의 재무상태와
                      재무성과 및 현금흐름을 한국채택국제회계기준에 따라,
                      중요성의 관점에서 공정하게 표시하고 있습니다.
                    </p>
                    <div className="mt-4 space-y-[7px]">
                      {Array.from({ length: 7 }, (_, i: number) => {
                        const w =
                          i === 6 ? 34 : 62 + (((i * 37) % 89) / 89) * 34;
                        return (
                          <div
                            key={i}
                            className="h-[3px] rounded-full bg-ink/10"
                            style={{ width: `${w}%` }}
                          />
                        );
                      })}
                    </div>
                  </div>

                  {/* 서명란 */}
                  <div className="relative mt-auto">
                    {/* 서명 글로우 (STEP 1) */}
                    <motion.div
                      aria-hidden
                      initial={false}
                      animate={{ opacity: focused ? 1 : 0 }}
                      transition={{ duration: 1, ease: EXPO }}
                      className="absolute -inset-x-6 -top-20 bottom-[-14px] rounded-full bg-orange/15 blur-2xl"
                    />
                    {/* 펜 스트로크 — 이 발표의 시그니처 모션 (잉크. S22에서 오렌지로 회수) */}
                    <svg
                      viewBox="0 0 340 110"
                      className="pointer-events-none absolute -top-[4.6rem] left-[4%] w-[78%]"
                      fill="none"
                      aria-hidden
                    >
                      <motion.path
                        d="M14 80 C 30 34, 52 22, 62 42 C 72 62, 46 82, 72 80 C 102 78, 104 36, 130 34 C 158 32, 146 76, 178 70 C 208 64, 210 38, 238 40 C 264 42, 270 58, 296 50 C 312 45, 320 40, 330 36"
                        stroke="#1A1610"
                        strokeWidth="3"
                        strokeLinecap="round"
                        initial={false}
                        animate={{
                          pathLength: focused ? 1 : 0,
                          opacity: focused ? 0.92 : 0,
                        }}
                        transition={{
                          duration: focused ? 1.4 : 0.35,
                          ease: EXPO,
                        }}
                      />
                      <motion.path
                        d="M92 94 C 150 102, 224 96, 296 84"
                        stroke="#1A1610"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        initial={false}
                        animate={{
                          pathLength: focused ? 1 : 0,
                          opacity: focused ? 0.7 : 0,
                        }}
                        transition={{
                          duration: focused ? 0.55 : 0.3,
                          delay: focused ? 1.15 : 0,
                          ease: EXPO,
                        }}
                      />
                      <motion.circle
                        cx="330"
                        cy="36"
                        r="4"
                        fill="#1A1610"
                        initial={false}
                        animate={{
                          scale: focused ? 1 : 0,
                          opacity: focused ? 0.9 : 0,
                        }}
                        transition={{
                          duration: 0.35,
                          delay: focused ? 1.35 : 0,
                          ease: EXPO,
                        }}
                      />
                    </svg>
                    <div className="relative h-px w-full bg-ink/30" />
                    <div className="relative mt-2 flex items-baseline justify-between font-mono text-[9px] tracking-[0.3em]">
                      <motion.span
                        initial={false}
                        animate={{
                          color: focused
                            ? "rgba(208,74,2,0.9)"
                            : "rgba(26,22,16,0.5)",
                        }}
                        transition={{ duration: 0.8, ease: EXPO }}
                      >
                        서명
                      </motion.span>
                      <span className="text-ink/40">2026. 06.</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* 질문 칼럼 (STEP 2~4) */}
          <div className="absolute right-0 top-1/2 w-[48%] max-w-[660px] -translate-y-1/2">
            {/* 스포트라이트 — 질문만 밝아진다 */}
            <motion.div
              aria-hidden
              initial={false}
              animate={{ opacity: aside ? 1 : 0 }}
              transition={{ duration: 1.3, ease: EXPO }}
              className="pointer-events-none absolute -inset-x-[9vw] -inset-y-[12vh] -z-10"
              style={{
                background:
                  "radial-gradient(ellipse 62% 56% at 50% 42%, rgba(255,253,246,0.95), rgba(255,253,246,0.4) 52%, transparent 76%)",
              }}
            />

            {/* STEP 2 — 질문 */}
            <h2 className="font-display text-[clamp(2rem,3.7vw,3.7rem)] font-bold leading-[1.18] tracking-[-0.015em] text-ink">
              <span className="block">
                <TextSplit
                  text="이 서명 한 줄의"
                  per="char"
                  show={step >= 2}
                  stagger={0.05}
                />
              </span>
              <span className="mt-[0.5vh] block">
                <TextSplit
                  text="가격은, 얼마입니까?"
                  per="char"
                  show={step >= 2}
                  delay={0.5}
                  stagger={0.055}
                />
              </span>
            </h2>

            {/* STEP 3 — 서브 (한 줄씩 시차) */}
            <div className="mt-[4vh] text-[clamp(1.05rem,1.7vw,1.5rem)] leading-relaxed text-ink-soft">
              <Step at={3} step={step}>
                <p>기업의 운명이, 투자자의 돈이, 시장의 신뢰가 —</p>
              </Step>
              <Step at={3} step={step} delay={0.18}>
                <p>
                  <span className="font-semibold text-ink">이 한 줄</span> 위에
                  얹혀 있습니다.
                </p>
              </Step>
            </div>

            {/* STEP 4 — 전환 라인 (오렌지) */}
            <Step at={4} step={step} effect="rise" className="mt-[5.5vh]">
              <div className="flex items-center gap-5">
                <svg
                  viewBox="0 0 64 14"
                  className="w-12 shrink-0"
                  fill="none"
                  aria-hidden
                >
                  <motion.path
                    d="M2 9 C 14 3, 26 13, 38 7 C 48 2, 56 8, 62 5"
                    stroke="#D04A02"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    initial={false}
                    animate={{ pathLength: step >= 4 ? 1 : 0 }}
                    transition={{
                      duration: 0.9,
                      delay: step >= 4 ? 0.3 : 0,
                      ease: EXPO,
                    }}
                  />
                </svg>
                <p className="text-balance-k font-display text-[clamp(1.25rem,2.1vw,1.9rem)] font-bold leading-snug text-orange">
                  {`오늘 이야기는 — 이 서명의 '미래'에 관한 것입니다.`}
                </p>
              </div>
            </Step>
          </div>
        </div>
      </div>

      {/* 좌측 마진 세로 캡션 */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 2 }}
        className="absolute left-7 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] tracking-[0.5em] text-ink/30 md:block"
        style={{ writingMode: "vertical-rl" }}
      >
        EVERY AUDIT ENDS WITH ONE LINE
      </motion.div>

      <Grain opacity={0.045} />
    </section>
  );
}
