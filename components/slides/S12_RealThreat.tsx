"use client";

import { motion } from "framer-motion";
import type { SlideProps } from "@/components/deck/types";
import Step from "@/components/ui/Step";
import TextSplit from "@/components/ui/TextSplit";
import CountUp from "@/components/ui/CountUp";
import Kicker from "@/components/ui/Kicker";
import Particles from "@/components/ui/Particles";
import Grain from "@/components/ui/Grain";

const EXPO = [0.16, 1, 0.3, 1] as const;
const SLAM = [0.34, 1.2, 0.64, 1] as const;

/**
 * S12 — 진짜 위협. ACT 2 의 정점.
 * STEP 0: 리드 — 그러니, 다시 묻겠습니다 (자동)
 * STEP 1: 비트 — AI가 아닙니다.
 * STEP 2: 펀치(메가, 오렌지) — AI를 쓰는, 옆자리의 회계사입니다. + 볼드윈 인용
 * STEP 3: 펀치가 상단에 도킹 → 사내 팩트 카드 (81.6% vs 36%, CountUp + 비교 바)
 * STEP 4: TRACK 1 선언 (오렌지 보더 스탬프) + 전환 캡션
 */
export default function S12_RealThreat({ step }: SlideProps) {
  return (
    <section
      data-scene="s12"
      className="relative h-full w-full overflow-hidden bg-paper"
    >
      {/* ── 배경 레이어 ─────────────────────────────────── */}
      <Particles mode="dust" color="#d04a02" density={280} opacity={0.38} />

      {/* 하단 오렌지 라디얼 — 펀치(STEP 2)에서 화면이 달아오른다 */}
      <motion.div
        aria-hidden
        initial={false}
        animate={{ opacity: step >= 2 ? 1 : 0.38 }}
        transition={{ duration: 1.5, ease: EXPO }}
        className="absolute inset-x-0 bottom-[-44vh] h-[86vh]"
        style={{
          background:
            "radial-gradient(ellipse 74% 56% at 50% 100%, rgba(208,74,2,0.17), rgba(208,74,2,0.05) 45%, transparent 70%)",
        }}
      />

      {/* 원장(ledger) 가로 괘선 — 회계의 질감 */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0 47px, #1a1610 47px 48px)",
        }}
      />

      {/* 거대 ? 워터마크 — 답(STEP 2)이 도착하는 순간 증발한다 */}
      <motion.div
        aria-hidden
        initial={false}
        animate={
          step >= 2
            ? { opacity: 0, scale: 1.28, rotate: 7 }
            : { opacity: 0.05, scale: 1, rotate: 0 }
        }
        transition={{ duration: 1.3, ease: EXPO }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <span className="select-none font-display text-[58vh] font-black leading-none text-ink">
          ?
        </span>
      </motion.div>

      {/* 거대 01 워터마크 — TRACK 1 선언과 함께 깨어난다 */}
      <motion.div
        aria-hidden
        initial={false}
        animate={step >= 4 ? { opacity: 0.05, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 1.5, ease: EXPO }}
        className="absolute bottom-[6vh] right-[2.5vw] select-none font-mono text-[30vh] font-bold leading-none tracking-[-0.06em] text-orange"
      >
        01
      </motion.div>

      {/* ── 상단 킥커 (마운트 1회성 인트로) ──────────────── */}
      <motion.div
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.15, ease: EXPO }}
        className="absolute left-[5vw] right-[5vw] top-[6vh] z-20 flex items-center justify-between"
      >
        <Kicker tone="ink">ACT 2 — 진짜 위협</Kicker>
        <span className="hidden font-mono text-[10px] uppercase tracking-[0.4em] text-ink/35 md:block">
          THE REAL THREAT
        </span>
      </motion.div>

      {/* ── 콘텐츠 스테이지 ─────────────────────────────── */}
      <div className="relative z-10 h-full">
        {/* PHASE A — STEP 0~1 : 질문과 부정 (STEP 2에서 퇴장) */}
        <Step
          at={0}
          step={step}
          until={2}
          effect="fade"
          className="absolute inset-0 flex flex-col items-center justify-center px-[6vw] pb-[8vh] text-center"
        >
          <div className="font-mono text-[10px] uppercase tracking-[0.5em] text-ink/40 md:text-[11px]">
            Q — WHO REPLACES YOU
          </div>

          {/* STEP 0 — 리드. STEP 1 이 등장하면 살짝 가라앉는다 */}
          <motion.div
            initial={false}
            animate={{ opacity: step >= 1 ? 0.42 : 1 }}
            transition={{ duration: 0.9, ease: EXPO }}
            className="mt-[4vh]"
          >
            <p className="font-display text-[clamp(1.4rem,2.5vw,2.2rem)] font-bold leading-relaxed text-ink-soft">
              <TextSplit
                text="그러니, 다시 묻겠습니다. —"
                per="char"
                delay={0.25}
                stagger={0.04}
              />
            </p>
            <h2 className="text-balance-k mt-[2.5vh] font-display text-[clamp(2.5rem,6vw,5.6rem)] font-black leading-[1.14] tracking-[-0.02em] text-ink">
              <TextSplit
                text="당신을 대체하는 것은, 누구입니까."
                per="char"
                delay={0.6}
                stagger={0.045}
              />
            </h2>
          </motion.div>

          {/* STEP 1 — 비트: AI가 아닙니다. */}
          <motion.div
            initial={false}
            animate={step >= 1 ? { opacity: 1, scaleY: 1 } : { opacity: 0, scaleY: 0 }}
            transition={{ duration: 0.7, ease: EXPO }}
            className="mt-[6vh] h-10 w-px origin-top bg-ink/25"
          />
          <h3 className="mt-[2.5vh] font-display text-[clamp(2.8rem,6.8vw,6.4rem)] font-black leading-[1.08] tracking-[-0.02em] text-ink">
            <TextSplit
              text="AI가 아닙니다."
              per="char"
              show={step >= 1}
              stagger={0.07}
              delay={0.25}
            />
          </h3>
        </Step>

        {/* PHASE B — STEP 2 : 메가 펀치. STEP 3 부터 상단에 도킹 */}
        <motion.div
          initial={false}
          animate={
            step >= 3
              ? { scale: 0.52, y: "-28vh", opacity: 0.92 }
              : { scale: 1, y: "0vh", opacity: 1 }
          }
          transition={{ duration: 1.05, ease: EXPO }}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-[6vw] pb-[8vh] text-center"
        >
          {/* 충격파 — 펀치가 꽂히는 순간의 섬광 */}
          <motion.div
            aria-hidden
            initial={false}
            animate={
              step >= 2
                ? { opacity: [0, 0.42, 0.16], scale: [0.72, 1.08, 1] }
                : { opacity: 0, scale: 0.72 }
            }
            transition={
              step >= 2
                ? { duration: 1.7, delay: 0.5, times: [0, 0.22, 1], ease: EXPO }
                : { duration: 0.4, ease: EXPO }
            }
            className="absolute inset-[-6%]"
            style={{
              background:
                "radial-gradient(ellipse 52% 42% at 50% 44%, rgba(254,80,0,0.20), transparent 70%)",
            }}
          />

          <div className="relative">
            <p className="font-display text-[clamp(2rem,4.8vw,4.4rem)] font-black leading-[1.15] tracking-[-0.02em] text-orange">
              <TextSplit
                text="AI를 쓰는,"
                per="char"
                show={step >= 2}
                delay={0.05}
                stagger={0.06}
              />
            </p>
            {/* 핵심 라인 — 통째로 슬램 */}
            <motion.h2
              initial={false}
              animate={
                step >= 2
                  ? { opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }
                  : { opacity: 0, scale: 1.45, y: 12, filter: "blur(10px)" }
              }
              transition={{
                duration: 0.72,
                delay: step >= 2 ? 0.45 : 0,
                ease: step >= 2 ? SLAM : EXPO,
              }}
              className="text-balance-k mt-[1.5vh] font-display text-[clamp(3.2rem,8.2vw,7.6rem)] font-black leading-[1.06] tracking-[-0.03em] text-orange"
            >
              옆자리의 회계사입니다.
            </motion.h2>

            {/* 볼드윈 인용 — 펀치의 출처. absolute 라 도킹 시 자리를 차지하지 않는다 */}
            <div className="absolute inset-x-0 top-full flex justify-center">
              <motion.div
                initial={false}
                animate={
                  step === 2
                    ? { opacity: 1, y: 0, filter: "blur(0px)" }
                    : { opacity: 0, y: 20, filter: "blur(6px)" }
                }
                transition={{ duration: 0.9, delay: step === 2 ? 1.15 : 0, ease: EXPO }}
                className="mt-[5.5vh] flex flex-col items-center gap-3"
              >
                <div className="h-8 w-px bg-ink/25" />
                <p className="text-balance-k max-w-[44ch] text-[clamp(1rem,1.7vw,1.4rem)] leading-relaxed text-ink-soft">
                  {'"AI가 당신의 일자리를 뺏는 게 아니다. AI를 쓰는 사람이 뺏는 것이다."'}
                </p>
                <p className="font-mono text-[10.5px] tracking-[0.18em] text-mute md:text-[11.5px]">
                  — 리처드 볼드윈, 세계경제포럼 2023
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* PHASE C — STEP 3~4 : 사내 팩트 카드 + TRACK 1 선언 */}
        <div className="absolute inset-x-0 bottom-0 top-[28vh] flex flex-col items-center justify-center gap-[3vh] px-[6vw] pb-[9vh]">
          {/* STEP 3 — 사내 팩트: 펀치의 증거 */}
          <Step
            at={3}
            step={step}
            effect="rise"
            className="w-full max-w-[min(88vw,980px)]"
          >
            <div
              className="border border-ink/15 bg-cream/90 px-[clamp(1.8rem,3.8vw,3.6rem)] py-[clamp(1.3rem,2.4vw,2.2rem)] shadow-[0_24px_70px_rgba(26,22,16,0.12)]"
              style={{ transform: "rotate(-0.6deg)" }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.45em] text-ink/45">
                  IN-HOUSE FACT — SAMIL PwC
                </span>
                <span className="hidden font-mono text-[10px] uppercase tracking-[0.3em] text-ink/35 md:block">
                  ACCOUNTING Q&A ACCURACY
                </span>
              </div>

              <div className="mt-[2.2vh] grid grid-cols-[1fr_auto_1fr] items-stretch gap-x-[clamp(1.2rem,3vw,3rem)] text-left">
                {/* 좌 — 삼일PwC AI Accountant */}
                <motion.div
                  initial={false}
                  animate={step >= 3 ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                  transition={{ duration: 0.9, delay: step >= 3 ? 0.35 : 0, ease: EXPO }}
                  className="flex flex-col"
                >
                  <div className="flex min-h-[3em] flex-col justify-end font-mono text-[clamp(0.8rem,1.3vw,1.1rem)] leading-snug tracking-tight text-ink">
                    <div>{"삼일PwC 'AI Accountant' —"}</div>
                    <div>회계 질의 정확도</div>
                  </div>
                  <div className="mt-[1vh] font-display text-[clamp(2.6rem,5.4vw,4.8rem)] font-black leading-none tracking-[-0.03em] text-orange">
                    <CountUp
                      to={81.6}
                      decimals={1}
                      show={step >= 3}
                      duration={1.9}
                      suffix="%."
                    />
                  </div>
                  <div className="mt-[1.6vh] h-[5px] w-full overflow-hidden bg-ink/10">
                    <motion.div
                      initial={false}
                      animate={{ scaleX: step >= 3 ? 0.816 : 0 }}
                      transition={{ duration: 1.6, delay: step >= 3 ? 0.55 : 0, ease: EXPO }}
                      className="h-full w-full origin-left bg-orange"
                    />
                  </div>
                </motion.div>

                {/* 중앙 분리선 */}
                <div className="flex flex-col items-center justify-center gap-2">
                  <div className="w-px flex-1 bg-ink/15" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/35">
                    vs
                  </span>
                  <div className="w-px flex-1 bg-ink/15" />
                </div>

                {/* 우 — 범용 GPT-4 (패배자 수치, mute) */}
                <motion.div
                  initial={false}
                  animate={step >= 3 ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                  transition={{ duration: 0.9, delay: step >= 3 ? 0.55 : 0, ease: EXPO }}
                  className="flex flex-col"
                >
                  <div className="flex min-h-[3em] flex-col justify-end font-mono text-[clamp(0.8rem,1.3vw,1.1rem)] leading-snug tracking-tight text-mute">
                    <div>범용 GPT-4 단독:</div>
                  </div>
                  <div className="mt-[1vh] font-display text-[clamp(2.6rem,5.4vw,4.8rem)] font-black leading-none tracking-[-0.03em] text-mute">
                    <CountUp
                      to={36}
                      show={step >= 3}
                      duration={1.5}
                      suffix="%."
                    />
                  </div>
                  <div className="mt-[1.6vh] h-[5px] w-full overflow-hidden bg-ink/10">
                    <motion.div
                      initial={false}
                      animate={{ scaleX: step >= 3 ? 0.36 : 0 }}
                      transition={{ duration: 1.3, delay: step >= 3 ? 0.7 : 0, ease: EXPO }}
                      className="h-full w-full origin-left bg-mute/70"
                    />
                  </div>
                </motion.div>
              </div>
            </div>

            {/* 서브 — 카드보다 한 박자 늦게 */}
            <motion.p
              initial={false}
              animate={
                step >= 3
                  ? { opacity: 1, y: 0, filter: "blur(0px)" }
                  : { opacity: 0, y: 18, filter: "blur(6px)" }
              }
              transition={{ duration: 1, delay: step >= 3 ? 1.1 : 0, ease: EXPO }}
              className="text-balance-k mt-[2.6vh] text-center font-display text-[clamp(1.05rem,1.9vw,1.6rem)] font-bold leading-relaxed text-ink-soft"
            >
              차이를 만든 것은 — 이 회사 전문가들의 데이터였다.{" "}
              <span className="text-ink">전문성은 AI의 연료다.</span>
            </motion.p>
          </Step>

          {/* STEP 4 — TRACK 1 선언: 오렌지 보더 스탬프 */}
          <Step at={4} step={step} effect="stamp" className="text-center">
            <div
              className="inline-block border-[4px] border-orange bg-orange/5 px-[clamp(1.8rem,3.6vw,3.4rem)] py-[clamp(0.9rem,1.9vw,1.7rem)]"
              style={{ borderRadius: "0.4rem" }}
            >
              <div className="font-mono text-[11px] uppercase tracking-[0.5em] text-orange md:text-xs">
                TRACK 1 —
              </div>
              <div className="text-balance-k mt-[1.2vh] font-display text-[clamp(1.5rem,3.2vw,2.9rem)] font-black leading-snug tracking-[-0.01em] text-ink">
                당신의 전문성에, AI를 무장시켜라.
              </div>
            </div>
          </Step>

          {/* STEP 4 후반 — 전환 캡션: 다음 질문의 예고 */}
          <Step at={4} step={step} effect="fade" delay={1.3}>
            <p className="font-mono text-[clamp(0.8rem,1.25vw,1rem)] tracking-[0.14em] text-mute">
              …그런데, 이것이 끝이 아닙니다.
            </p>
          </Step>
        </div>
      </div>

      {/* ── 좌우 마진 세로 캡션 (마운트 1회성) ───────────── */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 1.6 }}
        className="absolute left-7 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] tracking-[0.5em] text-ink/30 md:block"
        style={{ writingMode: "vertical-rl" }}
      >
        NOT AI — THE ACCOUNTANT WHO USES IT
      </motion.div>
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 1.6 }}
        className="absolute right-7 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] tracking-[0.5em] text-ink/30 md:block"
        style={{ writingMode: "vertical-rl" }}
      >
        EXPERTISE IS THE FUEL OF AI
      </motion.div>

      <Grain opacity={0.045} />
    </section>
  );
}
