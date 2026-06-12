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

/** 공식 토큰 — 한 글자씩 종이에 눌러 찍히듯 등장 */
const FORMULA = [
  { t: "전문지식", cls: "text-ink", result: false },
  { t: "×", cls: "text-ink/40", result: false },
  { t: "AI", cls: "text-ink", result: false },
  { t: "=", cls: "text-ink/40", result: false },
  { t: "증폭", cls: "text-orange", result: true },
] as const;

/**
 * S11 — 증폭의 공식. 수식 타이포 센터.
 * STEP 0: 질문 — 왜, 변호사가 우승했을까 (자동)
 * STEP 1: 통찰 — 검증할 수 있는 자는 전문가뿐
 * STEP 2: 공식 — 전문지식 × AI = 증폭 + 대비 라인 (퇴장: 질문 페이즈)
 * STEP 3: 데이터 도장 — BCG 758명 실험
 * STEP 4: 복리 메인 이벤트 — 1.01³⁶⁵ = 37.8 (퇴장: 공식 페이즈)
 */
export default function S11_Amplify({ step }: SlideProps) {
  return (
    <section
      data-scene="s11"
      className="relative h-full w-full overflow-hidden bg-paper"
    >
      {/* ── 배경 레이어 ─────────────────────────────── */}
      <Particles mode="dust" color="#d04a02" density={300} opacity={0.4} />

      {/* 하단 오렌지 라디얼 — 복리 비트에서 차오른다 */}
      <motion.div
        aria-hidden
        initial={false}
        animate={{ opacity: step >= 4 ? 1 : 0.45 }}
        transition={{ duration: 1.4, ease: EXPO }}
        className="absolute inset-x-0 bottom-[-44vh] h-[84vh]"
        style={{
          background:
            "radial-gradient(ellipse 72% 55% at 50% 100%, rgba(208,74,2,0.17), rgba(208,74,2,0.05) 45%, transparent 70%)",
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

      {/* 거대 × 워터마크 — 공식 등장과 함께 깨어난다 */}
      <motion.div
        aria-hidden
        initial={false}
        animate={
          step >= 4
            ? { opacity: 0.04, scale: 1.14, rotate: -11 }
            : step >= 2
              ? { opacity: 0.055, scale: 1, rotate: -8 }
              : { opacity: 0.022, scale: 0.88, rotate: 0 }
        }
        transition={{ duration: 1.6, ease: EXPO }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <span className="select-none font-display text-[58vh] font-black leading-none text-orange">
          ×
        </span>
      </motion.div>

      {/* ── 상단 킥커 (마운트 1회성 인트로) ───────────── */}
      <motion.div
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.15, ease: EXPO }}
        className="absolute left-[5vw] right-[5vw] top-[6vh] z-20 flex items-center justify-between"
      >
        <Kicker tone="ink">ACT 2 — 증폭의 공식</Kicker>
        <span className="hidden font-mono text-[10px] uppercase tracking-[0.4em] text-ink/35 md:block">
          THE AMPLIFICATION FORMULA
        </span>
      </motion.div>

      {/* ── 콘텐츠 스테이지 — 페이즈 3장이 같은 자리를 교대 ── */}
      <div className="relative z-10 h-full">
        {/* PHASE 1 — STEP 0~1 : 질문과 통찰 (STEP 2에서 퇴장) */}
        <Step
          at={0}
          step={step}
          until={2}
          effect="fade"
          className="absolute inset-0 flex flex-col items-center justify-center px-[6vw] pb-[8vh] text-center"
        >
          <div className="font-mono text-[10px] uppercase tracking-[0.5em] text-ink/40 md:text-[11px]">
            Q — WHY DID THE LAWYER WIN
          </div>

          <h2 className="mt-[4vh] font-display font-black leading-[1.1] tracking-[-0.02em] text-ink">
            <div className="text-[clamp(2.6rem,6.4vw,6rem)]">
              <TextSplit text="왜 —" per="char" delay={0.25} stagger={0.09} />
            </div>
            <div className="mt-[1vh] text-[clamp(2.6rem,6.4vw,6rem)]">
              <TextSplit
                text="변호사가 우승했을까."
                per="char"
                delay={0.55}
                stagger={0.05}
              />
            </div>
          </h2>

          {/* STEP 1 — 통찰 */}
          <Step at={1} step={step} effect="blur" className="mt-[6vh]">
            <div className="flex flex-col items-center gap-5">
              <div className="h-10 w-px bg-ink/25" />
              <p className="text-balance-k font-display text-[clamp(1.6rem,3.2vw,2.9rem)] font-bold leading-snug text-ink">
                일반인은, AI의 답이 정답인지조차 모른다.
              </p>
              <p className="text-balance-k text-[clamp(1.05rem,1.7vw,1.5rem)] leading-relaxed text-ink-soft">
                답을 검증할 수 있는 사람 — 그 분야의{" "}
                <span className="font-semibold text-orange">전문가</span>
                뿐이다.
              </p>
            </div>
          </Step>
        </Step>

        {/* PHASE 2 — STEP 2~3 : 공식 + 데이터 도장 (STEP 4에서 흐려지며 퇴장) */}
        <motion.div
          initial={false}
          animate={
            step >= 4
              ? { opacity: 0, y: -36, scale: 0.96, filter: "blur(10px)" }
              : { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
          }
          transition={{ duration: 0.65, ease: EXPO }}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-[6vw] pb-[8vh] text-center"
        >
          {/* STEP 2 — 공식: 토큰이 한 박자씩 눌러 찍힌다 */}
          <div className="flex flex-wrap items-baseline justify-center gap-x-[0.4em] gap-y-2 font-mono text-[clamp(2.5rem,6.2vw,5.8rem)] font-bold tracking-tight">
            {FORMULA.map((tok, i) => (
              <motion.span
                key={tok.t}
                initial={false}
                animate={
                  step >= 2
                    ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
                    : { opacity: 0, y: 34, scale: 1.18, filter: "blur(8px)" }
                }
                transition={{
                  duration: 0.85,
                  delay: step >= 2 ? 0.08 + i * 0.13 : 0,
                  ease: EXPO,
                }}
                className={`inline-block ${tok.cls}`}
                style={
                  tok.result
                    ? {
                        borderBottom: "6px double rgba(208,74,2,0.75)",
                        paddingBottom: "0.05em",
                      }
                    : undefined
                }
              >
                {tok.t}
              </motion.span>
            ))}
          </div>

          {/* 대비 라인 — 평균 vs 괴물 */}
          <div className="mt-[5vh] flex flex-col items-center gap-3">
            <motion.p
              initial={false}
              animate={
                step >= 2
                  ? { opacity: 1, y: 0, filter: "blur(0px)" }
                  : { opacity: 0, y: 22, filter: "blur(6px)" }
              }
              transition={{
                duration: 0.9,
                delay: step >= 2 ? 0.85 : 0,
                ease: EXPO,
              }}
              className="font-mono text-[clamp(1.15rem,2.2vw,1.9rem)] tracking-tight text-mute"
            >
              일반인 + AI = 평균
            </motion.p>
            <motion.div
              initial={false}
              animate={
                step >= 2 ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0 }
              }
              transition={{
                duration: 0.7,
                delay: step >= 2 ? 1 : 0,
                ease: EXPO,
              }}
              className="h-px w-16 bg-ink/20"
            />
            <motion.p
              initial={false}
              animate={
                step >= 2
                  ? { opacity: 1, y: 0, filter: "blur(0px)" }
                  : { opacity: 0, y: 22, filter: "blur(6px)" }
              }
              transition={{
                duration: 0.9,
                delay: step >= 2 ? 1.1 : 0,
                ease: EXPO,
              }}
              className="font-mono text-[clamp(1.3rem,2.5vw,2.2rem)] font-bold tracking-tight text-orange"
            >
              전문가 × AI = 괴물
            </motion.p>
          </div>

          {/* STEP 3 — 데이터 도장: BCG 현장실험 */}
          <Step at={3} step={step} effect="stamp" className="mt-[6.5vh]">
            <div className="flex flex-col items-center gap-4">
              <div
                className="border-[3px] border-ink/80 bg-cream/85 px-[clamp(1.6rem,3.4vw,3.2rem)] py-[clamp(1rem,2vw,1.7rem)] shadow-[0_18px_50px_rgba(26,22,16,0.13)]"
                style={{ transform: "rotate(1.5deg)" }}
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.45em] text-ink/45">
                  FIELD EXPERIMENT — N=758
                </div>
                <div className="mt-3 font-mono text-[clamp(1rem,1.8vw,1.5rem)] tracking-tight text-ink">
                  BCG 컨설턴트{" "}
                  <CountUp to={758} show={step >= 3} duration={1.2} />
                  명 실험 —
                </div>
                <div className="mt-2 font-mono text-[clamp(1.5rem,2.9vw,2.5rem)] font-bold tracking-tight text-ink">
                  품질{" "}
                  <CountUp
                    to={40}
                    show={step >= 3}
                    duration={1.6}
                    prefix="+"
                    suffix="%"
                  />{" "}
                  · 속도{" "}
                  <CountUp
                    to={25.1}
                    decimals={1}
                    show={step >= 3}
                    duration={1.8}
                    prefix="+"
                    suffix="%"
                  />
                </div>
              </div>
              <div className="font-mono text-[11px] tracking-[0.12em] text-mute">
                하버드·와튼·MIT 공동. 전문직 대상 최대 규모 현장실험.
              </div>
            </div>
          </Step>
        </motion.div>

        {/* PHASE 3 — STEP 4 : 복리 메인 이벤트 */}
        <Step
          at={4}
          step={step}
          effect="fade"
          duration={0.6}
          className="absolute inset-0 flex flex-col items-center justify-center px-[6vw] pb-[8vh] text-center"
        >
          <motion.div
            initial={false}
            animate={
              step >= 4 ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }
            }
            transition={{
              duration: 0.8,
              delay: step >= 4 ? 0.1 : 0,
              ease: EXPO,
            }}
            className="font-mono text-[10px] uppercase tracking-[0.5em] text-ink/40 md:text-[11px]"
          >
            COMPOUND — 365 DAYS
          </motion.div>

          <motion.p
            initial={false}
            animate={
              step >= 4
                ? { opacity: 1, y: 0, filter: "blur(0px)" }
                : { opacity: 0, y: 24, filter: "blur(6px)" }
            }
            transition={{
              duration: 0.9,
              delay: step >= 4 ? 0.25 : 0,
              ease: EXPO,
            }}
            className="mt-[3.5vh] font-mono text-[clamp(1.25rem,2.3vw,2rem)] tracking-tight text-ink-soft"
          >
            매일 1% — 1.01<sup className="align-[0.5em] text-[0.55em] leading-none">365</sup> =
          </motion.p>

          {/* 압도하는 숫자 */}
          <div className="relative mt-[1vh]">
            <motion.div
              aria-hidden
              initial={false}
              animate={{ opacity: step >= 4 ? 1 : 0 }}
              transition={{ duration: 1.6, delay: step >= 4 ? 0.6 : 0 }}
              className="absolute inset-[-22%]"
              style={{
                background:
                  "radial-gradient(ellipse 60% 55% at 50% 50%, rgba(254,80,0,0.14), transparent 70%)",
              }}
            />
            <CountUp
              to={37.8}
              decimals={1}
              show={step >= 4}
              duration={2.2}
              className="relative block font-display text-[clamp(6rem,16vw,14.5rem)] font-black leading-[0.95] tracking-[-0.04em] text-orange"
            />
          </div>

          {/* mute 수식 — 떠올랐다가 점점 흐려진다 */}
          <motion.p
            initial={false}
            animate={
              step >= 4
                ? { opacity: [0, 0.85, 0.3], y: 0 }
                : { opacity: 0, y: 16 }
            }
            transition={{
              duration: step >= 4 ? 4 : 0.4,
              delay: step >= 4 ? 0.9 : 0,
              times: [0, 0.3, 1],
              ease: EXPO,
            }}
            className="mt-[3vh] font-mono text-[clamp(1rem,1.8vw,1.5rem)] tracking-tight text-mute"
          >
            매일 그대로 — 1.00<sup className="align-[0.5em] text-[0.55em] leading-none">365</sup> = 1.0
          </motion.p>

          {/* 마무리 선언 */}
          <motion.div
            initial={false}
            animate={
              step >= 4
                ? { opacity: 1, y: 0, filter: "blur(0px)" }
                : { opacity: 0, y: 30, filter: "blur(8px)" }
            }
            transition={{
              duration: 1.1,
              delay: step >= 4 ? 1.8 : 0,
              ease: EXPO,
            }}
            className="mt-[4.5vh] flex flex-col items-center gap-5"
          >
            <div className="h-9 w-px bg-ink/25" />
            <p className="text-balance-k font-display text-[clamp(1.7rem,3.4vw,3rem)] font-bold leading-snug text-ink">
              이 격차는, 복리로 벌어진다.
            </p>
          </motion.div>
        </Step>
      </div>

      {/* ── 좌우 마진 세로 캡션 (마운트 1회성) ─────────── */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 1.6 }}
        className="absolute left-7 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] tracking-[0.5em] text-ink/30 md:block"
        style={{ writingMode: "vertical-rl" }}
      >
        EXPERTISE × AI = AMPLIFICATION
      </motion.div>
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 1.6 }}
        className="absolute right-7 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] tracking-[0.5em] text-ink/30 md:block"
        style={{ writingMode: "vertical-rl" }}
      >
        1.01<sup className="align-[0.5em] text-[0.55em] leading-none">365</sup> = 37.8 — COMPOUND DAILY
      </motion.div>

      <Grain opacity={0.045} />
    </section>
  );
}
