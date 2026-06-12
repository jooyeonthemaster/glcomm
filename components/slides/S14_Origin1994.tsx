"use client";

import { motion } from "framer-motion";
import type { SlideProps } from "@/components/deck/types";
import Step from "@/components/ui/Step";
import TextSplit from "@/components/ui/TextSplit";
import Kicker from "@/components/ui/Kicker";
import Polaroid from "@/components/ui/Polaroid";
import Particles from "@/components/ui/Particles";
import Grain from "@/components/ui/Grain";

const EXPO = [0.16, 1, 0.3, 1] as const;

/** 좌측 내러티브 원장 — 클릭마다 한 줄씩 점호되는 행상 품목들 */
const LINES: { at: number; no: string; text: string }[] = [
  { at: 1, no: "01", text: "한약재를 팔았습니다." },
  { at: 2, no: "02", text: "칼을 갈고, 도장을 팠습니다." },
  {
    at: 3,
    no: "03",
    text: "도자기도, 시계도 — 팔 수 있는 것은 전부 팔았습니다.",
  },
];

/** 우측 책상 — 스텝마다 책상 위로 던져지는 폴라로이드 */
const PHOTOS: {
  src: string;
  caption: string;
  at: number;
  delay: number;
  rotate: number;
  pos: string;
}[] = [
  {
    src: "/assets/vendor-2.jpg",
    caption: "한약재",
    at: 1,
    delay: 0.1,
    rotate: 6,
    pos: "right-[2%] top-[4%] z-20 w-[clamp(160px,13.5vw,250px)]",
  },
  {
    src: "/assets/vendor-4.jpg",
    caption: "칼",
    at: 2,
    delay: 0,
    rotate: -9,
    pos: "left-[1%] top-[40%] z-30 w-[clamp(155px,13vw,240px)]",
  },
  {
    src: "/assets/vendor-3.jpg",
    caption: "도장",
    at: 2,
    delay: 0.18,
    rotate: 8,
    pos: "right-[7%] top-[38%] z-[31] w-[clamp(160px,13.5vw,250px)]",
  },
  {
    src: "/assets/vendor-1.jpg",
    caption: "좌판",
    at: 3,
    delay: 0,
    rotate: 7,
    pos: "left-[5%] top-[0%] z-40 w-[clamp(150px,12.5vw,235px)]",
  },
  {
    src: "/assets/vendor-5.jpg",
    caption: "시계",
    at: 3,
    delay: 0.18,
    rotate: -6,
    pos: "left-[35%] top-[55%] z-[41] w-[clamp(160px,13.5vw,250px)]",
  },
];

/** STEP 4 — 모노 점호 카드의 행 */
const NOTHING: string[] = ["학벌", "자본", "기술"];

/**
 * S14 — 1994, 길 위에서. (ACT 4 오프닝)
 * STEP 0: 킥커 + 리드 + 폴라로이드 1장 (가족)
 * STEP 1~3: 내러티브 점호 + 폴라로이드 스택
 * STEP 4: 모노 체크리스트 — 없음 / 없음 / 없음 (취소선)
 * STEP 5: 펀치 — 손님의 얼굴을 읽는 '눈'
 */
export default function S14_Origin1994({ step }: SlideProps) {
  return (
    <section
      data-scene="s14"
      className="relative h-full w-full overflow-hidden bg-paper"
    >
      {/* ── 배경 레이어 ─────────────────────────────── */}
      <Particles mode="dust" color="#d04a02" density={240} opacity={0.35} />
      {/* 원장 괘선 — 회계 장부의 질감 */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0 45px, #1a1610 45px 46px)",
        }}
      />
      {/* 장부 좌측 마진 — 붉은 세로 괘선 */}
      <div aria-hidden className="absolute inset-y-0 left-[3.5vw] w-px bg-orange/20" />
      {/* 책상 쪽 웜 라디얼 */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 58% 52% at 72% 46%, rgba(208,74,2,0.08), transparent 66%)",
        }}
      />
      {/* 거대 워터마크 — 1994 */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-[12vh] -right-[2vw] select-none font-display font-black leading-none tracking-[-0.05em] text-ink/[0.035]"
        style={{ fontSize: "26vw" }}
      >
        1994
      </div>

      {/* ── 콘텐츠 ─────────────────────────────────── */}
      <div className="relative z-10 mx-auto grid h-full max-w-[1500px] grid-cols-[46fr_54fr] gap-[3vw] px-[5vw] pb-[8vh] pt-[6vh]">
        {/* LEFT — 내러티브 칼럼 */}
        <div className="flex h-full flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease: EXPO }}
          >
            <Kicker tone="ink">ACT 4 — 1994</Kicker>
          </motion.div>

          {/* 리드 (마운트 자동 재생) */}
          <h2 className="text-balance-k mt-[3.5vh] font-display text-[clamp(2rem,4.4vw,4rem)] font-black leading-[1.18] tracking-[-0.01em] text-ink">
            <TextSplit text="서른 해 전, 저는" per="char" delay={0.4} stagger={0.05} />
            <br />
            <TextSplit
              text="길 위에 있었습니다."
              per="char"
              delay={0.85}
              stagger={0.05}
            />
          </h2>

          {/* STEP 1~3 — 점호 리듬의 내러티브 */}
          <div className="mt-[4.5vh] space-y-[1.7vh]">
            {LINES.map((l) => (
              <Step key={l.no} at={l.at} step={step} effect="left">
                <motion.div
                  initial={false}
                  animate={{ opacity: step > l.at ? 0.55 : 1 }}
                  transition={{ duration: 0.7, ease: EXPO }}
                  className="flex items-baseline gap-4"
                >
                  <span className="font-mono text-[11px] tracking-[0.3em] text-orange/80">
                    {l.no}
                  </span>
                  <p className="text-balance-k font-body text-[clamp(1.05rem,1.55vw,1.4rem)] leading-relaxed text-ink-soft">
                    {l.text}
                  </p>
                </motion.div>
              </Step>
            ))}
          </div>

          {/* STEP 4 — 정리 카드: 모노 체크리스트 */}
          <Step at={4} step={step} effect="rise" className="mt-[4vh]">
            <div className="w-full max-w-[460px] border border-ink/12 bg-cream/90 px-7 py-5 shadow-[0_14px_40px_rgba(26,22,16,0.10)]">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.35em] text-mute">
                <span>INVENTORY — 1994</span>
                <span>NO. 0094</span>
              </div>
              <div className="mt-3 space-y-2.5">
                {NOTHING.map((k, i) => (
                  <Step
                    key={k}
                    at={4}
                    step={step}
                    effect="left"
                    delay={0.25 + i * 0.22}
                  >
                    <div className="flex items-center gap-3">
                      {/* 체크박스 — X 가 그려진다 */}
                      <svg
                        viewBox="0 0 18 18"
                        className="h-[15px] w-[15px] shrink-0"
                        fill="none"
                        aria-hidden
                      >
                        <rect
                          x="1"
                          y="1"
                          width="16"
                          height="16"
                          stroke="#1a1610"
                          strokeOpacity="0.35"
                          strokeWidth="1.5"
                        />
                        <motion.path
                          d="M4 4 L14 14 M14 4 L4 14"
                          stroke="#9a917e"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          initial={false}
                          animate={{ pathLength: step >= 4 ? 1 : 0 }}
                          transition={{
                            duration: 0.45,
                            delay: step >= 4 ? 0.5 + i * 0.22 : 0,
                            ease: EXPO,
                          }}
                        />
                      </svg>
                      <span className="relative inline-block font-mono text-[clamp(0.95rem,1.25vw,1.15rem)] tracking-[0.08em] text-ink">
                        {k} — 없음
                        {/* 취소선 */}
                        <motion.span
                          aria-hidden
                          className="absolute left-[-2%] top-[52%] h-[2px] w-[104%] origin-left bg-ink/65"
                          initial={false}
                          animate={{ scaleX: step >= 4 ? 1 : 0 }}
                          transition={{
                            duration: 0.5,
                            delay: step >= 4 ? 0.6 + i * 0.22 : 0,
                            ease: EXPO,
                          }}
                        />
                      </span>
                    </div>
                  </Step>
                ))}
              </div>
            </div>
          </Step>

          {/* STEP 5 — 펀치 */}
          <div className="mt-[4.5vh]">
            <Step at={5} step={step} effect="fade" duration={0.6}>
              <div className="font-mono text-[10px] tracking-[0.4em] text-orange/70">
                THE ONLY ASSET
              </div>
            </Step>
            <div className="text-balance-k mt-[1.6vh] font-display text-[clamp(1.6rem,3.1vw,2.8rem)] font-bold leading-[1.3] text-ink">
              <TextSplit
                text="있던 것은 단 하나 —"
                per="char"
                show={step >= 5}
                delay={0.15}
                stagger={0.04}
              />
              <br />
              <TextSplit
                text="손님의 얼굴을 읽는"
                per="char"
                show={step >= 5}
                delay={0.6}
                stagger={0.04}
              />{" "}
              <span className="relative inline-block text-orange">
                <TextSplit
                  text="눈."
                  per="char"
                  show={step >= 5}
                  delay={1.05}
                  stagger={0.07}
                />
                {/* 펜으로 둘러 그린 동그라미 — 다음 씬들의 복선 */}
                <svg
                  viewBox="0 0 220 120"
                  className="pointer-events-none absolute left-[-32%] top-[-20%] h-[146%] w-[164%]"
                  fill="none"
                  aria-hidden
                >
                  <motion.path
                    d="M118 16 C 168 10, 206 36, 204 60 C 202 90, 152 108, 104 106 C 56 104, 14 86, 16 56 C 18 28, 62 10, 132 18"
                    stroke="#d04a02"
                    strokeWidth="5"
                    strokeLinecap="round"
                    initial={false}
                    animate={{
                      pathLength: step >= 5 ? 1 : 0,
                      opacity: step >= 5 ? 0.85 : 0,
                    }}
                    transition={{
                      duration: 1.1,
                      delay: step >= 5 ? 1.4 : 0,
                      ease: EXPO,
                    }}
                  />
                </svg>
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT — 책상 위 폴라로이드 스택 */}
        <div className="relative h-full">
          {/* 책상 그림자 풀 */}
          <div
            aria-hidden
            className="absolute inset-x-[4%] inset-y-[8%]"
            style={{
              background:
                "radial-gradient(ellipse 60% 55% at 50% 50%, rgba(26,22,16,0.09), transparent 70%)",
            }}
          />
          {/* STEP 5 에서 책상이 한 발 물러난다 — 시선은 문장으로 */}
          <motion.div
            initial={false}
            animate={
              step >= 5
                ? { opacity: 0.55, scale: 0.975, filter: "blur(1.5px)" }
                : { opacity: 1, scale: 1, filter: "blur(0px)" }
            }
            transition={{ duration: 1, ease: EXPO }}
            className="absolute inset-0"
          >
            {/* STEP 0 — 가족 사진 (마운트 1회 낙하 인트로) */}
            <motion.div
              initial={{ opacity: 0, y: -110, scale: 1.14, rotate: -16 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.9, ease: [0.22, 1.1, 0.36, 1] }}
              className="absolute left-[28%] top-[16%] z-10 w-[clamp(200px,16.5vw,310px)]"
            >
              <Polaroid
                src="/assets/origin-1.jpg"
                caption="1994 — 가족"
                show
                rotate={-5}
              />
            </motion.div>

            {PHOTOS.map((p) => (
              <Polaroid
                key={p.src}
                src={p.src}
                caption={p.caption}
                show={step >= p.at}
                rotate={p.rotate}
                delay={p.delay}
                className={`absolute ${p.pos}`}
              />
            ))}
          </motion.div>

          {/* 책상 구석 모노 스크리블 */}
          <motion.div
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 1.8, ease: EXPO }}
            className="absolute bottom-[1%] right-[5%] -rotate-2 font-mono text-[10px] tracking-[0.4em] text-ink/35"
          >
            SEOUL — STREET MARKET
          </motion.div>
        </div>
      </div>

      {/* 좌측 마진 세로 캡션 */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 2 }}
        className="absolute left-7 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] tracking-[0.5em] text-ink/30 md:block"
        style={{ writingMode: "vertical-rl" }}
      >
        어느 장사꾼 이야기 — A PEDDLER&apos;S STORY
      </motion.div>

      <Grain opacity={0.05} />
    </section>
  );
}
