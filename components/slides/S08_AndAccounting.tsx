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

const TRAITS = [
  { num: "01", label: "구조화된 숫자", en: "STRUCTURED NUMBERS" },
  { num: "02", label: "명문화된 기준", en: "CODIFIED STANDARDS" },
  { num: "03", label: "반복되는 절차", en: "REPEATED PROCEDURES" },
] as const;

const BIG4 = [
  { name: "PwC", rest: "AI에 $1B 투자, OpenAI 최대 기업고객" },
  { name: "KPMG", rest: "$2B · 감사 플랫폼 Clara에 AI 내장" },
  { name: "EY", rest: "$1.4B · EY Helix" },
] as const;

/**
 * S08 — 그렇다면, 회계는 (steps: 6 / paper)
 * STEP 0: 거대 질문 "그렇다면 — 회계는, 안전합니까?"
 * STEP 1: 속성 카드 3장 (stagger)
 * STEP 2: 비트 — AI가 가장 잘하는 것들의 목록과 정확히 일치 (카드 보더 점등)
 * STEP 3: 94% 메가 모노 스탬프 (화면 절반 점유) + 옥스퍼드 캡션 — 질문/카드는 완전 퇴장
 * STEP 4: 빅4 무브 점호 — 스탬프가 좌측으로 줄어들며 명단 등장
 * STEP 5: 침묵 비트 — 전부 비우고 한 줄만
 */
export default function S08_AndAccounting({ step }: SlideProps) {
  // 페이즈 상태 (양방향 — step 감소에도 정확히 복원)
  // STEP 3부터 질문/카드는 완전 소거 — 스탬프 단독 무대 (잔상 충돌 방지)
  const phase1 =
    step >= 3
      ? { opacity: 0, scale: 0.96, filter: "blur(10px)" }
      : { opacity: 1, scale: 1, filter: "blur(0px)" };

  const phase2 =
    step >= 5
      ? { opacity: 0, y: -34, filter: "blur(10px)" }
      : { opacity: 1, y: 0, filter: "blur(0px)" };

  return (
    <section
      data-scene="s08"
      className="relative h-full w-full overflow-hidden bg-paper"
    >
      {/* ===== 배경 레이어 — 원장(ledger)의 질감. STEP 5에서 적막하게 가라앉음 ===== */}
      <motion.div
        aria-hidden
        initial={false}
        animate={{ opacity: step >= 5 ? 0.28 : 1 }}
        transition={{ duration: 1.4, ease: EXPO }}
        className="absolute inset-0 z-0"
      >
        <Particles mode="dust" color="#d04a02" density={240} opacity={0.32} />
        {/* 원장 가로 괘선 */}
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to bottom, transparent 0 47px, #1a1610 47px 48px)",
          }}
        />
        {/* 원장 좌측 이중 마진선 + 우측 단선 — 회계 장부의 모티프 */}
        <div className="absolute bottom-0 left-[7vw] top-0 w-px bg-orange/20" />
        <div className="absolute bottom-0 left-[7.55vw] top-0 w-px bg-orange/12" />
        <div className="absolute bottom-0 right-[7vw] top-0 w-px bg-ink/10" />
        {/* 상단 웜 라디얼 */}
        <div
          className="absolute inset-x-0 top-[-30vh] h-[70vh]"
          style={{
            background:
              "radial-gradient(ellipse 70% 55% at 50% 0%, rgba(208,74,2,0.08), transparent 70%)",
          }}
        />
        {/* 거대 워터마크 — 會計 */}
        <div className="absolute right-[-5vw] top-1/2 -translate-y-1/2 select-none font-display text-[30vw] font-black leading-none text-ink opacity-[0.035]">
          會計
        </div>
      </motion.div>

      {/* ===== PHASE 1 — 질문 · 속성 카드 · 비트 (STEP 0–2) ===== */}
      <motion.div
        initial={false}
        animate={phase1}
        transition={{ duration: 1, ease: EXPO }}
        className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-[6vw] pb-[8vh] text-center"
      >
        {/* 킥커 — 마운트 인트로 */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: EXPO }}
        >
          <Kicker tone="ink">ACT 1 — 그렇다면, 회계는</Kicker>
        </motion.div>

        {/* STEP 0 — 거대 질문 */}
        <h2 className="mt-[4vh] font-display font-black leading-[1.12] tracking-[-0.02em] text-ink">
          <div className="text-[clamp(2.6rem,5.8vw,5.2rem)]">
            <TextSplit text="그렇다면 — 회계는," per="char" delay={0.4} stagger={0.05} />
          </div>
          <div className="text-[clamp(2.6rem,5.8vw,5.2rem)]">
            <TextSplit text="안전합니까?" per="char" delay={0.85} stagger={0.06} />
          </div>
        </h2>

        {/* STEP 1 — 속성 카드 3장 (stagger) · STEP 2에서 보더 점등 */}
        <div className="mt-[5.5vh] flex items-stretch justify-center gap-[1.6vw]">
          {TRAITS.map((t: (typeof TRAITS)[number], i: number) => (
            <Step
              key={t.num}
              at={1}
              step={step}
              effect="rise"
              delay={i * 0.14}
              className="flex"
            >
              <motion.div
                initial={false}
                animate={{
                  borderColor:
                    step >= 2 ? "rgba(208,74,2,0.55)" : "rgba(26,22,16,0.14)",
                  boxShadow:
                    step >= 2
                      ? "0 12px 30px rgba(208,74,2,0.09)"
                      : "0 8px 22px rgba(26,22,16,0.05)",
                }}
                transition={{
                  duration: 0.8,
                  delay: step >= 2 ? i * 0.12 : 0,
                  ease: EXPO,
                }}
                className="flex h-full w-[clamp(12.5rem,16.5vw,16.5rem)] flex-col items-center justify-center gap-[1.2vh] border bg-cream px-[1.2vw] py-[3vh]"
              >
                <span className="font-mono text-[10px] tracking-[0.4em] text-mute">
                  NO.{t.num}
                </span>
                <span className="font-display text-[clamp(1.25rem,1.9vw,1.7rem)] font-bold text-ink">
                  {t.label}
                </span>
                <span className="font-mono text-[9.5px] tracking-[0.22em] text-ink/40">
                  {t.en}
                </span>
              </motion.div>
            </Step>
          ))}
        </div>

        {/* STEP 2 — 비트 */}
        <Step at={2} step={step} effect="blur" className="mt-[4.5vh]">
          <p className="text-balance-k font-display text-[clamp(1.3rem,2.4vw,2.05rem)] font-bold leading-relaxed text-ink-soft">
            AI가 가장 잘하는 것들의 목록과 —{" "}
            <span className="text-orange">정확히 일치한다.</span>
          </p>
        </Step>
      </motion.div>

      {/* ===== PHASE 2 — 94% 스탬프 + 빅4 점호 (STEP 3–4) ===== */}
      <motion.div
        initial={false}
        animate={phase2}
        transition={{ duration: 0.9, ease: EXPO }}
        className="pointer-events-none absolute inset-0 z-20 flex items-center px-[6vw] pb-[8vh]"
      >
        <div className="mx-auto grid w-full max-w-[1500px] grid-cols-[1.06fr_1fr] items-center gap-[3vw]">
          {/* 좌 — STEP 3: 수치 스탬프. 단독일 땐 중앙 쪽, STEP 4에서 좌측 정위치로 */}
          <motion.div
            initial={false}
            animate={{ x: step >= 4 ? "0%" : "24%" }}
            transition={{ duration: 1.05, ease: EXPO }}
            className="flex flex-col items-center gap-[3vh]"
          >
            <Step at={3} step={step} effect="stamp" className="relative">
              {/* 잉크 번짐 */}
              <div
                aria-hidden
                className="absolute -inset-10 rounded-full bg-orange/10 blur-2xl"
              />
              <div className="relative flex flex-col items-center gap-[1.6vh]">
                <span className="font-mono text-[10px] tracking-[0.45em] text-orange/75 md:text-[11px]">
                  AUTOMATION PROBABILITY
                </span>
                <div
                  className="border-[6px] border-orange px-[0.3em] py-[0.05em] text-orange mix-blend-multiply md:border-[9px]"
                  style={{
                    borderRadius: "0.05em",
                    boxShadow: "0 18px 50px rgba(208,74,2,0.16)",
                  }}
                >
                  <span className="font-mono text-[clamp(7rem,15vw,14rem)] font-bold leading-[1.02] tracking-[-0.05em]">
                    <CountUp to={94} show={step >= 3} duration={1.7} />
                    <span className="align-top text-[0.48em]">%</span>
                  </span>
                </div>
                <span className="font-mono text-[10px] tracking-[0.3em] text-ink/45 md:text-[11px]">
                  FREY &amp; OSBORNE — OXFORD UNIVERSITY
                </span>
              </div>
            </Step>
            <Step at={3} step={step} effect="rise" delay={0.55} className="max-w-[37rem]">
              <p className="font-mono text-[12px] leading-relaxed text-ink-soft md:text-[13px]">
                {`옥스퍼드대 프레이&오스본 연구 — '회계사·감사인'의 업무 자동화 확률.`}
              </p>
              <p className="mt-2 font-mono text-[11px] leading-relaxed text-mute md:text-[12px]">
                {`(2013년 연구. 직업이 아닌 '업무 단위'의 추정이라는 단서는 달아 두자 — `}
                <span className="text-ink">그런데 그 단서가 위로가 되는가?</span>
                {`)`}
              </p>
            </Step>
          </motion.div>

          {/* 우 — STEP 4: 빅4 무브 점호 */}
          <div className="flex max-w-[34rem] flex-col">
            <Step at={4} step={step} effect="fade" delay={0.05}>
              <Kicker tone="mute">BIG 4 — ALREADY MOVING</Kicker>
            </Step>
            <div className="mt-[2.5vh]">
              {BIG4.map((f: (typeof BIG4)[number], i: number) => (
                <Step
                  key={f.name}
                  at={4}
                  step={step}
                  effect="left"
                  delay={0.25 + i * 0.3}
                >
                  <div className="flex items-start gap-4 border-b border-ink/12 py-[1.8vh]">
                    <motion.span
                      initial={false}
                      animate={{
                        opacity: step >= 4 ? 1 : 0,
                        scale: step >= 4 ? 1 : 0.2,
                      }}
                      transition={{
                        duration: 0.45,
                        delay: step >= 4 ? 0.45 + i * 0.3 : 0,
                        ease: EXPO,
                      }}
                      className="mt-[0.5em] h-[9px] w-[9px] shrink-0 bg-orange"
                    />
                    <p className="font-mono text-[14px] leading-relaxed text-ink md:text-[15px]">
                      <span className="font-bold tracking-[0.06em]">{f.name}</span>{" "}
                      — <span className="text-ink-soft">{f.rest}</span>
                    </p>
                  </div>
                </Step>
              ))}
            </div>
            <Step at={4} step={step} effect="rise" delay={1.3} className="mt-[3vh]">
              <p className="font-mono text-[12px] leading-relaxed text-ink-soft md:text-[13px]">
                경쟁자들이 이미 전부 움직이고 있다. — 그리고 이 사실을 가장 잘
                아는 곳이, <span className="font-bold text-orange">바로 이 건물이다.</span>
              </p>
            </Step>
          </div>
        </div>
      </motion.div>

      {/* ===== PHASE 3 — STEP 5: 침묵 비트. 비워진 종이 위 한 줄 ===== */}
      <div className="pointer-events-none absolute inset-0 z-[26] flex items-center justify-center px-[6vw] pb-[8vh]">
        <h3 className="text-center font-display text-[clamp(1.9rem,3.8vw,3.4rem)] font-bold leading-[1.3] tracking-[-0.01em] text-ink">
          <TextSplit
            text="여기까지 들으면 — 결론은 정해진 것처럼 보입니다."
            per="char"
            show={step >= 5}
            delay={0.5}
            stagger={0.035}
          />
        </h3>
      </div>

      {/* 좌우 마진 세로 캡션 — 침묵 비트에서 함께 소거 */}
      <motion.div
        aria-hidden
        initial={false}
        animate={{ opacity: step >= 5 ? 0 : 1 }}
        transition={{ duration: 1.2, ease: EXPO }}
        className="absolute left-7 top-1/2 z-10 hidden -translate-y-1/2 font-mono text-[10px] tracking-[0.5em] text-ink/30 md:block"
        style={{ writingMode: "vertical-rl" }}
      >
        ACT 1 — 경고 · 그렇다면, 회계는
      </motion.div>
      <motion.div
        aria-hidden
        initial={false}
        animate={{ opacity: step >= 5 ? 0 : 1 }}
        transition={{ duration: 1.2, ease: EXPO }}
        className="absolute right-7 top-1/2 z-10 hidden -translate-y-1/2 font-mono text-[10px] tracking-[0.5em] text-ink/30 md:block"
        style={{ writingMode: "vertical-rl" }}
      >
        IS ACCOUNTING SAFE — P(AUTOMATION) 0.94
      </motion.div>

      <Grain opacity={0.045} />
    </section>
  );
}
