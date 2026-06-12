"use client";

import { motion } from "framer-motion";
import type { SlideProps } from "@/components/deck/types";
import Step from "@/components/ui/Step";
import Polaroid from "@/components/ui/Polaroid";
import Particles from "@/components/ui/Particles";
import Grain from "@/components/ui/Grain";
import TextSplit from "@/components/ui/TextSplit";

const EXPO = [0.16, 1, 0.3, 1] as const;

type Exhibit = {
  src: string;
  caption: string;
  tag: string;
  rotate: number;
  mt: number;
  delay: number;
};

/** 증거물 5점 — 법정 제출 순서 (EXHIBIT A–E) */
const EXHIBITS: readonly Exhibit[] = [
  { src: "/assets/reward-house.jpg", caption: "별장", tag: "EXHIBIT A", rotate: -5, mt: 30, delay: 0 },
  { src: "/assets/reward-boat.jpg", caption: "보트", tag: "EXHIBIT B", rotate: 3.5, mt: 0, delay: 0.12 },
  { src: "/assets/reward-harley.jpg", caption: "할리데이비슨", tag: "EXHIBIT C", rotate: -2.5, mt: 48, delay: 0.24 },
  { src: "/assets/reward-golf.jpg", caption: "홀인원", tag: "EXHIBIT D", rotate: 4.5, mt: 10, delay: 0.36 },
  { src: "/assets/mansion-1.jpg", caption: "집", tag: "EXHIBIT E", rotate: -3.5, mt: 36, delay: 0.48 },
];

/**
 * S17 — 증거들 (가벼운 호흡). 라이트 복귀, 위트 있는 빠른 몽타주.
 * STEP 0: 리드 "믿기지 않으신다면 — 증거를 제출하겠습니다." (센터, 모노 EXHIBIT A–E)
 * STEP 1: 리드가 상단으로 물러나고 — 증거물 폴라로이드 5장이 책상 위에 stagger 낙하
 * STEP 2: 펀치 "노점의 장사꾼이 여기까지 온 방법 — 그 비밀을 지금부터 공개합니다." + 오렌지 밑줄
 */
export default function S17_Proof({ step }: SlideProps) {
  return (
    <section
      data-scene="s17"
      className="relative h-full w-full overflow-hidden bg-paper"
    >
      {/* ── 배경 레이어 ───────────────────────────────────────── */}
      <Particles mode="dust" color="#d04a02" density={260} opacity={0.38} />
      {/* 상단 웜 라디얼 — 다크 씬(S16)에서 빠져나온 안도감 */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-[-30vh] h-[65vh]"
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 50% 0%, rgba(208,74,2,0.08), rgba(208,74,2,0.025) 50%, transparent 72%)",
        }}
      />
      {/* 원장(ledger) 가로 괘선 — 회계 종이의 질감 */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0 55px, #1a1610 55px 56px)",
        }}
      />
      {/* 원장 세로 마진 이중선 — 장부의 왼쪽 귀퉁이 */}
      <div aria-hidden className="absolute inset-y-0 left-[7.5vw] w-px bg-orange/15" />
      <div aria-hidden className="absolute inset-y-0 left-[7.5vw] ml-[7px] w-px bg-orange/[0.08]" />

      {/* 거대 워터마크 — PROOF (증거가 깔리면 살짝 짙어진다) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        style={{ transform: "rotate(-7deg)" }}
      >
        <motion.div
          initial={false}
          animate={{ opacity: step >= 1 ? 0.05 : 0.028 }}
          transition={{ duration: 1.2, ease: EXPO }}
          className="font-display text-[clamp(9rem,24vw,22rem)] font-black leading-none tracking-[-0.04em] text-ink select-none"
        >
          PROOF
        </motion.div>
      </div>

      {/* ── 콘텐츠 ────────────────────────────────────────────── */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1500px] flex-col items-center px-[5vw] pt-[9vh] pb-[8vh]">
        {/* 리드 블록 — STEP 0 센터 독백 → STEP 1 상단으로 물러남 */}
        <motion.div
          initial={false}
          animate={{
            y: step >= 1 ? "0vh" : "24vh",
            scale: step >= 1 ? 1 : 1.16,
          }}
          transition={{ duration: 1.05, ease: EXPO }}
          style={{ transformOrigin: "50% 0%" }}
          className="flex flex-col items-center"
        >
          {/* 모노 캡션 (마운트 1회 인트로) */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease: EXPO }}
            className="flex items-center gap-3"
          >
            <span className="h-px w-10 bg-ink/30" />
            <span className="font-mono text-[11px] uppercase tracking-[0.45em] text-ink/55 md:text-xs">
              EXHIBIT A–E
            </span>
            <span className="h-px w-10 bg-ink/30" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 34, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.1, delay: 0.35, ease: EXPO }}
            className="text-balance-k mt-[3.2vh] text-center font-display text-[clamp(1.9rem,3.9vw,3.4rem)] font-bold leading-[1.28] text-ink"
          >
            믿기지 않으신다면 — <span className="text-orange">증거</span>를
            제출하겠습니다.
          </motion.h2>
        </motion.div>

        {/* STEP 1 — 증거물 그리드 (폴라로이드 5장, 책상에 던져지듯) */}
        <div className="flex w-full flex-1 items-center justify-center">
          <motion.div
            initial={false}
            animate={{ y: step >= 2 ? -16 : 0 }}
            transition={{ duration: 0.9, ease: EXPO }}
            className="flex w-full flex-col items-center"
          >
            <div className="flex items-start justify-center gap-[2.2vw]">
              {EXHIBITS.map((ex: Exhibit, i: number) => (
                <div key={ex.tag} style={{ marginTop: `${ex.mt}px` }}>
                  {/* 부유 래퍼 — 시차를 둔 float (의사난수 주기) */}
                  <div
                    className="animate-float-y"
                    style={{
                      animationDelay: `${i * 0.85}s`,
                      animationDuration: `${(5.2 + (((i * 37) % 89) / 89) * 1.8).toFixed(2)}s`,
                    }}
                  >
                    <div className="relative">
                      <Polaroid
                        src={ex.src}
                        caption={ex.caption}
                        show={step >= 1}
                        rotate={ex.rotate}
                        delay={ex.delay}
                        className="w-[clamp(150px,13.2vw,225px)]"
                      />
                      {/* 증거물 택 — 폴라로이드가 정착한 뒤 따라붙는다 */}
                      <motion.div
                        initial={false}
                        animate={
                          step >= 1
                            ? { opacity: 1, y: 0, scale: 1 }
                            : { opacity: 0, y: -10, scale: 0.8 }
                        }
                        transition={{
                          duration: 0.5,
                          delay: step >= 1 ? ex.delay + 0.42 : 0,
                          ease: EXPO,
                        }}
                        className="absolute -top-3 left-1/2 z-10 bg-ink px-2.5 py-1 font-mono text-[9px] tracking-[0.3em] text-paper shadow-[0_6px_16px_rgba(26,22,16,0.25)]"
                        style={{ x: "-50%", rotate: ex.rotate * 0.7 }}
                      >
                        {ex.tag}
                      </motion.div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* 제출 완료 모노 마감 */}
            <Step
              at={1}
              step={step}
              effect="fade"
              delay={0.95}
              className="mt-[4.2vh]"
            >
              <div className="font-mono text-[10px] tracking-[0.35em] text-mute uppercase md:text-[11px]">
                SUBMITTED INTO EVIDENCE — 1994 → 2026
              </div>
            </Step>
          </motion.div>
        </div>

        {/* STEP 2 — 펀치 + 오렌지 밑줄 모션 */}
        <Step
          at={2}
          step={step}
          effect="fade"
          duration={0.5}
          className="w-full text-center"
        >
          <p className="text-balance-k font-display text-[clamp(1.3rem,2.3vw,2.1rem)] font-bold leading-snug text-ink-soft">
            <TextSplit
              text="노점의 장사꾼이 여기까지 온 방법 —"
              per="char"
              show={step >= 2}
              stagger={0.03}
            />
          </p>
          <p className="mt-[1.4vh] font-display text-[clamp(1.9rem,4.2vw,3.7rem)] font-black leading-[1.18] tracking-[-0.01em] text-ink">
            <span className="relative inline-block">
              <TextSplit
                text="그 비밀을 지금부터 공개합니다."
                per="char"
                show={step >= 2}
                delay={0.55}
                stagger={0.035}
              />
              {/* 펜으로 그은 오렌지 밑줄 — S01 서명 스트로크의 회수 */}
              {/* viewBox를 납작하게(760×34), 앵커를 -bottom-[0.7em]로 내려
                  스트로크 전체가 글리프 블록 아래에 깔리도록 — 취소선 오독 방지 */}
              <svg
                viewBox="0 0 760 34"
                className="pointer-events-none absolute -bottom-[0.7em] left-[-3%] w-[106%]"
                fill="none"
                aria-hidden
              >
                <motion.path
                  d="M12 20 C 150 27, 280 9, 420 16 C 540 24, 650 20, 748 11"
                  stroke="#d04a02"
                  strokeWidth="6"
                  strokeLinecap="round"
                  initial={false}
                  animate={{
                    pathLength: step >= 2 ? 1 : 0,
                    opacity: step >= 2 ? 0.9 : 0,
                  }}
                  transition={{
                    duration: 1.1,
                    delay: step >= 2 ? 1.15 : 0,
                    ease: EXPO,
                  }}
                />
              </svg>
            </span>
          </p>
        </Step>
      </div>

      {/* 우측 마진 세로 캡션 — 아카이브 파일 라벨 */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 1.6 }}
        className="absolute right-7 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] tracking-[0.5em] text-ink/30 md:block"
        style={{ writingMode: "vertical-rl" }}
      >
        EVIDENCE FILE — GL.COMM ARCHIVE, 1994–2026
      </motion.div>

      <Grain opacity={0.045} />
    </section>
  );
}
