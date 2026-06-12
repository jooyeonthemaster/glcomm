"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { SlideProps } from "@/components/deck/types";
import Step from "@/components/ui/Step";
import TextSplit from "@/components/ui/TextSplit";
import CountUp from "@/components/ui/CountUp";
import Kicker from "@/components/ui/Kicker";
import Grain from "@/components/ui/Grain";

const EXPO = [0.16, 1, 0.3, 1] as const;

/** AI 막대 단계 성장 키프레임 — 모듈 상수로 참조 고정 (스텝 3·4 진입 시 재생 방지) */
const AI_GROWTH = ["67.1%", "72.4%", "72.4%", "81.6%"];
const AI_TIMES = [0, 0.42, 0.58, 1];

const DOCTORS = [
  { name: "전문의 A", value: 55.3, delay: 0.55 },
  { name: "전문의 B", value: 50.0, delay: 0.72 },
];

/** 80회 시험 도트 그리드 — 만점 횟수만큼 채워진다 (20 × 4) */
function DotGrid({
  total,
  filled,
  on,
  base,
  tone,
}: {
  total: number;
  filled: number;
  on: boolean;
  base: number;
  tone: "orange" | "ink";
}) {
  return (
    <div className="grid grid-cols-[repeat(20,7px)] gap-[5px]">
      {Array.from({ length: total }, (_, i) => {
        const isFilled = i < filled;
        const cls = isFilled
          ? tone === "orange"
            ? "bg-orange"
            : "bg-ink/45"
          : "border border-ink/20 bg-transparent";
        return (
          <motion.span
            key={i}
            initial={false}
            animate={on ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.3 }}
            transition={{
              duration: 0.3,
              delay: on ? base + i * 0.007 : 0,
              ease: EXPO,
            }}
            className={`block h-[7px] w-[7px] rounded-full ${cls}`}
          />
        );
      })}
    </div>
  );
}

/**
 * S07 — 응급실의 기록. 데이터 비주얼 씬: AI vs 전문의 막대 대결.
 * STEP 0: 킥커 + 타이틀 + 서브 (마운트 인트로)
 * STEP 1: 차트 1 — 막대 3개 + CountUp (AI 오렌지, 전문의 mute)
 * STEP 2: 차트 2 — AI 막대 단계 성장 67.1 → 72.4 → 81.6
 * STEP 3: 모노 카드 — 임상 추론 시험 만점 횟수 (도트 그리드)
 * STEP 4: 정리 펀치 — 전체 디밍 후 단독 선언
 */
export default function S07_ER({ step }: SlideProps) {
  const [intro, setIntro] = useState(false);
  useEffect(() => {
    setIntro(true);
  }, []);

  return (
    <section
      data-scene="s07"
      className="relative h-full w-full overflow-hidden bg-paper"
    >
      {/* ── 배경 레이어 ───────────────────────────────── */}
      {/* 차트 뒤 우상단 웜 라디얼 */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 72% 32%, rgba(208,74,2,0.07), transparent 65%)",
        }}
      />
      {/* 원장(ledger) 괘선 — 기록의 질감 */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0 47px, #1a1610 47px 48px)",
        }}
      />
      {/* 심전도 라인 — 클릭(비트)마다 조금씩 더 그려진다 */}
      <svg
        viewBox="0 0 1600 180"
        preserveAspectRatio="none"
        className="absolute left-0 top-[6vh] h-[13vh] w-full"
        fill="none"
        aria-hidden
      >
        <motion.path
          d="M0 100 H230 L252 100 L262 42 L274 146 L286 100 H520 L542 100 L552 34 L566 152 L578 100 H880 L900 100 L910 48 L922 140 L934 100 H1230 L1252 100 L1262 40 L1274 144 L1286 100 H1600"
          stroke="#1A1610"
          strokeWidth={1.5}
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          initial={false}
          animate={{
            pathLength: 0.3 + (Math.min(step, 4) / 4) * 0.7,
            opacity: 0.12,
          }}
          transition={{ duration: 1.6, ease: EXPO }}
        />
      </svg>
      {/* 워터마크 — 환자 76명 */}
      <div
        aria-hidden
        className="absolute bottom-[9vh] left-[1vw] select-none font-display text-[30vh] font-black leading-none text-ink/[0.04]"
      >
        76
      </div>

      {/* ── 메인 콘텐츠 (STEP 4 에서 디밍) ─────────────── */}
      <motion.div
        initial={false}
        animate={{
          opacity: step >= 4 ? 0.12 : 1,
          filter: step >= 4 ? "blur(7px)" : "blur(0px)",
        }}
        transition={{ duration: 0.9, ease: EXPO }}
        className="absolute inset-0 z-10"
      >
        <div className="mx-auto grid h-full max-w-[1500px] grid-cols-[0.92fr_1.08fr] items-center gap-[4.5vw] px-[5vw] pb-[8vh]">
          {/* ░ 좌측 — 킥커 / 타이틀 / 서브 / STEP 3 카드 */}
          <div className="relative">
            <motion.div
              initial={false}
              animate={intro ? { opacity: 1, y: 0 } : { opacity: 0, y: -14 }}
              transition={{ duration: 0.9, delay: 0.15, ease: EXPO }}
            >
              <Kicker>ACT 1 — 응급실의 기록 · SCIENCE 게재</Kicker>
            </motion.div>

            <h1 className="text-balance-k mt-[3.5vh] font-display text-[clamp(2.4rem,4.4vw,4.2rem)] font-black leading-[1.14] tracking-[-0.02em] text-ink">
              <span className="block">
                <TextSplit text="가장 비싼" show={intro} delay={0.35} stagger={0.06} />
              </span>
              <span className="block">
                <TextSplit text="판단의 현장에서." show={intro} delay={0.62} stagger={0.06} />
              </span>
            </h1>

            <motion.p
              initial={false}
              animate={intro ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 20, filter: "blur(6px)" }}
              transition={{ duration: 1, delay: 1.05, ease: EXPO }}
              className="text-balance-k mt-[3.5vh] max-w-[34rem] text-[clamp(1rem,1.45vw,1.3rem)] leading-relaxed text-ink-soft"
            >
              하버드 의대 — 실제 응급실 <span className="font-semibold text-ink">환자 76명의 기록</span>으로, AI와 전문의가 같은 문제를 풀었다.
            </motion.p>

            {/* STEP 3 — 임상 추론 시험 모노 카드 */}
            <Step at={3} step={step} effect="rise" delay={0.05} className="mt-[5vh] max-w-[560px]">
              <div className="border border-ink/12 bg-cream/90 px-7 py-6 shadow-[0_24px_60px_-36px_rgba(26,22,16,0.4)]">
                <div className="flex items-baseline justify-between">
                  <div className="font-mono text-[11px] tracking-[0.28em] text-ink/60">
                    임상 추론 시험 — 만점 횟수
                  </div>
                  <div className="font-mono text-[10px] tracking-[0.18em] text-mute">
                    N = 80
                  </div>
                </div>

                <div className="mt-5">
                  <div className="font-body text-[15px] text-ink">
                    AI: 80회 중 <CountUp to={78} show={step >= 3} duration={1.3} className="font-mono text-lg font-bold text-orange" />회
                  </div>
                  <div className="mt-2.5">
                    <DotGrid total={80} filled={78} on={step >= 3} base={0.45} tone="orange" />
                  </div>
                </div>

                <div className="my-5 h-px w-full bg-ink/10" />

                <div>
                  <div className="font-body text-[15px] text-ink-soft">
                    전문의: 80회 중 <CountUp to={28} show={step >= 3} duration={1.3} className="font-mono text-lg font-bold text-ink-soft" />회
                  </div>
                  <div className="mt-2.5">
                    <DotGrid total={80} filled={28} on={step >= 3} base={0.9} tone="ink" />
                  </div>
                </div>
              </div>
            </Step>
          </div>

          {/* ░ 우측 — 바 차트 (STEP 1 등장, STEP 2 성장) */}
          <Step at={1} step={step} effect="rise" duration={1.15} className="relative pb-12">
            <div className="flex items-baseline justify-between border-b border-ink/15 pb-3">
              <div className="font-mono text-[clamp(0.9rem,1.1vw,1.05rem)] font-semibold tracking-[0.24em] text-ink">
                첫 문진 진단 정확도
              </div>
              <div className="font-mono text-[12px] tracking-[0.2em] text-ink-soft">
                UNIT — %
              </div>
            </div>

            {/* STEP 2 캡션 — 정보 누적에 따른 성장 */}
            <Step at={2} step={step} effect="left" delay={0.1} className="mt-4">
              <p className="font-display text-[clamp(1.25rem,1.9vw,1.7rem)] font-bold text-ink">
                정보가 쌓일수록 — <span className="font-mono tabular-nums text-ink-soft">72.4%</span> <span className="text-orange">→</span> <span className="font-mono tabular-nums text-orange">81.6%</span>.
              </p>
            </Step>

            {/* 플롯 영역 */}
            <div className="relative mt-[2.5vh] h-[42vh]">
              {/* 그리드라인 + 축 라벨 */}
              {[25, 50, 75, 100].map((v) => (
                <div
                  key={v}
                  className="absolute inset-x-0 flex items-center"
                  style={{ bottom: `${v}%` }}
                >
                  <span className="w-12 pr-3 text-right font-mono text-[10px] tabular-nums text-mute">
                    {v}
                  </span>
                  <div className="h-px flex-1 bg-ink/[0.07]" />
                </div>
              ))}
              {/* 베이스라인 */}
              <div className="absolute bottom-0 left-12 right-0 h-px bg-ink/30" />

              {/* 막대들 */}
              <div className="absolute bottom-0 left-12 right-0 top-0 flex items-end justify-evenly">
                {/* AI — 오렌지, 유일한 주인공 */}
                <div className="relative flex h-full w-[120px] flex-col items-center justify-end xl:w-[140px]">
                  <div className="relative mb-3 font-mono text-[clamp(1.05rem,1.6vw,1.4rem)] font-bold text-orange">
                    <motion.div
                      initial={false}
                      animate={{ opacity: step >= 2 ? 0 : 1, y: step >= 2 ? -10 : 0 }}
                      transition={{ duration: 0.5, ease: EXPO }}
                    >
                      <CountUp to={67.1} decimals={1} suffix="%" show={step >= 1} duration={1.7} />
                    </motion.div>
                    <motion.div
                      initial={false}
                      animate={{ opacity: step >= 2 ? 1 : 0, y: step >= 2 ? 0 : 10 }}
                      transition={{ duration: 0.5, delay: step >= 2 ? 0.25 : 0, ease: EXPO }}
                      className="absolute inset-0"
                    >
                      <CountUp from={67.1} to={81.6} decimals={1} suffix="%" show={step >= 2} duration={2} />
                    </motion.div>
                  </div>
                  <motion.div
                    initial={false}
                    animate={{ height: step >= 2 ? AI_GROWTH : step >= 1 ? "67.1%" : "0%" }}
                    transition={
                      step >= 2
                        ? { duration: 2.1, ease: EXPO, times: AI_TIMES }
                        : { duration: 1.5, delay: step === 1 ? 0.35 : 0, ease: EXPO }
                    }
                    className="w-full rounded-t-[3px] shadow-[0_0_44px_rgba(208,74,2,0.3)]"
                    style={{
                      background:
                        "linear-gradient(to top, #b94202, #d04a02 60%, #e3570c)",
                    }}
                  />
                  {/* 67.1 잔상 마커 — 성장 전 수위 */}
                  <motion.div
                    aria-hidden
                    initial={false}
                    animate={{ opacity: step >= 2 ? 1 : 0 }}
                    transition={{ duration: 0.6, delay: step >= 2 ? 1.3 : 0, ease: EXPO }}
                    className="pointer-events-none absolute inset-x-0 border-t border-dashed border-paper/70"
                    style={{ bottom: "67.1%" }}
                  />
                  <div className="absolute -bottom-9 left-1/2 w-max -translate-x-1/2 font-mono text-[15px] font-bold leading-none tracking-[0.25em] text-orange">
                    AI
                  </div>
                </div>

                {/* 전문의 A / B — mute. 색 하나로 서열 정리 */}
                {DOCTORS.map((d) => (
                  <div
                    key={d.name}
                    className="relative flex h-full w-[120px] flex-col items-center justify-end xl:w-[140px]"
                  >
                    <div className="mb-3 font-mono text-[clamp(1.05rem,1.6vw,1.4rem)] font-bold text-mute">
                      <CountUp to={d.value} decimals={1} suffix="%" show={step >= 1} duration={1.7} />
                    </div>
                    <motion.div
                      initial={false}
                      animate={{ height: step >= 1 ? `${d.value}%` : "0%" }}
                      transition={{
                        duration: 1.5,
                        delay: step === 1 ? d.delay : 0,
                        ease: EXPO,
                      }}
                      className="w-full rounded-t-[3px] bg-ink/15"
                    />
                    <div className="absolute -bottom-9 left-1/2 w-max -translate-x-1/2 font-mono text-[15px] font-semibold leading-none tracking-[0.22em] text-ink-soft">
                      {d.name}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Step>
        </div>

        {/* 우측 마진 세로 캡션 */}
        <motion.div
          aria-hidden
          initial={false}
          animate={{ opacity: intro ? 1 : 0 }}
          transition={{ duration: 1.4, delay: 1.6 }}
          className="absolute right-7 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] tracking-[0.5em] text-ink/30 md:block"
          style={{ writingMode: "vertical-rl" }}
        >
          HARVARD MEDICAL SCHOOL — 76 REAL ER CASES
        </motion.div>
      </motion.div>

      {/* ── STEP 4 — 정리 펀치 (단독 비트) ─────────────── */}
      <Step
        at={4}
        step={step}
        effect="blur"
        duration={1.1}
        className="absolute inset-0 z-20 flex items-center justify-center px-[6vw] pb-[10vh]"
      >
        <h2 className="text-balance-k text-center font-display text-[clamp(2.3rem,5vw,4.5rem)] font-black leading-[1.22] tracking-[-0.01em] text-ink">
          <span className="block">
            <TextSplit text="변론도, 진단도 —" show={step >= 4} delay={0.1} stagger={0.045} />
          </span>
          <span className="mt-[1.5vh] block">
            <span className="text-orange">
              <TextSplit text="'지식의 영역'은" show={step >= 4} delay={0.55} stagger={0.04} />
            </span>{" "}
            <TextSplit text="이미 추월당하기 시작했다." show={step >= 4} delay={0.9} stagger={0.04} />
          </span>
        </h2>
      </Step>

      <Grain opacity={0.045} />
    </section>
  );
}
