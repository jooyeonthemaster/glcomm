"use client";

import { motion } from "framer-motion";
import type { SlideProps } from "@/components/deck/types";
import Step from "@/components/ui/Step";
import TextSplit from "@/components/ui/TextSplit";
import CountUp from "@/components/ui/CountUp";
import ImageReveal from "@/components/ui/ImageReveal";
import Particles from "@/components/ui/Particles";

const EXPO = [0.16, 1, 0.3, 1] as const;

type WipeDir = "up" | "down" | "left" | "right";

type Montage = {
  key: string;
  /** 캡션 바 상단 모노 레이블 (장식) */
  label: string;
  /** 스토리보드 카피 — 글자 그대로 */
  caption: string;
  panels: ReadonlyArray<{
    src: string;
    dir: WipeDir;
    delay: number;
    width: string;
  }>;
};

/** 몽타주 릴 — STEP N (N = index + 1) 에서 점등 */
const MONTAGES: readonly Montage[] = [
  {
    key: "ces",
    label: "REEL 01 / 05 — CES, LAS VEGAS",
    caption: "CES 2024·2025 — 라스베가스. 현대자동차그룹 · 세라젬 전시관 총괄",
    panels: [
      { src: "/assets/proj-hyundai-1.jpg", dir: "up", delay: 0, width: "57%" },
      { src: "/assets/proj-ceragem-1.jpg", dir: "down", delay: 0.24, width: "43%" },
    ],
  },
  {
    key: "olympic",
    label: "REEL 02 / 05 — OLYMPIC CEREMONY",
    caption: "2014 소치 핸드오버 — 2018 평창 동계올림픽 개막식 세레모니",
    panels: [
      { src: "/assets/proj-olympic-1.jpg", dir: "right", delay: 0, width: "55%" },
      { src: "/assets/proj-olympic-4.jpg", dir: "left", delay: 0.24, width: "45%" },
    ],
  },
  {
    key: "expo",
    label: "REEL 03 / 05 — WORLD EXPO",
    caption: "2020 두바이 엑스포 한국관 — 2030 부산엑스포 유치 마스터플랜",
    panels: [
      { src: "/assets/proj-dubai-1.jpg", dir: "down", delay: 0, width: "44%" },
      { src: "/assets/proj-dubai-2.jpg", dir: "up", delay: 0.24, width: "56%" },
    ],
  },
  {
    key: "content",
    label: "REEL 04 / 05 — ORIGINAL CONTENT",
    caption: "APPLE TV 'Breaking Seoul' — 우리금융 모모콘, 1.6만 관객",
    panels: [
      { src: "/assets/proj-appletv-1.jpg", dir: "left", delay: 0, width: "58%" },
      { src: "/assets/proj-momocon.jpg", dir: "right", delay: 0.24, width: "42%" },
    ],
  },
  {
    key: "global",
    label: "REEL 05 / 05 — GLOBAL COLLABORATION",
    caption: "HYUNDAI × BTS — 기아 EV — 세계 3대 산업디자이너 론 아라드 협업",
    panels: [
      { src: "/assets/proj-bts.jpg", dir: "up", delay: 0, width: "36%" },
      { src: "/assets/proj-kia.jpg", dir: "down", delay: 0.18, width: "32%" },
      { src: "/assets/proj-artist-2.jpg", dir: "up", delay: 0.36, width: "32%" },
    ],
  },
];

/** STEP 0 하단 — 다섯 릴의 예고 메뉴 */
const REELS = ["CES", "OLYMPIC", "EXPO", "CONTENT", "GLOBAL"] as const;

/**
 * S16 — 그리고 오늘. 다크 시네마 룸 포트폴리오 몽타주 (비주얼 클라이맥스).
 * STEP 0: GL.COMM 워드마크 + "그리고, 오늘." + 연 매출 1,000억 카운터 (showreel 배경)
 * STEP 1–5: 풀블리드 몽타주 릴 5편 — 와이프 교차 + 영화 자막 캡션 바
 * STEP 6: 딥 딤 — "30년 동안 단 한 번도 기술로 이긴 적이 없습니다 / 전부, 사람으로."
 */
export default function S16_GLCOMM({ step }: SlideProps) {
  const montageOn = step >= 1 && step <= 5;

  return (
    <section
      data-scene="s16"
      className="relative h-full w-full overflow-hidden bg-night text-bone"
    >
      {/* ── 배경: 쇼릴 영상 — 어두운 극장 스크린 ─────────────── */}
      <motion.video
        src="/assets/showreel-1.mp4"
        muted
        loop
        autoPlay
        playsInline
        aria-hidden
        initial={false}
        animate={{ opacity: step >= 6 ? 0.07 : montageOn ? 0.22 : 0.35 }}
        transition={{ duration: 1.4, ease: EXPO }}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* 원장 괘선 — 어둠 속 희미한 가로줄 */}
      <div
        aria-hidden
        className="absolute inset-0 z-[1] opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0 53px, #f2ede3 53px 54px)",
        }}
      />

      {/* 거대 워터마크 — GL (몽타주 뒤에 잠긴다) */}
      <span
        aria-hidden
        className="absolute right-[3%] top-[8%] z-[1] select-none font-display text-[38vh] font-black leading-none text-bone/[0.03]"
      >
        GL
      </span>

      {/* ── 몽타주 스택 (STEP 1–5) — 와이프 방향 교차 ────────── */}
      <div className="pointer-events-none absolute inset-0 z-[5]">
        {MONTAGES.map((m, i) => {
          const on = i === 4 ? step >= 5 : step === i + 1;
          return (
            <div key={m.key} className="absolute inset-0 flex gap-[3px]">
              {m.panels.map((p) => (
                <div key={p.src} className="relative h-full" style={{ width: p.width }}>
                  <ImageReveal
                    src={p.src}
                    show={on}
                    dir={p.dir}
                    delay={p.delay}
                    className="h-full w-full"
                    imgClassName="contrast-[1.05] saturate-[0.92]"
                  />
                </div>
              ))}
            </div>
          );
        })}
      </div>

      {/* 시네마 그레이드 스크림 — 캡션·헤더 가독 확보 (사진 위 텍스트는 항상 이 위) */}
      <motion.div
        aria-hidden
        initial={false}
        animate={{ opacity: montageOn ? 1 : 0 }}
        transition={{ duration: 1.1, ease: EXPO }}
        className="absolute inset-0 z-[6]"
        style={{
          background:
            "linear-gradient(180deg, rgba(18,16,8,0.74) 0%, rgba(18,16,8,0.14) 18%, transparent 40%, transparent 56%, rgba(18,16,8,0.3) 74%, rgba(18,16,8,0.94) 100%)",
        }}
      />

      {/* 비네트 — 극장의 어둠이 화면 가장자리를 감싼다 */}
      <div
        aria-hidden
        className="absolute inset-0 z-[7]"
        style={{
          background:
            "radial-gradient(ellipse 115% 92% at 50% 44%, transparent 52%, rgba(18,16,8,0.82) 100%)",
        }}
      />

      {/* 거대 릴 넘버 — 좌하단 모노 인덱스 (몽타주별 크로스페이드) */}
      <div className="pointer-events-none absolute bottom-[15vh] left-[3vw] z-[8]">
        {MONTAGES.map((m, i) => {
          const on = step === i + 1;
          return (
            <motion.span
              key={m.key}
              aria-hidden
              initial={false}
              animate={
                on
                  ? { opacity: 0.09, y: 0, filter: "blur(0px)" }
                  : { opacity: 0, y: 34, filter: "blur(10px)" }
              }
              transition={{ duration: 1.05, delay: on ? 0.5 : 0, ease: EXPO }}
              className="absolute bottom-0 left-0 font-mono text-[16vh] font-bold leading-none text-bone"
            >
              {`0${i + 1}`}
            </motion.span>
          );
        })}
      </div>

      {/* STEP 6 — 딥 딤: 몽타주·영상이 어둠으로 가라앉는다 */}
      <motion.div
        aria-hidden
        initial={false}
        animate={{ opacity: step >= 6 ? 0.84 : 0 }}
        transition={{ duration: 1.5, ease: EXPO }}
        className="absolute inset-0 z-[10] bg-night"
      />

      {/* 플레임 지평선 — STEP 0 미세하게, STEP 6 에 차오른다 */}
      <motion.div
        aria-hidden
        initial={false}
        animate={{ opacity: step >= 6 ? 1 : montageOn ? 0 : 0.35 }}
        transition={{ duration: 1.5, ease: EXPO }}
        className="absolute inset-x-0 bottom-[-44vh] z-[11] h-[80vh]"
        style={{
          background:
            "radial-gradient(ellipse 78% 52% at 50% 100%, rgba(254,80,0,0.22), rgba(254,80,0,0.06) 45%, transparent 72%)",
        }}
      />

      {/* 영사기 빛 속의 먼지 — 이미지 위를 부유 */}
      <Particles mode="dust" color="#fe5000" density={300} opacity={0.22} className="z-[12]" />

      {/* ── 헤더 (STEP 1–5): 미니 워드마크 + 쇼릴 라벨 ───────── */}
      <motion.div
        initial={false}
        animate={montageOn ? { opacity: 1, y: 0 } : { opacity: 0, y: -14 }}
        transition={{ duration: 0.9, ease: EXPO }}
        className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between px-[4vw] pt-7"
      >
        <div className="flex items-baseline">
          <span className="font-display text-lg font-black leading-none text-bone">GL</span>
          <span className="font-display text-lg font-black leading-none text-orange">.</span>
          <span className="font-mono text-sm font-bold leading-none tracking-[0.2em] text-bone/80">
            COMM
          </span>
        </div>
        <div className="font-mono text-[10px] tracking-[0.42em] text-bone/45">
          SHOWREEL — SELECTED WORKS
        </div>
      </motion.div>

      {/* ── 캡션 바 — 영화 자막 위치 (하단 8% HUD 위) ─────────── */}
      <motion.div
        initial={false}
        animate={montageOn ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: 0.9, ease: EXPO }}
        className="pointer-events-none absolute inset-x-0 bottom-[10.5vh] z-20 flex justify-center"
      >
        <div className="relative h-[4.4rem] w-[min(90vw,1120px)]">
          {MONTAGES.map((m, i) => {
            const on = step === i + 1;
            return (
              <motion.div
                key={m.key}
                initial={false}
                animate={
                  on
                    ? { opacity: 1, y: 0, filter: "blur(0px)" }
                    : { opacity: 0, y: 12, filter: "blur(6px)" }
                }
                transition={{ duration: 0.75, delay: on ? 0.45 : 0, ease: EXPO }}
                className="absolute inset-0 flex flex-col items-center justify-center gap-2.5"
                aria-hidden={!on}
              >
                <div className="flex items-center gap-3 font-mono text-[9px] tracking-[0.45em] text-orange/90">
                  <span className="h-px w-7 bg-orange/50" />
                  {m.label}
                  <span className="h-px w-7 bg-orange/50" />
                </div>
                <p className="whitespace-nowrap font-mono text-[clamp(0.72rem,1.05vw,0.95rem)] tracking-[0.1em] text-bone/90">
                  {m.caption}
                </p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* ── STEP 0 — 워드마크 + 카운터 (몽타주 시작 시 퇴장) ──── */}
      <motion.div
        initial={false}
        animate={
          step >= 1
            ? { opacity: 0, y: -30, scale: 0.97, filter: "blur(10px)" }
            : { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
        }
        transition={{ duration: 0.85, ease: EXPO }}
        className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center px-[5vw] pb-[8vh] text-center"
      >
        {/* 마운트 1회성 인트로 — 모노 미세 라벨 */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: EXPO }}
          className="font-mono text-[10px] tracking-[0.5em] text-bone/45 md:text-[11px]"
        >
          A MERCHANT&apos;S STORY — THE PRESENT
        </motion.div>

        <motion.p
          initial={{ opacity: 0, filter: "blur(12px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.1, delay: 0.35, ease: EXPO }}
          className="mt-[3.2vh] font-display text-[clamp(1.4rem,2.5vw,2.3rem)] font-bold leading-snug text-bone/90"
        >
          그리고, 오늘.
        </motion.p>

        {/* GL.COMM 워드마크 — 세리프 GL + 모노 COMM, 오렌지 닷 */}
        <motion.div
          initial={{ opacity: 0, y: 44, filter: "blur(14px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.15, delay: 0.6, ease: EXPO }}
          className="mt-[1.6vh] flex items-baseline justify-center"
          style={{ textShadow: "0 0 80px rgba(254,80,0,0.18)" }}
        >
          <span className="font-display text-[clamp(4.2rem,11vw,11rem)] font-black leading-none tracking-[-0.03em] text-bone">
            GL
          </span>
          <span className="font-display text-[clamp(4.2rem,11vw,11rem)] font-black leading-none text-orange">
            .
          </span>
          <span className="font-mono text-[clamp(2.7rem,7vw,7rem)] font-bold leading-none tracking-[0.06em] text-bone/85">
            COMM
          </span>
        </motion.div>

        {/* 카운터 — 연 매출 1,000억 그룹 */}
        <motion.div
          initial={{ opacity: 0, y: 26, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.05, delay: 1.05, ease: EXPO }}
          className="mt-[5vh] flex items-baseline justify-center gap-4 md:gap-5"
        >
          <span className="font-mono text-[clamp(0.72rem,1vw,0.9rem)] tracking-[0.4em] text-bone/55">
            연 매출
          </span>
          <span style={{ textShadow: "0 0 46px rgba(254,80,0,0.4)" }}>
            <CountUp
              to={1000}
              show={step >= 0}
              duration={1.9}
              className="font-display text-[clamp(2.8rem,6vw,5.6rem)] font-black leading-none text-flame"
            />
          </span>
          <span className="font-display text-[clamp(1.5rem,2.8vw,2.6rem)] font-bold leading-none text-bone">
            억 그룹
          </span>
        </motion.div>

        {/* 다섯 릴 예고 메뉴 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.65, ease: EXPO }}
          className="mt-[5vh] flex items-center gap-4 font-mono text-[9px] tracking-[0.3em] text-bone/35 md:gap-6 md:text-[10px]"
        >
          {REELS.map((r, i) => (
            <span key={r} className="flex items-center gap-4 md:gap-6">
              {i > 0 && <span className="h-px w-5 bg-bone/15" />}
              <span>{`0${i + 1} ${r}`}</span>
            </span>
          ))}
        </motion.div>
      </motion.div>

      {/* ── STEP 6 — 마이크 드롭: 문장 단독 ──────────────────── */}
      <div className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center px-[6vw] pb-[8vh] text-center">
        {/* 펀치 배후 글로우 */}
        <motion.div
          aria-hidden
          initial={false}
          animate={{ opacity: step >= 6 ? 1 : 0 }}
          transition={{ duration: 1.4, ease: EXPO }}
          className="absolute left-1/2 top-1/2 h-[70vh] w-[110vw] -translate-x-1/2 -translate-y-1/2"
          style={{
            background:
              "radial-gradient(ellipse 42% 42% at 50% 52%, rgba(254,80,0,0.2), rgba(254,80,0,0.05) 52%, transparent 76%)",
          }}
        />
        <Step at={6} step={step} effect="blur" delay={0.2} className="relative">
          <p className="text-balance-k font-display text-[clamp(1.5rem,2.9vw,2.7rem)] font-bold leading-[1.5] text-bone/95">
            30년 동안 — 단 한 번도,
            <br />
            기술로 이긴 적이 없습니다.
          </p>
        </Step>
        <h2 className="relative mt-[4.5vh] font-display text-[clamp(2.5rem,5.6vw,5.4rem)] font-black leading-[1.12] tracking-[-0.01em] text-flame">
          <TextSplit
            text="전부, 사람으로 이겼습니다."
            per="char"
            show={step >= 6}
            delay={0.55}
            stagger={0.035}
            duration={0.8}
          />
        </h2>
      </div>

      {/* 좌우 마진 — 세로 모노 캡션 */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 2 }}
        className="absolute left-7 top-1/2 z-20 hidden -translate-y-1/2 select-none font-mono text-[10px] tracking-[0.5em] text-bone/25 md:block"
        style={{ writingMode: "vertical-rl" }}
      >
        ACT 4 — AND, TODAY
      </motion.div>
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 2 }}
        className="absolute right-7 top-1/2 z-20 hidden -translate-y-1/2 select-none font-mono text-[10px] tracking-[0.5em] text-bone/25 md:block"
        style={{ writingMode: "vertical-rl" }}
      >
        GL.COMM — THE VISUAL CLIMAX
      </motion.div>
    </section>
  );
}
