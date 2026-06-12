"use client";

import { motion } from "framer-motion";
import type { SlideProps } from "@/components/deck/types";
import Step from "@/components/ui/Step";
import TextSplit from "@/components/ui/TextSplit";
import Kicker from "@/components/ui/Kicker";
import ImageReveal from "@/components/ui/ImageReveal";
import Particles from "@/components/ui/Particles";
import Grain from "@/components/ui/Grain";

const EXPO = [0.16, 1, 0.3, 1] as const;

type ChapterPhoto = {
  src: string;
  label: string;
  dir: "up" | "down" | "left" | "right";
  delay: number;
  cell: string;
};

type Chapter = {
  no: string;
  era: string;
  title: string;
  pre: string;
  em: string;
  post: string;
  photos: ChapterPhoto[];
};

const CHAPTERS: Chapter[] = [
  {
    no: "01",
    era: "CHAPTER 01 — 2002 WORLD CUP",
    title: "2002 — 거리를 메운 붉은 함성",
    pre: "월드컵 거리응원 프로모션 — 수십만의 군중 한가운데서 ",
    em: "일",
    post: "을 배웠습니다.",
    photos: [
      { src: "/assets/promo-1.jpg", label: "FILE 01-A", dir: "left", delay: 0, cell: "col-span-4 row-span-2" },
      { src: "/assets/promo-3.jpg", label: "FILE 01-B", dir: "up", delay: 0.18, cell: "col-span-2 row-span-1" },
      { src: "/assets/promo-4.jpg", label: "FILE 01-C", dir: "down", delay: 0.34, cell: "col-span-2 row-span-1" },
    ],
  },
  {
    no: "02",
    era: "CHAPTER 02 — TELECOM BUSINESS",
    title: "통신 비즈니스",
    pre: "국제전화카드 — ",
    em: "보이지 않는 상품을 파는 법",
    post: "을 배웠습니다.",
    photos: [
      { src: "/assets/telecom-1.jpg", label: "FILE 02-A", dir: "left", delay: 0, cell: "col-span-4 row-span-2" },
      { src: "/assets/telecom-2.jpg", label: "FILE 02-B", dir: "up", delay: 0.22, cell: "col-span-2 row-span-2" },
    ],
  },
  {
    no: "03",
    era: "CHAPTER 03 — F&B FRANCHISE",
    title: "F&B 프랜차이즈",
    pre: "매장을 열고, 브랜드를 만들고 — ",
    em: "사람을 남기는 법",
    post: "을 배웠습니다.",
    photos: [
      { src: "/assets/fnb-4.jpg", label: "FILE 03-A", dir: "right", delay: 0, cell: "col-start-3 col-span-4 row-span-2 row-start-1" },
      { src: "/assets/fnb-1.jpg", label: "FILE 03-B", dir: "down", delay: 0.18, cell: "col-start-1 col-span-2 row-start-1" },
      { src: "/assets/fnb-2.jpg", label: "FILE 03-C", dir: "up", delay: 0.34, cell: "col-start-1 col-span-2 row-start-2" },
    ],
  },
];

/**
 * S15 — 장사에서, 사업으로. (상승 연대기 / steps: 5)
 * STEP 0: 타이틀 히어로 + leap.jpg 풀블리드 (어둡게)
 * STEP 1~3: 시대 챕터 가로 트랙 — 01 월드컵 / 02 통신 / 03 F&B (사진 와이프 + 거대 번호 패럴랙스)
 * STEP 4: 정리 — 챕터가 가라앉고 펀치 라인 단독
 */
export default function S15_Climb({ step }: SlideProps) {
  // 활성 챕터 인덱스 (step 1→0, 2→1, 3→2; 그 외 클램프)
  const ch = Math.min(Math.max(step - 1, 0), 2);
  const inChapters = step >= 1 && step < 4;

  return (
    <section
      data-scene="s15"
      className="relative h-full w-full overflow-hidden bg-paper"
    >
      {/* ── 배경: leap.jpg 풀블리드 (STEP 0 주인공 → 이후 워터마크로 침잠) */}
      <motion.div
        aria-hidden
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: step >= 4 ? 0.13 : step >= 1 ? 0.08 : 1 }}
        transition={{ duration: 1.3, ease: EXPO }}
      >
        <motion.img
          src="/assets/leap.jpg"
          alt=""
          draggable={false}
          className="h-full w-full object-cover"
          style={{ filter: "sepia(0.25) saturate(0.85) contrast(0.96)" }}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 9, ease: "linear" }}
        />
        {/* 스크림 — 사진 위 텍스트 보호 */}
        <div className="absolute inset-0 bg-gradient-to-b from-paper/85 via-paper/25 to-paper/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-paper/85 via-paper/25 to-transparent" />
      </motion.div>

      {/* 원장(ledger) 괘선 — 회계의 질감 */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0 47px, #1a1610 47px 48px)",
        }}
      />
      {/* 하단 오렌지 글로우 — 펀치에서 차오른다 */}
      <motion.div
        aria-hidden
        className="absolute inset-x-0 bottom-[-40vh] h-[75vh]"
        initial={false}
        animate={{ opacity: step >= 4 ? 1 : 0.4 }}
        transition={{ duration: 1.4, ease: EXPO }}
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 100%, rgba(208,74,2,0.18), rgba(208,74,2,0.05) 45%, transparent 70%)",
        }}
      />
      <Particles mode="dust" color="#d04a02" density={240} opacity={0.35} />

      <div className="relative z-10 mx-auto flex h-full max-w-[1500px] flex-col px-[5vw] pb-[8vh] pt-[6vh]">
        {/* ── 헤더: 킥커 + 타이틀 (STEP 0 히어로 → STEP 1 헤더로 축소) */}
        <motion.div
          initial={false}
          animate={{ opacity: step >= 4 ? 0.28 : 1 }}
          transition={{ duration: 0.9, ease: EXPO }}
        >
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease: EXPO }}
          >
            <Kicker tone="ink">ACT 4 — THE CLIMB, 1994 →</Kicker>
          </motion.div>

          <motion.div
            initial={false}
            animate={step >= 1 ? { y: 0, scale: 1 } : { y: "24vh", scale: 1.85 }}
            transition={{ duration: 1.15, ease: EXPO }}
            className="origin-top-left"
          >
            <h2 className="mt-[2.6vh] font-display text-[clamp(1.9rem,3.4vw,3rem)] font-black leading-[1.12] tracking-[-0.02em] text-ink">
              <TextSplit text="장사에서, 사업으로." per="char" delay={0.4} stagger={0.07} />
            </h2>
            {/* 히어로 전용 모노 서브 — 챕터 진입 시 퇴장 */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: step >= 1 ? 0 : 1, y: 0 }}
              transition={{ duration: 0.9, delay: step >= 1 ? 0 : 1.5, ease: EXPO }}
              className="mt-[2vh] font-mono text-[11px] uppercase tracking-[0.2em] text-ink/55"
            >
              THREE TURNING POINTS — CHAPTER 01 · 02 · 03
            </motion.div>
          </motion.div>
        </motion.div>

        {/* ── 챕터 가로 트랙 (STEP 1~3, STEP 4에서 침잠) */}
        <motion.div
          className="relative mt-[3vh] flex-1"
          initial={false}
          animate={{
            opacity: step >= 4 ? 0.12 : step >= 1 ? 1 : 0,
            filter: step >= 4 ? "blur(6px)" : "blur(0px)",
            scale: step >= 4 ? 0.985 : 1,
          }}
          transition={{ duration: 1, ease: EXPO }}
          style={{ pointerEvents: "none" }}
          aria-hidden={!inChapters}
        >
          <motion.div
            className="absolute left-0 top-0 flex h-full w-[300%]"
            initial={false}
            animate={{ x: `${(-ch * 100) / 3}%` }}
            transition={{ duration: 1.2, ease: EXPO }}
          >
            {CHAPTERS.map((c, i) => {
              const on = step >= i + 1; // 챕터 공개 여부
              const focus = ch === i && step >= 1; // 현재 챕터인가
              return (
                <motion.div
                  key={c.no}
                  className="relative h-full w-1/3 shrink-0 pr-[3vw]"
                  initial={false}
                  animate={{ opacity: focus ? 1 : 0.35 }}
                  transition={{ duration: 0.9, ease: EXPO }}
                >
                  {/* 거대 챕터 번호 — 패럴랙스 (트랙보다 느리게 흐른다) */}
                  <motion.div
                    aria-hidden
                    className="pointer-events-none absolute -top-[3vh] left-[-1.5vw] select-none font-mono text-[clamp(8rem,24vh,15rem)] font-bold leading-none text-ink/[0.07]"
                    initial={false}
                    animate={{ x: (ch - i) * -120, opacity: focus ? 1 : 0.5 }}
                    transition={{ duration: 1.2, ease: EXPO }}
                  >
                    {c.no}
                  </motion.div>

                  <div className="relative grid h-full grid-cols-12 items-center gap-[3vw]">
                    {/* 좌: 챕터 텍스트 칼럼 */}
                    <div className="col-span-5 flex flex-col gap-[2.6vh]">
                      <motion.div
                        initial={false}
                        animate={{ opacity: on ? 1 : 0, y: on ? 0 : 18 }}
                        transition={{ duration: 0.9, delay: on ? 0.1 : 0, ease: EXPO }}
                        className="flex items-center gap-3"
                      >
                        <span className="h-px w-9 bg-orange/70" />
                        <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-orange/90">
                          {c.era}
                        </span>
                      </motion.div>
                      <h3 className="font-display text-[clamp(1.7rem,3vw,2.7rem)] font-bold leading-[1.22] tracking-[-0.01em] text-ink">
                        <TextSplit text={c.title} per="char" show={on} delay={0.18} stagger={0.04} />
                      </h3>
                      <motion.p
                        initial={false}
                        animate={{ opacity: on ? 1 : 0, y: on ? 0 : 22 }}
                        transition={{ duration: 1, delay: on ? 0.42 : 0, ease: EXPO }}
                        className="text-balance-k max-w-[36ch] font-body text-[clamp(1rem,1.45vw,1.3rem)] leading-relaxed text-ink-soft"
                      >
                        {c.pre}
                        <span className="font-semibold text-ink">{c.em}</span>
                        {c.post}
                      </motion.p>
                    </div>

                    {/* 우: 사진 콜라주 — 방향 교차 와이프 + 켄번즈 */}
                    <div className="col-span-7">
                      <div className="grid h-[48vh] grid-cols-6 grid-rows-2 gap-[1vw]">
                        {c.photos.map((p) => (
                          <div key={p.src} className={`relative ${p.cell}`}>
                            <div className="absolute inset-0 bg-cream p-[0.45vw] shadow-[0_18px_50px_-20px_rgba(26,22,16,0.4)] ring-1 ring-ink/10">
                              <ImageReveal
                                src={p.src}
                                show={on}
                                dir={p.dir}
                                delay={p.delay}
                                className="h-full w-full"
                              />
                              {/* 모노 아카이브 라벨 — 스크림 위 */}
                              <motion.div
                                initial={false}
                                animate={{ opacity: on ? 1 : 0 }}
                                transition={{ duration: 0.7, delay: on ? p.delay + 0.55 : 0, ease: EXPO }}
                                className="pointer-events-none absolute inset-x-[0.45vw] bottom-[0.45vw]"
                              >
                                <div className="bg-gradient-to-t from-ink/60 to-transparent px-2.5 pb-1.5 pt-7">
                                  <span className="font-mono text-[9px] uppercase tracking-[0.32em] text-bone/85">
                                    {p.label}
                                  </span>
                                </div>
                              </motion.div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>

      {/* ── 우측 챕터 인덱스 레일 (STEP 1~3) */}
      <motion.div
        aria-hidden
        className="absolute right-[2.4vw] top-1/2 z-10 hidden -translate-y-1/2 flex-col items-end gap-[3.4vh] md:flex"
        initial={false}
        animate={{ opacity: inChapters ? 1 : 0, x: inChapters ? 0 : 16 }}
        transition={{ duration: 0.8, ease: EXPO }}
      >
        {CHAPTERS.map((c, i) => {
          const active = inChapters && ch === i;
          return (
            <div key={c.no} className="flex items-center gap-3">
              <motion.span
                className="h-px"
                initial={false}
                animate={{
                  width: active ? 36 : 14,
                  backgroundColor: active ? "#D04A02" : "rgba(26,22,16,0.25)",
                }}
                transition={{ duration: 0.7, ease: EXPO }}
              />
              <motion.span
                className="font-mono text-[11px] tracking-[0.2em]"
                initial={false}
                animate={{ color: active ? "#D04A02" : "rgba(26,22,16,0.35)" }}
                transition={{ duration: 0.5, ease: EXPO }}
              >
                {c.no}
              </motion.span>
            </div>
          );
        })}
      </motion.div>

      {/* ── STEP 4: 정리 펀치 — 챕터 위로 단독 부상 */}
      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-[6vw] pb-[8vh]">
        <motion.div
          aria-hidden
          className="absolute inset-0"
          initial={false}
          animate={{ opacity: step >= 4 ? 1 : 0 }}
          transition={{ duration: 1.1, ease: EXPO }}
          style={{
            background:
              "radial-gradient(ellipse 62% 52% at 50% 50%, rgba(247,243,234,0.94), rgba(247,243,234,0.55) 55%, transparent 78%)",
          }}
        />
        <div className="relative text-center">
          <Step at={4} step={step} effect="fade" duration={0.8}>
            <div className="font-mono text-[11px] uppercase tracking-[0.24em] text-ink/50">
              COMMON DENOMINATOR — 1994 → 2026
            </div>
          </Step>
          <h3 className="mt-[3.4vh] font-display font-black tracking-[-0.02em] text-ink">
            <div className="text-[clamp(2.1rem,4.4vw,3.9rem)] leading-[1.2]">
              <TextSplit
                text="모든 전환점의 문을 열어 준 것은 —"
                per="char"
                show={step >= 4}
                delay={0.16}
                stagger={0.025}
              />
            </div>
            <div className="mt-[1.8vh] text-[clamp(2.5rem,5.4vw,4.8rem)] leading-[1.16]">
              <TextSplit
                text="기술이 아니라,"
                per="char"
                show={step >= 4}
                delay={0.55}
                stagger={0.025}
                className="text-ink/55"
              />{" "}
              <TextSplit
                text="사람"
                per="char"
                show={step >= 4}
                delay={0.82}
                stagger={0.035}
                className="text-orange"
              />
              <TextSplit
                text="이었습니다."
                per="char"
                show={step >= 4}
                delay={0.96}
                stagger={0.025}
              />
            </div>
          </h3>
          <Step at={4} step={step} effect="rise" delay={1.28}>
            <div className="mt-[4vh] flex flex-col items-center gap-3">
              <div className="h-8 w-px bg-ink/25" />
              <div className="font-mono text-[10px] uppercase tracking-[0.34em] text-mute">
                EVERY DOOR WAS OPENED BY PEOPLE
              </div>
            </div>
          </Step>
        </div>
      </div>

      {/* 좌측 마진 세로 캡션 */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 1.8 }}
        className="absolute left-7 top-1/2 z-10 hidden -translate-y-1/2 font-mono text-[10px] tracking-[0.5em] text-ink/30 md:block"
        style={{ writingMode: "vertical-rl" }}
      >
        FROM A STREET STALL TO AN ENTERPRISE — THE CLIMB
      </motion.div>

      <Grain opacity={0.045} />
    </section>
  );
}
