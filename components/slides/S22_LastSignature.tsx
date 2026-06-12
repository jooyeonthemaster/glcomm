"use client";

import { motion } from "framer-motion";
import type { SlideProps } from "@/components/deck/types";
import Step from "@/components/ui/Step";
import TextSplit from "@/components/ui/TextSplit";
import Kicker from "@/components/ui/Kicker";
import Particles from "@/components/ui/Particles";
import Grain from "@/components/ui/Grain";

const EXPO = [0.16, 1, 0.3, 1] as const;

/** S02 의 서명 곡선 — 수미상관. 같은 손, 이번엔 오렌지 잉크. */
const SIG_MAIN =
  "M14 80 C 30 34, 52 22, 62 42 C 72 62, 46 82, 72 80 C 102 78, 104 36, 130 34 C 158 32, 146 76, 178 70 C 208 64, 210 38, 238 40 C 264 42, 270 58, 296 50 C 312 45, 320 40, 330 36";
const SIG_UNDER = "M92 94 C 150 102, 224 96, 296 84";
/** S01 히어로의 펜 스트로크 — 최종 선언 아래에서 한 번 더 그어진다. */
const SIG_FINALE =
  "M14 96 C 120 118, 196 52, 282 74 C 350 91, 354 118, 420 96 C 472 79, 514 88, 548 70";

const CHAIN = [
  { id: "01", text: "서명은 — 책임이고," },
  { id: "02", text: "책임은 — 신뢰이고," },
  { id: "03", text: "신뢰는 — 관계에서 옵니다." },
] as const;

/**
 * S22 — 마지막 서명 (회수). S02 문서의 재등장, 수미상관.
 * STEP 0: 내러티브 — AI는 쓸 수 있다, 어쩌면 당신보다 잘 (마운트 자동)
 * STEP 1: 감사보고서 재등장 + 비트 — 서명란에 오렌지 펜 스트로크
 * STEP 2: 연쇄 — 서명 → 책임 → 신뢰 → 관계 (한 줄씩)
 * STEP 3: 성공의 KEY — 오렌지 보더 카드 (30년의 결론)
 * STEP 4: 최종 선언 — 발표 최대 타이포 + 오렌지 새벽빛
 */
export default function S22_LastSignature({ step }: SlideProps) {
  const docIn = step >= 1; // 문서 재등장 + 오렌지 서명
  const chainIn = step >= 2; // 연쇄
  const finale = step >= 4; // 최종 선언 — 모든 것이 물러난다

  return (
    <section
      data-scene="s22"
      className="relative h-full w-full overflow-hidden bg-paper"
    >
      {/* ── 배경 레이어 ─────────────────────────────────────── */}
      <Particles mode="dust" color="#d04a02" density={260} opacity={0.35} />

      {/* 원장 괘선 — S02 와 같은 종이 */}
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
      {/* 중앙 라디얼 — 잉크의 온기 */}
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[85vh] w-[66vw] -translate-x-1/2 -translate-y-1/2"
        style={{ background: "radial-gradient(ellipse 50% 45% at 50% 50%, rgba(208,74,2,0.06), transparent 70%)" }}
      />

      {/* 거대 서명 워터마크 — 문서가 돌아오는 순간, 종이 깊은 곳에서도 그어진다 */}
      <svg
        viewBox="0 0 340 110"
        className="pointer-events-none absolute bottom-[7vh] left-[-7vw] w-[56vw] rotate-[-5deg]"
        fill="none"
        aria-hidden
      >
        <motion.path
          d={SIG_MAIN}
          stroke="#1A1610" strokeWidth="2" strokeLinecap="round"
          initial={false}
          animate={{ pathLength: docIn ? 1 : 0, opacity: docIn ? 0.055 : 0 }}
          transition={{ duration: 2, delay: docIn ? 0.5 : 0, ease: EXPO }}
        />
      </svg>

      {/* ── 무대 레이어 (STEP 4 에서 물러난다) ───────────────── */}
      <motion.div
        initial={false}
        animate={
          finale
            ? { opacity: 0.05, scale: 0.985, filter: "blur(7px)" }
            : { opacity: 1, scale: 1, filter: "blur(0px)" }
        }
        transition={{ duration: 1.25, ease: EXPO }}
        className="relative z-10 h-full"
        style={{ pointerEvents: "none" }}
      >
        <div className="mx-auto flex h-full max-w-[1500px] flex-col px-[5vw] pb-[8vh] pt-[8vh]">
          {/* 킥커 (마운트 자동) */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease: EXPO }}
          >
            <Kicker tone="ink">FINALE — THE LAST SIGNATURE</Kicker>
          </motion.div>

          <div className="flex flex-1 items-center gap-[5vw]">
            {/* ── 좌측: 감사보고서 문서 — S02 의 그 카드 (STEP 1 재등장) ── */}
            <div className="relative hidden w-[clamp(300px,24vw,400px)] shrink-0 md:block">
              {/* 재등장 글로우 */}
              <motion.div
                aria-hidden
                initial={false}
                animate={{ opacity: docIn ? 1 : 0 }}
                transition={{ duration: 1.6, delay: docIn ? 0.5 : 0, ease: EXPO }}
                className="absolute -inset-[14%] rounded-full bg-orange/10 blur-3xl"
              />
              <motion.div
                initial={false}
                animate={
                  docIn
                    ? { opacity: 1, y: 0, rotate: -1.4, scale: 1, filter: "blur(0px)" }
                    : { opacity: 0, y: -68, rotate: 1.2, scale: 1.05, filter: "blur(10px)" }
                }
                transition={{ duration: 1.2, ease: EXPO }}
                className="relative"
              >
                <div className="relative flex aspect-[210/285] w-full flex-col overflow-hidden rounded-[3px] border border-ink/10 bg-cream p-7 shadow-[0_38px_90px_-24px_rgba(26,22,16,0.35),0_10px_26px_-14px_rgba(26,22,16,0.2)] md:p-8">
                  {/* 접힌 모서리 */}
                  <div
                    aria-hidden
                    className="absolute right-0 top-0 border-l-[22px] border-t-[22px] border-l-transparent border-t-sand"
                  />

                  {/* 문서 헤더 — S02 와 동일한 페이지 */}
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
                        const w = i === 6 ? 34 : 62 + (((i * 37) % 89) / 89) * 34;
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

                  {/* 서명란 — 이번엔 오렌지 잉크 */}
                  <div className="relative mt-auto">
                    <motion.div
                      aria-hidden
                      initial={false}
                      animate={{ opacity: docIn ? 1 : 0 }}
                      transition={{ duration: 1, delay: docIn ? 0.9 : 0, ease: EXPO }}
                      className="absolute -inset-x-6 -top-20 bottom-[-14px] rounded-full bg-orange/15 blur-2xl" />
                    <svg
                      viewBox="0 0 340 110"
                      className="pointer-events-none absolute -top-[4.6rem] left-[4%] w-[78%]"
                      fill="none"
                      aria-hidden
                    >
                      <motion.path
                        d={SIG_MAIN}
                        stroke="#D04A02"
                        strokeWidth="3"
                        strokeLinecap="round"
                        initial={false}
                        animate={{ pathLength: docIn ? 1 : 0, opacity: docIn ? 0.95 : 0 }}
                        transition={{ duration: docIn ? 1.4 : 0.35, delay: docIn ? 0.85 : 0, ease: EXPO }}
                      />
                      <motion.path
                        d={SIG_UNDER}
                        stroke="#D04A02"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        initial={false}
                        animate={{ pathLength: docIn ? 1 : 0, opacity: docIn ? 0.7 : 0 }}
                        transition={{ duration: docIn ? 0.55 : 0.3, delay: docIn ? 2 : 0, ease: EXPO }}
                      />
                      <motion.circle
                        cx="330"
                        cy="36"
                        r="4"
                        fill="#D04A02"
                        initial={false}
                        animate={{ scale: docIn ? 1 : 0, opacity: docIn ? 0.9 : 0 }}
                        transition={{ duration: 0.35, delay: docIn ? 2.2 : 0, ease: EXPO }}
                      />
                    </svg>
                    <div className="relative h-px w-full bg-ink/30" />
                    <div className="relative mt-2 flex items-baseline justify-between font-mono text-[9px] tracking-[0.3em]">
                      <motion.span
                        initial={false}
                        animate={{ color: docIn ? "rgba(208,74,2,0.9)" : "rgba(26,22,16,0.5)" }}
                        transition={{ duration: 0.8, ease: EXPO }}
                      >
                        서명
                      </motion.span>
                      <span className="text-ink/40">2026. 06.</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* ── 우측: 내러티브 칼럼 ───────────────────────── */}
            <div className="flex max-w-[760px] flex-1 flex-col justify-center">
              {/* STEP 0 — 내러티브 (마운트 자동, STEP 2 부터 음소거) */}
              <motion.div
                initial={false}
                animate={{ opacity: chainIn ? 0.4 : 1 }}
                transition={{ duration: 0.9, ease: EXPO }}
              >
                <h2 className="font-display text-[clamp(1.5rem,2.5vw,2.3rem)] font-bold leading-[1.55] text-ink">
                  <span className="block">
                    <TextSplit text="AI는 분석할 수 있습니다." per="char" delay={0.4} stagger={0.035} />
                  </span>
                  <span className="block">
                    <TextSplit text="보고서를 쓸 수 있습니다." per="char" delay={0.85} stagger={0.035} />
                  </span>
                </h2>
                <motion.p
                  initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 1.1, delay: 1.5, ease: EXPO }}
                  className="mt-[1.6vh] font-display text-[clamp(1.2rem,2vw,1.8rem)] font-bold leading-snug text-ink-soft"
                >
                  — 어쩌면, 당신보다 빠르고 정확하게.
                </motion.p>
              </motion.div>

              {/* STEP 1 — 비트: 영원히 사람의 몫 */}
              <Step at={1} step={step} effect="rise" delay={0.25} className="mt-[4.5vh]">
                <p className="text-balance-k font-display text-[clamp(1.45rem,2.45vw,2.25rem)] font-bold leading-[1.45] text-ink">
                  그러나 감사의견의 마지막 줄 —
                  <br />그 서명은,{" "}
                  <span className="text-orange">영원히 사람의 몫</span>입니다.
                </p>
              </Step>

              {/* STEP 2 — 연쇄: 서명 → 책임 → 신뢰 → 관계 */}
              <div className="relative mt-[4.5vh] pl-7">
                {/* 연쇄를 잇는 수직선 — 위에서 아래로 */}
                <motion.div
                  aria-hidden
                  initial={false}
                  animate={{ scaleY: chainIn ? 1 : 0, opacity: chainIn ? 1 : 0 }}
                  transition={{ duration: 1.3, delay: chainIn ? 0.15 : 0, ease: EXPO }}
                  className="absolute bottom-1 left-0 top-1 w-px origin-top bg-ink/25" />
                <div className="space-y-[1.7vh]">
                  {CHAIN.map((row, i: number) => (
                    <Step key={row.id} at={2} step={step} effect="left" delay={i * 0.38}>
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-[10px] tracking-[0.3em] text-mute">
                          {row.id}
                        </span>
                        <p
                          className={`font-display text-[clamp(1.2rem,2vw,1.85rem)] font-bold leading-snug ${
                            i === CHAIN.length - 1 ? "text-ink" : "text-ink-soft"
                          }`}
                        >
                          {row.text}
                        </p>
                      </div>
                    </Step>
                  ))}
                </div>
              </div>

              {/* STEP 3 — 성공의 KEY (오렌지 보더 카드) */}
              <Step at={3} step={step} effect="scale" className="mt-[4.5vh]">
                <div className="relative max-w-[640px] rounded-[3px] border border-orange/60 bg-cream px-7 py-6 shadow-[0_24px_60px_-22px_rgba(208,74,2,0.3),0_8px_22px_-12px_rgba(26,22,16,0.16)]">
                  {/* 카드 좌상단 코너 마크 */}
                  <div aria-hidden className="absolute left-0 top-0 h-3 w-px bg-orange" />
                  <div aria-hidden className="absolute left-0 top-0 h-px w-3 bg-orange" />
                  <div className="font-mono text-[10px] tracking-[0.35em] text-orange/85 md:text-[11px]">
                    SUCCESS KEY — 조중규, 30년의 결론
                  </div>
                  <p className="mt-3 text-balance-k font-display text-[clamp(1.25rem,2.1vw,1.95rem)] font-bold leading-[1.4] text-ink">
                    타인에 대한 이해를 바탕으로 —
                    <br />
                    <span className="text-orange">관계를 형성하고, 유지하라.</span>
                  </p>
                </div>
              </Step>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ── STEP 4 — 최종 선언 오버레이 ─────────────────────── */}
      <div className="pointer-events-none absolute inset-0 z-20" aria-hidden={!finale}>
        {/* 종이 워시 — 무대를 지운다 */}
        <motion.div
          aria-hidden
          initial={false}
          animate={{ opacity: finale ? 0.82 : 0 }}
          transition={{ duration: 1.2, ease: EXPO }}
          className="absolute inset-0 bg-paper" />
        {/* 오렌지 새벽빛 — 하단에서 차오른다 */}
        <motion.div
          aria-hidden
          initial={false}
          animate={{ opacity: finale ? 1 : 0, y: finale ? "0vh" : "34vh" }}
          transition={{ duration: 2.4, delay: finale ? 0.25 : 0, ease: EXPO }}
          className="absolute inset-x-0 bottom-[-20vh] h-[90vh]"
          style={{
            background:
              "radial-gradient(ellipse 80% 62% at 50% 100%, rgba(254,80,0,0.45), rgba(208,74,2,0.18) 46%, transparent 100%)",
          }}
        />
        {/* 지평선의 미광 */}
        <motion.div
          aria-hidden
          initial={false}
          animate={{ opacity: finale ? 0.5 : 0, scaleX: finale ? 1 : 0.3 }}
          transition={{ duration: 2, delay: finale ? 0.8 : 0, ease: EXPO }}
          className="absolute inset-x-[14vw] bottom-[9vh] h-px bg-gradient-to-r from-transparent via-orange/80 to-transparent" />

        <div className="relative flex h-full flex-col items-center justify-center px-[5vw] pb-[8vh] text-center">
          <h2 className="font-display font-black leading-[1.08] tracking-[-0.02em] text-ink">
            <span className="block text-[clamp(3rem,8.6vw,8.6rem)]">
              <TextSplit text="당신의 서명을," per="char" show={finale} delay={0.18} stagger={0.035} />
            </span>
            <span className="mt-[1vh] block text-[clamp(3rem,8.6vw,8.6rem)]">
              <TextSplit text="대체 불가능하게" per="char" show={finale} delay={0.55} stagger={0.035} />
            </span>
            <span className="relative mt-[1vh] inline-block text-[clamp(3rem,8.6vw,8.6rem)]">
              <TextSplit text="만드십시오." per="char" show={finale} delay={0.9} stagger={0.04} />
              {/* 마지막 펜 스트로크 — S01 의 곡선이 돌아와 선언에 서명한다 */}
              <svg
                viewBox="0 0 560 140"
                className="pointer-events-none absolute -bottom-[0.34em] left-[-10%] w-[120%]"
                fill="none"
                aria-hidden
              >
                <motion.path
                  d={SIG_FINALE}
                  stroke="#D04A02"
                  strokeWidth="5"
                  strokeLinecap="round"
                  initial={false}
                  animate={{ pathLength: finale ? 1 : 0, opacity: finale ? 0.9 : 0 }}
                  transition={{ duration: finale ? 1.2 : 0.35, delay: finale ? 1.45 : 0, ease: EXPO }}
                />
                <motion.circle
                  cx="548" cy="70" r="6" fill="#D04A02"
                  initial={false}
                  animate={{ scale: finale ? 1 : 0, opacity: finale ? 0.9 : 0 }}
                  transition={{ duration: 0.4, delay: finale ? 2.35 : 0, ease: EXPO }}
                />
              </svg>
            </span>
          </h2>

          {/* 모노 캡션 마감 */}
          <motion.div
            initial={false}
            animate={{ opacity: finale ? 1 : 0, y: finale ? 0 : 14 }}
            transition={{ duration: 1.1, delay: finale ? 1.65 : 0, ease: EXPO }}
            className="mt-[6vh] font-mono text-[10px] tracking-[0.45em] text-ink/45 md:text-[11px]"
          >
            EVERY STORY RETURNS TO ONE LINE
          </motion.div>
        </div>
      </div>

      {/* 우측 마진 세로 캡션 */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 2 }}
        className="absolute right-7 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] tracking-[0.5em] text-ink/30 md:block"
        style={{ writingMode: "vertical-rl" }}
      >
        THE SIGNATURE RETURNS — FINALE
      </motion.div>

      <Grain opacity={0.045} />
    </section>
  );
}
