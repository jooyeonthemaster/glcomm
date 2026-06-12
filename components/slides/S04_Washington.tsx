"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import type { SlideProps } from "@/components/deck/types";
import Particles from "@/components/ui/Particles";
import Step from "@/components/ui/Step";
import Kicker from "@/components/ui/Kicker";
import TextSplit from "@/components/ui/TextSplit";

const EXPO = [0.16, 1, 0.3, 1] as const;

/** 소집 명단 — 점호 순서 그대로 */
const ROLL = [
  "CITIGROUP — CEO",
  "MORGAN STANLEY — CEO",
  "BANK OF AMERICA — CHAIRMAN",
  "GOLDMAN SACHS — CHAIRMAN",
  "WELLS FARGO — CEO",
] as const;

/** 단어 위에 브리핑 펜으로 긋는 취소선 — '소거되는 가설' 연출 */
function Strike({
  show,
  delay,
  children,
}: {
  show: boolean;
  delay: number;
  children: ReactNode;
}) {
  return (
    <span className="relative inline-block">
      {children}
      <motion.span
        aria-hidden
        className="absolute left-[-3%] top-[55%] h-[0.055em] w-[106%] bg-bone/70"
        style={{ originX: 0 }}
        initial={false}
        animate={{ scaleX: show ? 1 : 0 }}
        transition={{ duration: 0.45, delay: show ? delay : 0, ease: EXPO }}
      />
    </span>
  );
}

/**
 * S04 — 워싱턴의 새벽. 라이트 덱에서 칠흑으로 떨어지는 첫 다크 씬.
 * STEP 0: 킥커 + 메가 날짜 스탬프 (drop, 마운트 자동)
 * STEP 1: 내러티브 — 재무장관과 연준 의장의 긴급 소집
 * STEP 2: 소집 명단 점호 (stagger 0.35s, 오렌지 불릿 점등) + 캡션
 * STEP 3: 비트 — 전쟁도, 금리도, 위기도 아니었다 (취소선 연타)
 * STEP 4: 펀치 — AI 모델, 단 하나였다. (플레임 글로우)
 */
export default function S04_Washington({ step }: SlideProps) {
  return (
    <section
      data-scene="s04"
      className="relative h-full w-full overflow-hidden bg-night text-bone"
    >
      {/* ── 배경 레이어 ───────────────────────────────────────── */}
      <Particles mode="storm" color="#fe5000" density={420} opacity={0.25} />

      {/* 새벽의 지평선 — 하단 플레임 글로우 (평시 미세, STEP 4 에서 차오름) */}
      <motion.div
        aria-hidden
        className="absolute inset-x-0 bottom-[-46vh] h-[80vh]"
        initial={false}
        animate={{ opacity: step >= 4 ? 1 : 0.3 }}
        transition={{ duration: 1.4, ease: EXPO }}
        style={{
          background:
            "radial-gradient(ellipse 80% 52% at 50% 100%, rgba(254,80,0,0.22), rgba(254,80,0,0.06) 45%, transparent 72%)",
        }}
      />

      {/* 어둠 속 브리핑 괘선 — 희미한 가로줄 */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0 53px, #f2ede3 53px 54px)",
        }}
      />

      {/* 거대 워터마크 'AI' — 처음부터 어둠 속에 있었고, STEP 4 에 달궈진다 */}
      <motion.span
        aria-hidden
        className="absolute right-[4%] top-[12%] select-none font-display text-[36vh] font-black leading-none"
        initial={false}
        animate={{
          opacity: step >= 4 ? 0.07 : 0.032,
          color: step >= 4 ? "#FE5000" : "#F2EDE3",
        }}
        transition={{ duration: 1.6, ease: EXPO }}
      >
        AI
      </motion.span>

      {/* 마운트 1회 — 브리핑 모니터 스캔라인 하강 */}
      <motion.div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-flame/50 blur-[1px]"
        initial={{ y: "0vh", opacity: 0 }}
        animate={{ y: ["0vh", "100vh"], opacity: [0, 0.55, 0] }}
        transition={{ duration: 2.4, delay: 0.25, ease: "easeInOut" }}
      />

      {/* 도시에 박힌 좌표 — 코너 브래킷 (다큐먼트 프레임) */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-x-6 top-6 bottom-[9.5vh] z-[5]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 1.7, ease: EXPO }}
      >
        <span className="absolute left-0 top-0 h-7 w-7 border-l border-t border-bone/20" />
        <span className="absolute right-0 top-0 h-7 w-7 border-r border-t border-bone/20" />
        <span className="absolute bottom-0 left-0 h-7 w-7 border-b border-l border-bone/20" />
        <span className="absolute bottom-0 right-0 h-7 w-7 border-b border-r border-bone/20" />
      </motion.div>

      {/* 좌우 마진 — 세로 모노 캡션 */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 2.1 }}
        className="absolute left-7 top-1/2 hidden -translate-y-1/2 select-none font-mono text-[10px] tracking-[0.5em] text-bone/25 md:block"
        style={{ writingMode: "vertical-rl" }}
      >
        EMERGENCY CONVENING — WASHINGTON, D.C.
      </motion.div>
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 2.1 }}
        className="absolute right-7 top-1/2 hidden -translate-y-1/2 select-none font-mono text-[10px] tracking-[0.5em] text-bone/25 md:block"
        style={{ writingMode: "vertical-rl" }}
      >
        ACT 1 — WALL STREET · SEOUL · 2026
      </motion.div>

      {/* ── 콘텐츠 ───────────────────────────────────────────── */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1380px] flex-col items-center justify-center px-[5vw] pb-[8vh] pt-[3vh] text-center">
        {/* STEP 0 — 킥커 (마운트 자동) */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: EXPO }}
        >
          <Kicker tone="bone">ACT 1 — 워싱턴의 새벽</Kicker>
        </motion.div>

        {/* STEP 0 — 메가 날짜 스탬프 (drop, 화면 폭 ~60%) */}
        <motion.div
          initial={false}
          animate={{
            opacity: step >= 4 ? 0.2 : step >= 3 ? 0.5 : step >= 1 ? 0.82 : 1,
            scale: step >= 4 ? 0.88 : 1,
          }}
          transition={{ duration: 0.9, ease: EXPO }}
          className="mt-[2vh] w-full"
          style={{ transformOrigin: "50% 0%" }}
        >
          <motion.div
            initial={{ opacity: 0, y: -90, scale: 1.06, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.05, delay: 0.55, ease: EXPO }}
            className="font-mono text-[clamp(3rem,7.2vw,8.6rem)] font-bold leading-none tracking-[0.04em] text-bone"
          >
            2026. 04. 08.
          </motion.div>
          {/* 착지 임팩트 — 언더라인 + 문서 헤더 라벨 */}
          <div className="relative mx-auto mt-[1.2vh] w-[min(58vw,820px)]">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, delay: 1.4, ease: EXPO }}
              className="h-px w-full origin-center bg-bone/25"
            />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 1.6, ease: EXPO }}
              className="mt-2 flex items-center justify-between font-mono text-[10px] tracking-[0.35em] text-bone/40"
            >
              <span>WASHINGTON, D.C.</span>
              <span>04:00 — CLOSED DOOR</span>
            </motion.div>
          </div>
        </motion.div>

        {/* STEP 1 — 내러티브 */}
        <motion.div
          initial={false}
          animate={{ opacity: step >= 4 ? 0.35 : step >= 3 ? 0.55 : 1 }}
          transition={{ duration: 0.9, ease: EXPO }}
          className="mt-[3.5vh]"
        >
          <Step at={1} step={step} effect="blur">
            <p className="text-balance-k font-display text-[clamp(1.2rem,1.9vw,1.75rem)] font-bold leading-[1.5] text-bone/95">
              미국 재무장관과 연준 의장이 — 월가의 거물들을 긴급 소집했다.
            </p>
          </Step>
        </motion.div>

        {/* STEP 2 — 소집 명단 점호 */}
        <motion.div
          initial={false}
          animate={{ opacity: step >= 4 ? 0.28 : step >= 3 ? 0.45 : 1 }}
          transition={{ duration: 0.9, ease: EXPO }}
          className="mt-[3vh] w-full max-w-[640px]"
        >
          <Step at={2} step={step} effect="fade" duration={0.5}>
            <div className="flex items-center justify-center gap-3 font-mono text-[10px] tracking-[0.4em] text-bone/35">
              <span className="h-px w-8 bg-bone/25" />
              ROLL CALL
              <span className="h-px w-8 bg-bone/25" />
            </div>
          </Step>

          <div className="mt-[1.3vh]">
            {ROLL.map((name, i) => {
              const on = step >= 2;
              const d = 0.25 + i * 0.35;
              return (
                <motion.div
                  key={name}
                  initial={false}
                  animate={
                    on
                      ? { opacity: 1, x: 0, filter: "blur(0px)" }
                      : { opacity: 0, x: -32, filter: "blur(6px)" }
                  }
                  transition={{
                    duration: 0.7,
                    delay: on ? d : 0,
                    ease: EXPO,
                  }}
                  className="flex w-full items-center gap-4 border-b border-bone/10 py-[0.32em] md:gap-5"
                >
                  <motion.span
                    initial={false}
                    animate={
                      on
                        ? {
                            scale: 1,
                            opacity: 1,
                            boxShadow: "0 0 16px rgba(254,80,0,0.85)",
                          }
                        : {
                            scale: 0,
                            opacity: 0,
                            boxShadow: "0 0 0px rgba(254,80,0,0)",
                          }
                    }
                    transition={{
                      duration: 0.4,
                      delay: on ? d + 0.18 : 0,
                      ease: EXPO,
                    }}
                    className="h-2 w-2 shrink-0 rounded-full bg-orange"
                  />
                  <span className="w-7 shrink-0 text-left font-mono text-[11px] tracking-[0.25em] text-bone/35">
                    {`0${i + 1}`}
                  </span>
                  <span className="flex-1 whitespace-nowrap text-left font-mono text-[clamp(0.85rem,1.2vw,1.05rem)] tracking-[0.16em] text-bone/90">
                    {name}
                  </span>
                  <motion.span
                    initial={false}
                    animate={on ? { opacity: 1 } : { opacity: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: on ? d + 0.32 : 0,
                      ease: EXPO,
                    }}
                    className="hidden shrink-0 font-mono text-[9px] tracking-[0.3em] text-bone/30 md:block"
                  >
                    PRESENT
                  </motion.span>
                </motion.div>
              );
            })}
          </div>

          {/* 점호 캡션 — 같은 주, 워싱턴과 서울 */}
          <Step at={2} step={step} effect="rise" delay={2.05} className="mt-[1.3vh]">
            <p className="text-balance-k font-mono text-[clamp(0.66rem,0.85vw,0.8rem)] leading-relaxed tracking-[0.06em] text-bone/45">
              같은 주 — 부통령은 빅테크 리더들과 연쇄 비공개 회의.
              <br />
              서울에서는 금융위원회가 주요 금융사를 긴급 소집했다.
            </p>
          </Step>
        </motion.div>

        {/* STEP 3 — 비트: 소거되는 가설들 */}
        <motion.div
          initial={false}
          animate={{ opacity: step >= 4 ? 0.7 : 1 }}
          transition={{ duration: 0.9, ease: EXPO }}
          className="mt-[3vh]"
        >
          <Step at={3} step={step} effect="rise">
            <p className="text-balance-k font-display text-[clamp(1.45rem,2.7vw,2.5rem)] font-bold leading-[1.32] text-bone">
              이들을 한자리에 모은 것은 —
              <br />
              <Strike show={step >= 3} delay={0.95}>
                전쟁도,
              </Strike>{" "}
              <Strike show={step >= 3} delay={1.25}>
                금리도,
              </Strike>{" "}
              <Strike show={step >= 3} delay={1.55}>
                위기도
              </Strike>{" "}
              아니었다.
            </p>
          </Step>
        </motion.div>

        {/* STEP 4 — 펀치 */}
        <div className="relative mt-[3vh]">
          {/* 펀치 배후 글로우 — 문장이 어둠을 달군다 */}
          <motion.div
            aria-hidden
            initial={false}
            animate={{ opacity: step >= 4 ? 1 : 0 }}
            transition={{ duration: 1.3, ease: EXPO }}
            className="absolute left-1/2 top-1/2 h-[280%] w-[150%] -translate-x-1/2 -translate-y-1/2"
            style={{
              background:
                "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(254,80,0,0.28), rgba(254,80,0,0.08) 50%, transparent 75%)",
            }}
          />
          <motion.h2
            initial={false}
            animate={{ scale: step >= 4 ? 1 : 0.94 }}
            transition={{ duration: 1.1, ease: EXPO }}
            className="relative whitespace-nowrap font-display text-[clamp(3.2rem,8.2vw,9.6rem)] font-black leading-[1.08] tracking-[-0.02em] text-flame"
          >
            <TextSplit
              text="AI 모델, 단 하나였다."
              per="char"
              show={step >= 4}
              delay={0.15}
              stagger={0.055}
              duration={0.95}
            />
          </motion.h2>
        </div>
      </div>
    </section>
  );
}
