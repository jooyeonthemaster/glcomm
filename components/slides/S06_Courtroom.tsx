"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import type { SlideProps } from "@/components/deck/types";
import Step from "@/components/ui/Step";
import TextSplit from "@/components/ui/TextSplit";
import Kicker from "@/components/ui/Kicker";
import Particles from "@/components/ui/Particles";
import Grain from "@/components/ui/Grain";

const EXPO = [0.16, 1, 0.3, 1] as const;

/** 배경 워터마크 — 흐릿한 판결문 모노 텍스트 (장식 레이어) */
const VERDICT_LINES: string[] = [
  "서 울 중 앙 지 방 법 원",
  "판          결",
  "사    건   2026가단OOOOO   약정금",
  "           2026고단OOOO    무고 등",
  "원    고   김OO (소송대리인 없음 — 본인 소송수행)",
  "피    고   박OO 외 1",
  "변론종결   2026. 04. 17.",
  "판결선고   2026. 05. 08.",
  "주          문",
  "1.  원고의 청구를 모두 기각한다.",
  "2.  소송비용은 원고가 부담한다.",
  "이          유",
  "1.  기초사실 — 갑 제1호증, 을 제3호증의 각 기재에 의하면",
  "    의견서에 기재된 녹취 일자는 사실과 다르고,",
  "    위 계약서에는 수임인의 서명이 누락되어 있는 사실이",
  "    인정된다. 그렇다면 이 사건 청구는 이유 없으므로",
  "    주문과 같이 판결한다.",
];

/** 판결 도장 — STEP 5 연타용 (delay 제어를 위해 Stamp 대신 Step 직결) */
function VerdictStamp({
  at,
  step,
  delay,
  tone,
  sub,
  children,
}: {
  at: number;
  step: number;
  delay: number;
  tone: "ink" | "orange";
  sub: string;
  children: ReactNode;
}) {
  const color =
    tone === "orange" ? "border-orange text-orange" : "border-ink text-ink";
  return (
    <Step at={at} step={step} effect="stamp" delay={delay}>
      <div className="inline-flex flex-col items-center gap-2.5">
        <span
          className={`inline-block border-[5px] md:border-[6px] ${color} px-[0.5em] py-[0.18em] font-display font-black leading-none tracking-tight text-[clamp(1.45rem,2.7vw,2.4rem)]`}
          style={{ borderRadius: "0.08em" }}
        >
          {children}
        </span>
        <span
          className={`font-mono text-[9px] md:text-[10px] tracking-[0.32em] uppercase ${tone === "orange" ? "text-orange/70" : "text-ink/50"}`}
        >
          {sub}
        </span>
      </div>
    </Step>
  );
}

/**
 * S06 — 변호사를 이긴 보통 사람 (다크→종이 컷백, 신문 1면 에디토리얼)
 * STEP 0: 킥커 + 헤드라인 (자동)
 * STEP 1~3: 우측 사건 타임라인 점호
 * STEP 4: AI가 찾아낸 것 — 카드 2장
 * STEP 5: 판결 스탬프 연타
 * STEP 6: 펀치 — 지면 전체가 가라앉고 단독 비트
 */
export default function S06_Courtroom({ step }: SlideProps) {
  const timelineProgress = step >= 3 ? 1 : step >= 2 ? 0.66 : step >= 1 ? 0.33 : 0;

  return (
    <section
      data-scene="s06"
      className="relative h-full w-full overflow-hidden bg-paper"
    >
      {/* ── 배경 레이어 ─────────────────────────────── */}
      <Particles mode="dust" color="#d04a02" density={220} opacity={0.3} />
      {/* 상단 좌측 — 종이에 비치는 아침빛 라디얼 */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 62% 46% at 16% 0%, rgba(208,74,2,0.07), transparent 62%)",
        }}
      />
      {/* 원장 괘선 — 회계의 질감 */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0 47px, #1a1610 47px 48px)",
        }}
      />
      {/* 판결문 워터마크 */}
      <div
        aria-hidden
        className="absolute left-1/2 top-[9vh] w-[46vw] -translate-x-[14%] rotate-[-1.5deg] select-none whitespace-pre font-mono text-[11px] leading-[2.1] tracking-[0.08em] text-ink opacity-[0.05]"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, black 20%, transparent 92%)",
          maskImage: "linear-gradient(to bottom, black 20%, transparent 92%)",
        }}
      >
        {VERDICT_LINES.map((line: string, i: number) => (
          <div key={i}>{line}</div>
        ))}
      </div>
      {/* 지면 번호 폴리오 */}
      <div
        aria-hidden
        className="absolute bottom-[9vh] left-[2.5vw] select-none font-display text-[24vh] font-black leading-none text-ink/[0.035]"
      >
        06
      </div>
      {/* 좌측 마진 세로 캡션 */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 1.6 }}
        className="absolute left-6 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] tracking-[0.5em] text-ink/25 md:block"
        style={{ writingMode: "vertical-rl" }}
      >
        AN ORDINARY MAN BEAT THE LAWYER — YTN · 2026. 05
      </motion.div>

      {/* ── 지면(콘텐츠) — STEP 6에서 가라앉는다 ───────── */}
      <motion.div
        initial={false}
        animate={
          step >= 6
            ? { opacity: 0.07, filter: "blur(7px)", scale: 0.985 }
            : { opacity: 1, filter: "blur(0px)", scale: 1 }
        }
        transition={{ duration: 0.9, ease: EXPO }}
        className="relative z-10 mx-auto flex h-full max-w-[1500px] flex-col px-[5vw] pb-[8vh] pt-[6.5vh]"
      >
        {/* 마스트헤드 */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: EXPO }}
        >
          <div className="flex items-end justify-between gap-6">
            <Kicker tone="ink">ACT 1 — 법정에서 온 뉴스 · YTN 2026. 05</Kicker>
            <div className="hidden font-mono text-[10px] tracking-[0.3em] text-ink/40 uppercase md:block">
              NO.06 — COURTROOM EDITION
            </div>
          </div>
          {/* 신문 더블 룰 */}
          <div className="mt-4 border-b border-ink/30" />
          <div className="mt-[3px] h-px w-full bg-ink/15" />
        </motion.div>

        {/* 본문 그리드 — 좌: 헤드라인+증거+판결 / 우: 사건 일지 */}
        <div className="mt-[4.5vh] grid min-h-0 flex-1 grid-cols-12 gap-x-[3vw]">
          {/* ◀ 좌측 칼럼 */}
          <div className="col-span-12 lg:col-span-7">
            {/* STEP 0 — 헤드라인 */}
            <h2 className="font-display font-black leading-[1.07] tracking-[-0.02em] text-ink">
              <div className="text-[clamp(2.6rem,5.6vw,5.4rem)]">
                <TextSplit text="변호사를 이긴," per="char" delay={0.4} stagger={0.05} />
              </div>
              <div className="text-[clamp(2.6rem,5.6vw,5.4rem)]">
                <TextSplit text="보통 사람." per="char" delay={0.8} stagger={0.06} />
              </div>
            </h2>

            {/* STEP 4 — AI가 찾아낸 것 (카드 2장) */}
            <Step at={4} step={step} effect="rise" className="mt-[4.5vh]">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-orange/60" />
                <span className="font-mono text-[10px] tracking-[0.35em] text-ink/50 uppercase">
                  AI가 찾아낸 것 — THE DISCOVERY
                </span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-[1.4vw]">
                <Step at={4} step={step} effect="rise" delay={0.08}>
                  <div className="h-full rotate-[-0.6deg] border border-orange/50 bg-cream p-5 shadow-[0_2px_14px_rgba(26,22,16,0.06)]">
                    <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.3em] text-orange/80 uppercase">
                      <span>EXHIBIT A</span>
                      <span className="text-ink/35">FOUND BY AI</span>
                    </div>
                    <div className="mt-3 font-display text-[clamp(1.3rem,1.9vw,1.7rem)] font-bold leading-snug text-ink">
                      녹취록의 날짜 오류
                    </div>
                    <p className="mt-2 font-mono text-[clamp(1.05rem,1.7vw,1.5rem)] leading-relaxed text-ink-soft">
                      상대 변호사 의견서에서.
                    </p>
                  </div>
                </Step>
                <Step at={4} step={step} effect="rise" delay={0.26}>
                  <div className="h-full rotate-[0.7deg] border border-orange/50 bg-cream p-5 shadow-[0_2px_14px_rgba(26,22,16,0.06)]">
                    <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.3em] text-orange/80 uppercase">
                      <span>EXHIBIT B</span>
                      <span className="text-ink/35">FOUND BY AI</span>
                    </div>
                    <div className="mt-3 font-display text-[clamp(1.3rem,1.9vw,1.7rem)] font-bold leading-snug text-ink">
                      계약서의 서명 누락
                    </div>
                    <p className="mt-2 font-mono text-[clamp(1.05rem,1.7vw,1.5rem)] leading-relaxed text-ink-soft">
                      법률가도 놓친 실수를.
                    </p>
                  </div>
                </Step>
              </div>
            </Step>

            {/* STEP 5 — 판결 스탬프 연타 */}
            <div className="mt-[3.5vh] flex items-start gap-[2.5vw]">
              <div className="rotate-[-3deg]">
                <VerdictStamp at={5} step={step} delay={0} tone="ink" sub="CRIMINAL — NO CHARGES">
                  형사 — 혐의없음
                </VerdictStamp>
              </div>
              <div className="translate-y-[10px] rotate-[2.2deg]">
                <VerdictStamp at={5} step={step} delay={0.24} tone="orange" sub="CIVIL — FINAL WIN">
                  민사 — 최종 승소
                </VerdictStamp>
              </div>
            </div>
          </div>

          {/* ▶ 우측 칼럼 — 사건 일지 */}
          <div className="col-span-12 mt-[3vh] lg:col-span-5 lg:mt-0 lg:border-l lg:border-ink/10 lg:pl-[2.6vw]">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.1, ease: EXPO }}
              className="font-mono text-[10px] tracking-[0.35em] text-ink/45 uppercase"
            >
              CASE FILE — TIMELINE
            </motion.div>

            <div className="relative mt-[2.5vh]">
              {/* 타임라인 수직선 + 진행 라인 */}
              <div className="absolute bottom-1 left-[5px] top-1 w-px bg-ink/15" />
              <motion.div
                initial={false}
                animate={{ scaleY: timelineProgress }}
                transition={{ duration: 0.9, ease: EXPO }}
                className="absolute bottom-1 left-[5px] top-1 w-px origin-top bg-orange/60"
              />

              <div className="space-y-[3vh]">
                {/* STEP 1 — 비트 1 */}
                <Step at={1} step={step} effect="rise" className="relative pl-8">
                  <motion.span
                    initial={false}
                    animate={
                      step >= 1
                        ? { backgroundColor: "#D04A02", borderColor: "#D04A02", scale: 1 }
                        : { backgroundColor: "rgba(247,243,234,1)", borderColor: "rgba(26,22,16,0.35)", scale: 0.8 }
                    }
                    transition={{ duration: 0.5, ease: EXPO }}
                    className="absolute left-0 top-[5px] h-[11px] w-[11px] border"
                  />
                  <div className="border border-ink/10 bg-cream/80 p-4 shadow-[0_1px_8px_rgba(26,22,16,0.04)]">
                    <div className="font-mono text-[9px] tracking-[0.3em] text-ink/40 uppercase">
                      01 — DISMISSED
                    </div>
                    <div className="mt-2 font-display text-[clamp(1.3rem,1.9vw,1.7rem)] font-bold leading-snug text-ink">
                      변호사와의 분쟁 — 해임.
                    </div>
                    <p className="mt-2 font-mono text-[clamp(1.05rem,1.7vw,1.5rem)] leading-relaxed text-ink-soft">
                      돌아온 것: 소송 두 건. 미지급 수임료 청구 — 그리고 형사 고소.
                    </p>
                  </div>
                </Step>

                {/* STEP 2 — 비트 2 */}
                <Step at={2} step={step} effect="rise" className="relative pl-8">
                  <motion.span
                    initial={false}
                    animate={
                      step >= 2
                        ? { backgroundColor: "#D04A02", borderColor: "#D04A02", scale: 1 }
                        : { backgroundColor: "rgba(247,243,234,1)", borderColor: "rgba(26,22,16,0.35)", scale: 0.8 }
                    }
                    transition={{ duration: 0.5, ease: EXPO }}
                    className="absolute left-0 top-[5px] h-[11px] w-[11px] border"
                  />
                  <div className="border border-ink/10 bg-cream/80 p-4 shadow-[0_1px_8px_rgba(26,22,16,0.04)]">
                    <div className="font-mono text-[9px] tracking-[0.3em] text-ink/40 uppercase">
                      02 — REFUSED, TWICE
                    </div>
                    <div className="mt-2 font-display text-[clamp(1.3rem,1.9vw,1.7rem)] font-bold leading-snug text-ink">
                      {'"같은 변호사를 상대하기는 부담스럽다."'}
                    </div>
                    <p className="mt-2 font-mono text-[clamp(1.05rem,1.7vw,1.5rem)] leading-relaxed text-ink-soft">
                      — 변호사 선임, 두 번 거절당하다.
                    </p>
                  </div>
                </Step>

                {/* STEP 3 — 비트 3 (세리프, 강조) */}
                <Step at={3} step={step} effect="scale" className="relative pl-8">
                  <motion.span
                    initial={false}
                    animate={
                      step >= 3
                        ? { backgroundColor: "#D04A02", borderColor: "#D04A02", scale: 1 }
                        : { backgroundColor: "rgba(247,243,234,1)", borderColor: "rgba(26,22,16,0.35)", scale: 0.8 }
                    }
                    transition={{ duration: 0.5, ease: EXPO }}
                    className="absolute left-0 top-[8px] h-[11px] w-[11px] border"
                  />
                  <div className="font-mono text-[9px] tracking-[0.3em] text-ink/40 uppercase">
                    03 — PRO SE, WITH AI
                  </div>
                  <div className="text-balance-k mt-2 font-display text-[clamp(1.5rem,2.3vw,2rem)] font-black leading-[1.3] text-ink">
                    그는 — AI와 단둘이 법정에 섰다.
                  </div>
                </Step>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ── STEP 6 — 펀치 오버레이 (단독 비트) ────────── */}
      <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-[6vw] pb-[8vh] text-center">
        {/* 펀치 뒤 오렌지 라디얼 */}
        <motion.div
          aria-hidden
          initial={false}
          animate={{ opacity: step >= 6 ? 1 : 0 }}
          transition={{ duration: 1.2, ease: EXPO }}
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 55% 42% at 50% 52%, rgba(208,74,2,0.1), transparent 68%)",
          }}
        />
        <Step at={6} step={step} effect="blur" duration={1.2} delay={0.3} className="relative">
          <p className="text-balance-k font-display text-[clamp(2.2rem,4.8vw,4.4rem)] font-black leading-[1.22] tracking-[-0.01em] text-ink">
            날짜의 오류와,{" "}
            <span className="relative inline-block whitespace-nowrap">
              서명의 누락을
              <svg
                viewBox="0 0 320 26"
                className="pointer-events-none absolute -bottom-[0.16em] left-[-3%] w-[106%]"
                fill="none"
                aria-hidden
              >
                <motion.path
                  d="M6 16 C 88 23, 178 6, 314 13"
                  stroke="#d04a02"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  initial={false}
                  animate={{
                    pathLength: step >= 6 ? 1 : 0,
                    opacity: step >= 6 ? 0.9 : 0,
                  }}
                  transition={{ duration: 1, delay: step >= 6 ? 1.2 : 0, ease: EXPO }}
                />
              </svg>
            </span>{" "}
            찾아내는 일.
          </p>
        </Step>
        <Step at={6} step={step} effect="rise" delay={1.05} className="relative mt-[4vh]">
          <p className="text-balance-k font-display text-[clamp(1.5rem,2.8vw,2.6rem)] font-bold leading-snug text-orange">
            — 어디서 많이 들어본 직무 아닙니까.
          </p>
        </Step>
        <Step at={6} step={step} effect="fade" delay={1.8} className="relative mt-[5vh]">
          <div className="flex flex-col items-center gap-3">
            <div className="h-8 w-px bg-ink/25" />
            <div className="font-mono text-[10px] tracking-[0.4em] text-ink/45 uppercase">
              DATE ERRORS · MISSING SIGNATURES — THE AUDITOR&apos;S JOB DESCRIPTION
            </div>
          </div>
        </Step>
      </div>

      <Grain opacity={0.045} />
    </section>
  );
}
