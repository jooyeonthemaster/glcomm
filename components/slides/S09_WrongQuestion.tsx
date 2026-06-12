"use client";

import { motion } from "framer-motion";
import type { SlideProps } from "@/components/deck/types";
import Step from "@/components/ui/Step";
import Stamp from "@/components/ui/Stamp";
import TextSplit from "@/components/ui/TextSplit";
import Kicker from "@/components/ui/Kicker";
import Particles from "@/components/ui/Particles";
import Grain from "@/components/ui/Grain";

const EXPO = [0.16, 1, 0.3, 1] as const;

/** 도장 주변 잉크 비산 — 결정적 의사난수 (렌더 중 Math.random 금지) */
const SPECKS = Array.from({ length: 14 }, (_, i) => {
  const a = ((i * 37) % 89) / 89;
  const b = ((i * 53) % 97) / 97;
  const c = ((i * 71) % 83) / 83;
  return {
    left: 4 + a * 92,
    top: 2 + b * 96,
    size: 2 + c * 6,
    delay: 0.28 + a * 0.2,
    opacity: 0.18 + b * 0.38,
  };
});

/**
 * S09 — 반전 선언. 이 덱에서 가장 단순하고 가장 강한 씬.
 * STEP 0: 거대 질문 — "회계사는, AI에게 대체되는가."
 * STEP 1: 메가 스탬프 "질문이 틀렸다." — 질문이 흔들리고 채도가 죽는다.
 * STEP 2: 캡션 — 진짜 질문은 다른 곳에서 자라고 있었다.
 */
export default function S09_WrongQuestion({ step }: SlideProps) {
  const stamped = step >= 1;

  return (
    <section
      data-scene="s09"
      className="relative h-full w-full overflow-hidden bg-paper"
    >
      {/* ---------- 배경 레이어 ---------- */}
      <Particles mode="dust" color="#d04a02" density={240} opacity={0.35} />

      {/* 원장 괘선 — 가로줄 */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0 51px, #1a1610 51px 52px)",
        }}
      />
      {/* 원장 마진 세로선 (이중) — 회계 장부의 질감 */}
      <div aria-hidden className="absolute inset-y-0 left-[8vw] w-px bg-orange/15" />
      <div
        aria-hidden
        className="absolute inset-y-0 left-[calc(8vw+7px)] w-px bg-orange/[0.07]"
      />

      {/* 상단 라디얼 빛 + 하단 미세한 웜 글로우 */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(255,253,246,0.85), transparent 62%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-[-30vh] h-[55vh]"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 100%, rgba(208,74,2,0.07), transparent 70%)",
        }}
      />

      {/* 워터마크 — 거대한 물음표. 도장이 찍히면 더 깊이 가라앉는다 */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[1vw] top-1/2 -translate-y-1/2 select-none"
      >
        <motion.div
          initial={false}
          animate={
            stamped
              ? { opacity: 0.028, rotate: 10, scale: 0.97 }
              : { opacity: 0.05, rotate: 6, scale: 1 }
          }
          transition={{ duration: 1.4, ease: EXPO }}
          className="font-display text-[64vh] font-black leading-none text-ink"
        >
          ?
        </motion.div>
      </div>

      {/* ---------- 콘텐츠 레이어 ---------- */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1500px] flex-col items-center justify-center px-[5vw] pb-[8vh] text-center">
        {/* 킥커 — 마운트 자동 */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: EXPO }}
        >
          <Kicker tone="mute">ACT 2 — CROSS-EXAMINATION</Kicker>
        </motion.div>

        {/* STEP 0 — 거대 질문 + STEP 1 스탬프 오버레이 */}
        <div className="relative mt-[6vh]">
          <motion.h1
            initial={false}
            animate={
              stamped
                ? {
                    y: [0, 3, -2, 0],
                    scale: 0.99,
                    opacity: 0.55,
                    color: "#8E8674",
                    filter: "grayscale(0.7)",
                  }
                : {
                    y: 0,
                    scale: 1,
                    opacity: 1,
                    color: "#1A1610",
                    filter: "grayscale(0)",
                  }
            }
            transition={{
              duration: 1.1,
              ease: EXPO,
              y: stamped
                ? {
                    duration: 0.5,
                    ease: "easeOut",
                    times: [0, 0.3, 0.62, 1],
                    delay: 0.16,
                  }
                : { duration: 0.45, ease: EXPO },
            }}
            className="text-balance-k font-display font-black leading-[1.14] tracking-[-0.02em]"
          >
            <div className="text-[clamp(2.6rem,6.8vw,6.8rem)]">
              <TextSplit text="회계사는," per="char" delay={0.45} stagger={0.07} />
            </div>
            <div className="text-[clamp(2.6rem,6.8vw,6.8rem)]">
              <TextSplit
                text="AI에게 대체되는가."
                per="char"
                delay={0.8}
                stagger={0.055}
              />
            </div>
          </motion.h1>

          {/* STEP 1 — 메가 스탬프: 질문 위에 비스듬히 쾅 */}
          <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
            {/* 충격파 링 — 종이가 눌리는 순간 */}
            <motion.div
              aria-hidden
              initial={false}
              animate={
                stamped
                  ? { scale: [0.6, 1.45], opacity: [0.45, 0] }
                  : { scale: 0.6, opacity: 0 }
              }
              transition={{ duration: 0.9, delay: 0.22, ease: "easeOut" }}
              className="absolute h-[52vmin] w-[52vmin] rounded-full border border-orange/70"
            />

            {/* 잉크 비산 — 도장의 물리적 흔적 */}
            <div aria-hidden className="absolute inset-[-6%]">
              {SPECKS.map((s, i) => (
                <motion.span
                  key={i}
                  initial={false}
                  animate={
                    stamped
                      ? { scale: 1, opacity: s.opacity }
                      : { scale: 0, opacity: 0 }
                  }
                  transition={{
                    duration: 0.45,
                    delay: stamped ? s.delay : 0,
                    ease: EXPO,
                  }}
                  className="absolute rounded-full bg-orange"
                  style={{
                    left: `${s.left}%`,
                    top: `${s.top}%`,
                    width: s.size,
                    height: s.size,
                  }}
                />
              ))}
            </div>

            <div className="-translate-y-[4%] -rotate-2 drop-shadow-[0_6px_28px_rgba(208,74,2,0.22)]">
              <Stamp
                at={1}
                step={step}
                tone="orange"
                sub="WRONG QUESTION"
                className="mix-blend-multiply text-[clamp(3rem,8.2vw,8.2rem)]"
              >
                질문이 틀렸다.
              </Stamp>
            </div>
          </div>
        </div>

        {/* STEP 2 — 캡션 */}
        <Step at={2} step={step} effect="rise" delay={0.1} className="mt-[8vh] max-w-[860px]">
          <p className="text-balance-k text-[clamp(1.05rem,1.7vw,1.5rem)] leading-relaxed">
            <span className="text-mute">이 질문에 시간을 쓰는 동안 — </span>
            <span className="font-medium text-ink">
              진짜 질문은 다른 곳에서 자라고 있었다.
            </span>
          </p>
        </Step>
      </div>

      {/* 스탬프 임팩트 플래시 — 화면 전체가 한 번 눌린다 */}
      <motion.div
        aria-hidden
        initial={false}
        animate={stamped ? { opacity: [0, 0.07, 0] } : { opacity: 0 }}
        transition={{ duration: 0.55, delay: 0.2, ease: "easeOut" }}
        className="pointer-events-none absolute inset-0 z-20 bg-orange"
      />

      {/* ---------- 마진 모노 캡션 ---------- */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 1.8 }}
        className="absolute left-7 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] tracking-[0.5em] text-ink/30 md:block"
        style={{ writingMode: "vertical-rl" }}
      >
        Q.09 — THE QUESTION EVERYONE ASKS
      </motion.div>
      <motion.div
        aria-hidden
        initial={false}
        animate={{ opacity: stamped ? 1 : 0 }}
        transition={{ duration: 1.2, delay: stamped ? 0.5 : 0, ease: EXPO }}
        className="absolute right-7 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] tracking-[0.5em] text-orange/45 md:block"
        style={{ writingMode: "vertical-rl" }}
      >
        WRONG QUESTION — STAMPED &amp; FILED
      </motion.div>
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute right-[5vw] top-[6vh] font-mono text-[10px] tracking-[0.3em] text-ink/35"
      >
        EXHIBIT 09 / 23
      </motion.div>

      {/* ---------- HUD 스포일러 가드 ---------- */}
      {/* 덱 HUD 의 액트 라벨("ACT 2 — 질문이 틀렸다")은 STEP 1 스탬프의
          펀치라인을 진입 직후부터 노출한다. 이 씬 파일에서만 처리해야 하므로:
          스탬프 전에는 HUD 라벨을 즉시 가리고(transition: none — 마운트 순간
          페이드아웃으로 새어 보이는 것 방지) 같은 자리에 중립 라벨을 댄다.
          도장이 찍히면(step >= 1) 중립 라벨이 빠지고 실제 라벨이
          임팩트(0.22s) 직후 페이드인으로 리빌된다. 양방향(뒤로가기) 안전. */}
      <style>{`
        div:has(> section[data-scene="s09"]) ~ div.z-40 > div:first-child > div:first-child {
          transition: opacity 0.6s ease 0.25s;
        }
      `}</style>
      {!stamped && (
        <style>{`
          div:has(> section[data-scene="s09"]) ~ div.z-40 > div:first-child > div:first-child {
            opacity: 0;
            transition: none;
          }
        `}</style>
      )}
      <motion.div
        aria-hidden
        initial={false}
        animate={{ opacity: stamped ? 0 : 1 }}
        transition={{ duration: 0.35, ease: EXPO }}
        className="pointer-events-none absolute bottom-[calc(1rem+2px)] left-7 z-30 font-mono text-[10px] uppercase tracking-[0.3em] text-ink/35"
      >
        ACT 2 — CROSS-EXAMINATION
      </motion.div>

      <Grain opacity={0.045} />
    </section>
  );
}
