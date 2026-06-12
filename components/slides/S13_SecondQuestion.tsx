"use client";

import { motion } from "framer-motion";
import type { SlideProps } from "@/components/deck/types";
import Step from "@/components/ui/Step";
import TextSplit from "@/components/ui/TextSplit";
import Kicker from "@/components/ui/Kicker";
import Particles from "@/components/ui/Particles";
import Grain from "@/components/ui/Grain";

const EXPO = [0.16, 1, 0.3, 1] as const;

/**
 * S13 — ACT 3 다리. "남은 질문 하나" (노을 전환 씬)
 * STEP 0: 리드 — 한 가지 질문이, 남습니다. (마운트 자동)
 * STEP 1: 질문 (세리프, 거대) — 모두가 AI로 무장하게 되면 / 무엇으로 이깁니까
 * STEP 2: 서술 + 단 하나의 자산 — 사람. (노을 그라디언트 상승)
 * STEP 3: 1인칭 전환 — 제 30년이 그 증거입니다. (화면이 미세하게 따뜻해진다)
 */
export default function S13_SecondQuestion({ step }: SlideProps) {
  const dim = step >= 3; // 마지막 비트 — 앞 문장들이 한 걸음 물러난다

  return (
    <section
      data-scene="s13"
      className="relative h-full w-full overflow-hidden bg-paper"
    >
      {/* ===== 배경 레이어 ===== */}
      <Particles mode="dust" color="#d04a02" density={300} opacity={0.42} />

      {/* 종이 위 희미한 원장 괘선 */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0 47px, #1a1610 47px 48px)",
        }}
      />

      {/* 상단 크림빛 — 종이의 깊이 */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[30vh]"
        style={{
          background:
            "radial-gradient(ellipse 70% 90% at 50% 0%, rgba(255,253,246,0.85), transparent 70%)",
        }}
      />

      {/* 노을 그라디언트 — STEP 2 에서 차오르고, STEP 3 에서 한 뼘 더 */}
      <motion.div
        aria-hidden
        initial={false}
        animate={{
          opacity: step >= 2 ? 1 : 0.5,
          y: step >= 3 ? "-4%" : step >= 2 ? "0%" : "32%",
        }}
        transition={{ duration: 2, ease: EXPO }}
        className="absolute inset-x-0 bottom-0 h-[72vh]"
        style={{
          background:
            "linear-gradient(to top, rgba(208,74,2,0.30) 0%, rgba(254,80,0,0.13) 34%, rgba(254,80,0,0.05) 56%, transparent 80%)",
        }}
      />

      {/* 해 — 지평선 아래에서 떠오르는 빛 덩어리 */}
      <motion.div
        aria-hidden
        initial={false}
        animate={{
          x: "-50%",
          y: step >= 3 ? "-34%" : step >= 2 ? "-24%" : "8%",
          opacity: step >= 2 ? 0.9 : 0.3,
        }}
        transition={{ duration: 2.4, ease: EXPO }}
        className="absolute bottom-[-34vh] left-1/2 h-[60vh] w-[60vh]"
      >
        <div
          className="h-full w-full rounded-full animate-pulse-soft"
          style={{
            background:
              "radial-gradient(circle, rgba(254,80,0,0.42) 0%, rgba(208,74,2,0.18) 46%, transparent 70%)",
            filter: "blur(24px)",
          }}
        />
      </motion.div>

      {/* 워터마크 — 거대한 물음표. 질문과 함께 또렷해지고, 전환에서 물러난다 */}
      <motion.div
        aria-hidden
        initial={false}
        animate={{
          opacity: step >= 3 ? 0.045 : step >= 1 ? 0.09 : 0.035,
          rotate: 8,
          y: step >= 1 ? 0 : 36,
        }}
        transition={{ duration: 1.8, ease: EXPO }}
        className="absolute right-[1vw] top-[2vh] select-none font-display text-[58vh] font-black leading-none text-stroke-ink"
      >
        ?
      </motion.div>

      {/* ===== 콘텐츠 레이어 ===== */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1500px] flex-col items-center justify-center px-[5vw] pb-[9vh] text-center">
        {/* 킥커 — 마운트 인트로 */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: dim ? 0.4 : 1, y: 0 }}
          transition={{ duration: 1, delay: step === 0 ? 0.15 : 0, ease: EXPO }}
        >
          <Kicker tone="ink">ACT 3 — 남은 질문 하나</Kicker>
        </motion.div>

        {/* STEP 0 — 리드 (마운트 자동) */}
        <motion.p
          initial={{ opacity: 0, y: 22, filter: "blur(8px)" }}
          animate={{ opacity: dim ? 0.35 : 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.1, delay: step === 0 ? 0.5 : 0, ease: EXPO }}
          className="mt-[4.5vh] font-display text-[clamp(1.2rem,1.9vw,1.7rem)] font-bold text-ink-soft"
        >
          한 가지 질문이, 남습니다.
        </motion.p>

        {/* STEP 1 — 질문 (세리프, 거대) */}
        <motion.h1
          initial={false}
          animate={{ opacity: dim ? 0.4 : 1, scale: dim ? 0.985 : 1 }}
          transition={{ duration: 1.2, ease: EXPO }}
          className="mt-[5vh] text-balance-k font-display font-black leading-[1.16] tracking-[-0.02em] text-ink"
        >
          <span className="block text-[clamp(2.3rem,5.3vw,4.9rem)]">
            <TextSplit
              text="모두가 AI로 무장하게 되면 —"
              per="char"
              show={step >= 1}
              stagger={0.035}
            />
          </span>
          <span className="mt-[1.2vh] block text-[clamp(2.3rem,5.3vw,4.9rem)]">
            <TextSplit
              text="그때는, 무엇으로 이깁니까."
              per="char"
              show={step >= 1}
              delay={0.55}
              stagger={0.05}
            />
          </span>
        </motion.h1>

        {/* STEP 2 — 서술 (시차 등장) */}
        <motion.div
          initial={false}
          animate={{ opacity: dim ? 0.4 : 1 }}
          transition={{ duration: 1.2, ease: EXPO }}
          className="mt-[5vh]"
        >
          <Step at={2} step={step} effect="rise" duration={0.95}>
            <p className="text-balance-k font-body text-[clamp(1.05rem,1.7vw,1.5rem)] font-medium leading-relaxed text-ink-soft">
              지식이 평준화되는 시대.
            </p>
          </Step>
          <Step at={2} step={step} effect="rise" delay={0.18} duration={0.95}>
            <p className="text-balance-k font-body text-[clamp(1.05rem,1.7vw,1.5rem)] font-medium leading-relaxed text-ink-soft">
              보고서의 품질이 상향 평준화되는 시대.
            </p>
          </Step>
        </motion.div>

        {/* STEP 2 — 펀치: 단 하나의 자산, 사람 */}
        <motion.div
          initial={false}
          animate={{ opacity: dim ? 0.85 : 1 }}
          transition={{ duration: 1.2, ease: EXPO }}
          className="mt-[3vh] flex flex-wrap items-baseline justify-center gap-x-4 gap-y-2"
        >
          <span className="font-display text-[clamp(1.3rem,2.1vw,1.85rem)] font-bold text-ink">
            <TextSplit
              text="그때 가격이 오르는 단 하나의 자산 —"
              per="word"
              show={step >= 2}
              delay={0.6}
              stagger={0.08}
            />
          </span>
          <span className="font-display text-[clamp(2.5rem,4.6vw,4.2rem)] font-black tracking-[-0.02em] text-orange">
            <TextSplit
              text="사람."
              per="char"
              show={step >= 2}
              delay={1.15}
              stagger={0.12}
              duration={1}
            />
          </span>
        </motion.div>

        {/* STEP 3 — 1인칭 전환 (연사의 목소리) */}
        <div className="mt-[5.5vh] flex flex-col items-center">
          <Step at={3} step={step} effect="fade">
            <motion.div
              initial={false}
              animate={{ scaleY: step >= 3 ? 1 : 0 }}
              transition={{
                duration: 1,
                delay: step >= 3 ? 0.1 : 0,
                ease: EXPO,
              }}
              className="h-[4.5vh] w-px origin-top bg-orange/60"
            />
          </Step>
          <Step at={3} step={step} effect="blur" delay={0.45} duration={1.15} className="mt-[2vh]">
            <p className="text-balance-k font-display text-[clamp(1.15rem,1.85vw,1.6rem)] font-bold leading-relaxed text-ink">
              이론이 아닙니다. — 제 30년이 그 증거입니다.
              <br />
              제 이야기를 잠깐 하겠습니다.
            </p>
          </Step>
          <Step at={3} step={step} effect="rise" delay={0.95} className="mt-[2.2vh]">
            <div className="font-mono text-[10px] tracking-[0.42em] uppercase text-ink/55 md:text-[11px]">
              JOONGGYU CHO — FOUNDER, GL.COMM
            </div>
          </Step>
        </div>
      </div>

      {/* 좌측 마진 세로 캡션 */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 1.6 }}
        className="absolute left-7 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] tracking-[0.5em] text-ink/30 md:block"
        style={{ writingMode: "vertical-rl" }}
      >
        ACT 3 — THE SECOND QUESTION
      </motion.div>

      {/* STEP 3 — 화면이 미세하게 따뜻해지는 필터 */}
      <motion.div
        aria-hidden
        initial={false}
        animate={{ opacity: step >= 3 ? 1 : 0 }}
        transition={{ duration: 1.8, ease: EXPO }}
        className="pointer-events-none absolute inset-0 z-[15] mix-blend-multiply"
        style={{
          background:
            "linear-gradient(to top, rgba(254,80,0,0.12) 0%, rgba(254,80,0,0.05) 55%, rgba(208,74,2,0.02) 100%)",
        }}
      />

      <Grain opacity={0.045} />
    </section>
  );
}
