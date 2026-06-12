"use client";

import { motion } from "framer-motion";
import type { SlideProps } from "@/components/deck/types";
import Step from "@/components/ui/Step";
import TextSplit from "@/components/ui/TextSplit";
import Kicker from "@/components/ui/Kicker";
import Particles from "@/components/ui/Particles";
import Grain from "@/components/ui/Grain";

const EXPO = [0.16, 1, 0.3, 1] as const;

/** SVG 인체 실루엣 좌표계 */
const VB_H = 440;
const pct = (y: number) => `${((y / VB_H) * 100).toFixed(2)}%`;

type CenterId = "head" | "heart" | "gut";

type CenterDef = {
  at: number;
  id: CenterId;
  num: string;
  en: string;
  name: string;
  sub: string;
  line1: string;
  emotion: string;
  tail: string;
  side: "left" | "right";
  y: number;
  shift: string;
  color: string;
};

/** 세 개의 엔진 — 오렌지 계열 음영으로만 구분 (파랑 금지) */
const CENTERS: CenterDef[] = [
  {
    at: 1, id: "head", num: "01", en: "HEAD — THINKING",
    name: "머리형", sub: "사고 중심",
    line1: "지식 에너지를 쓴다.", emotion: "불안", tail: "분석으로 불안을 잠재운다.",
    side: "left", y: 46, shift: "-28%", color: "#DD6B1E",
  },
  {
    at: 2, id: "heart", num: "02", en: "HEART — FEELING",
    name: "가슴형", sub: "감정 중심",
    line1: "감성 에너지를 쓴다.", emotion: "이미지·인정", tail: "관계로 자기가치를 확인한다.",
    side: "right", y: 148, shift: "-50%", color: "#FE5000",
  },
  {
    at: 3, id: "gut", num: "03", en: "GUT — INSTINCT",
    name: "장형", sub: "본능 중심",
    line1: "아랫배 에너지를 쓴다.", emotion: "분노·통제", tail: "힘과 원칙으로 세상을 민다.",
    side: "left", y: 252, shift: "-62%", color: "#8E3A06",
  },
];

/** 인체 라인 드로잉 — 몸통/다리 단일 스트로크 (머리는 원) */
const BODY_D =
  "M 87 76 C 87 89, 79 96, 65 102 C 48 110, 39 128, 37 152 " +
  "C 35 178, 41 202, 45 224 C 48 243, 45 260, 42 280 C 39 304, 46 324, 50 348 " +
  "L 53 398 C 53 408, 59 414, 67 414 L 86 414 C 92 414, 95 408, 95 400 " +
  "L 97 332 L 100 304 L 103 332 L 105 400 C 105 408, 108 414, 114 414 " +
  "L 133 414 C 141 414, 147 408, 147 398 L 150 348 C 154 324, 161 304, 158 280 " +
  "C 155 260, 152 243, 155 224 C 159 202, 165 178, 163 152 " +
  "C 161 128, 152 110, 135 102 C 121 96, 113 89, 113 76";

function CenterIcon({ id, color }: { id: CenterId; color: string }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color}
      strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {id === "head" && (
        <>
          <circle cx="12" cy="13" r="6.5" />
          <path d="M12 6.5 V3.5 M16.6 8.4 L18.7 6.3 M7.4 8.4 L5.3 6.3" />
        </>
      )}
      {id === "heart" && (
        <path d="M12 19.2 C 7 15.4, 4.4 12.6, 4.4 9.6 C 4.4 7.3, 6.2 5.6, 8.3 5.6 C 9.8 5.6, 11.2 6.5, 12 7.9 C 12.8 6.5, 14.2 5.6, 15.7 5.6 C 17.8 5.6, 19.6 7.3, 19.6 9.6 C 19.6 12.6, 17 15.4, 12 19.2 Z" />
      )}
      {id === "gut" && (
        <>
          <path d="M5 7.5 H19 L12 18.5 Z" />
          <circle cx="12" cy="10.8" r="1.2" fill={color} stroke="none" />
        </>
      )}
    </svg>
  );
}

/**
 * S18 — 세 개의 엔진 (ACT 5 도입)
 * STEP 0: 킥커 + 타이틀 + 캡션, 인체 실루엣 라인 드로잉 (자동)
 * STEP 1: 머리 점등 + 머리형 카드 (좌)
 * STEP 2: 가슴 점등 + 가슴형 카드 (우)
 * STEP 3: 장 점등 + 장형 카드 (좌)
 * STEP 4: 척추 라인 발화 + 정리 선언
 */
export default function S18_ThreeCenters({ step }: SlideProps) {
  return (
    <section data-scene="s18" className="relative h-full w-full overflow-hidden bg-paper">
      {/* ===== 배경 레이어 ===== */}
      <Particles mode="web" color="#d04a02" density={240} opacity={0.28} />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse 38% 52% at 50% 58%, rgba(208,74,2,0.07), transparent 70%)" }}
      />
      {/* 원장 괘선 */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: "repeating-linear-gradient(to bottom, transparent 0 47px, #1a1610 47px 48px)" }}
      />
      {/* 거대 워터마크 — 셋 */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 1.4 }}
        className="text-stroke-ink absolute right-[1vw] top-1/2 -translate-y-1/2 select-none font-display text-[46vh] font-black leading-none opacity-[0.08]"
      >
        3
      </motion.div>

      {/* ===== 콘텐츠 ===== */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1500px] flex-col px-[5vw] pb-[8vh]">
        {/* 헤더 — STEP 0 */}
        <div className="flex flex-col items-center pt-[6.5vh] text-center">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease: EXPO }}
          >
            <Kicker tone="orange">ACT 5 — 사람을 읽는 기술</Kicker>
          </motion.div>
          <h2 className="text-balance-k mt-[2.4vh] font-display text-[clamp(1.8rem,3.5vw,3.2rem)] font-bold leading-[1.22] text-ink">
            <TextSplit text="관계의 형성 — 상대와 나를 알면, 성공은 설계됩니다." per="char" delay={0.4} stagger={0.024} />
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 1.35, ease: EXPO }}
            className="text-balance-k mt-[1.8vh] max-w-[780px] text-[clamp(0.85rem,1.2vw,1.05rem)] leading-relaxed text-ink-soft/85"
          >
            {"에니어그램 — 과학이 아니라, 30년 영업 현장에서 검증한 '사람을 읽는 프레임'으로 말씀드립니다."}
          </motion.p>
        </div>

        {/* ===== 스테이지 — 실루엣 + 점등 + 카드 ===== */}
        <div className="relative z-10 mt-[1vh] flex min-h-0 flex-1 items-center justify-center">
          <div className="relative h-full max-h-[52vh]" style={{ aspectRatio: "200 / 440" }}>
            {/* HTML 라디얼 글로우 (점등) */}
            {CENTERS.map((c) => {
              const on = step >= c.at;
              return (
                <div
                  key={`halo-${c.id}`}
                  aria-hidden
                  className="absolute h-36 w-36"
                  style={{ left: "50%", top: pct(c.y), transform: "translate(-50%, -50%)" }}
                >
                  <motion.div
                    initial={false}
                    animate={{
                      opacity: on ? (step >= 4 ? 0.95 : 0.7) : 0,
                      scale: on ? (step >= 4 ? 1.18 : 1) : 0.35,
                    }}
                    transition={{ duration: 1, ease: EXPO }}
                    className="h-full w-full"
                  >
                    <div
                      className="animate-pulse-soft h-full w-full rounded-full"
                      style={{ background: `radial-gradient(circle, ${c.color}59 0%, ${c.color}1f 38%, transparent 68%)` }}
                    />
                  </motion.div>
                </div>
              );
            })}

            {/* 인체 라인 드로잉 SVG */}
            <svg viewBox="0 0 200 440" className="relative z-10 h-full w-full overflow-visible" fill="none" aria-hidden>
              {/* 오렌지 미스레지스터 에코 — 인쇄물의 질감 */}
              <g transform="translate(2.5, 3)">
                <motion.circle
                  cx="100" cy="46" r="27" stroke="#d04a02" strokeWidth="1"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.14 }}
                  transition={{ duration: 1.4, delay: 1.15, ease: EXPO }}
                />
                <motion.path
                  d={BODY_D} stroke="#d04a02" strokeWidth="1" strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.14 }}
                  transition={{ duration: 2.2, delay: 1.3, ease: EXPO }}
                />
              </g>
              {/* 본선 — 잉크 */}
              <motion.circle
                cx="100" cy="46" r="27" stroke="rgba(26,22,16,0.55)" strokeWidth="1.6"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.4, delay: 0.55, ease: EXPO }}
              />
              <motion.path
                d={BODY_D} stroke="rgba(26,22,16,0.55)" strokeWidth="1.6" strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 2.2, delay: 0.75, ease: EXPO }}
              />
              {/* STEP 4 — 세 엔진을 관통하는 척추 라인 */}
              <motion.path
                d="M 100 46 L 100 148 L 100 252" stroke="#d04a02" strokeWidth="1.2"
                initial={false}
                animate={{ pathLength: step >= 4 ? 1 : 0, opacity: step >= 4 ? 0.55 : 0 }}
                transition={{ duration: 1.2, ease: EXPO }}
              />
              {/* 점등 포인트 — 코어 도트 + 드로잉 링 + 회전 대시 링 */}
              {CENTERS.map((c) => {
                const on = step >= c.at;
                return (
                  <g key={`pt-${c.id}`}>
                    <motion.circle
                      cx="100" cy={c.y} r="4.5" fill={c.color}
                      initial={false}
                      animate={{ scale: on ? 1 : 0, opacity: on ? 1 : 0 }}
                      transition={{ duration: 0.55, ease: EXPO }}
                      style={{ transformBox: "fill-box", transformOrigin: "center" }}
                    />
                    <motion.circle
                      cx="100" cy={c.y} r="13" stroke={c.color} strokeWidth="1.4"
                      initial={false}
                      animate={{ pathLength: on ? 1 : 0, opacity: on ? 0.9 : 0 }}
                      transition={{ duration: 0.9, delay: on ? 0.1 : 0, ease: EXPO }}
                    />
                    <motion.g initial={false} animate={{ opacity: on ? 0.5 : 0 }} transition={{ duration: 0.8, ease: EXPO }}>
                      <g className="animate-spin-slow" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
                        <circle cx="100" cy={c.y} r="21" stroke={c.color} strokeWidth="1" strokeDasharray="2 7" />
                      </g>
                    </motion.g>
                  </g>
                );
              })}
            </svg>

            {/* 커넥터 + 라벨 카드 + 마이크로 라벨 */}
            {CENTERS.map((c) => {
              const on = step >= c.at;
              const isLeft = c.side === "left";
              return (
                <div key={`ui-${c.id}`}>
                  {/* 커넥터 라인 — 몸의 점에서 카드 쪽으로 자란다 */}
                  <div
                    aria-hidden
                    className="absolute z-10 h-px"
                    style={{
                      top: pct(c.y), width: "calc(50% + 4.5rem)", transform: "translateY(-50%)",
                      ...(isLeft ? { right: "50%" } : { left: "50%" }),
                    }}
                  >
                    <motion.div
                      initial={false}
                      animate={{ scaleX: on ? 1 : 0, opacity: on ? 1 : 0 }}
                      transition={{ duration: 0.9, ease: EXPO }}
                      className="relative h-full w-full"
                      style={{
                        transformOrigin: isLeft ? "right center" : "left center",
                        background: `linear-gradient(to ${isLeft ? "left" : "right"}, ${c.color}, ${c.color}33)`,
                      }}
                    >
                      <div
                        className="absolute top-1/2 h-[5px] w-[5px] -translate-y-1/2 rounded-full"
                        style={{ backgroundColor: c.color, ...(isLeft ? { left: "-2px" } : { right: "-2px" }) }}
                      />
                    </motion.div>
                  </div>

                  {/* 라벨 카드 — 좌/우 교차 슬라이드 인 */}
                  <div
                    className="absolute z-20"
                    style={{
                      top: pct(c.y), transform: `translateY(${c.shift})`,
                      ...(isLeft ? { right: "calc(100% + 4.75rem)" } : { left: "calc(100% + 4.75rem)" }),
                    }}
                  >
                    <Step at={c.at} step={step} effect={isLeft ? "left" : "right"} delay={0.14}>
                      <div
                        className="w-[clamp(15rem,23vw,22rem)] rounded-sm border border-ink/10 bg-cream/95 px-6 py-5 text-left shadow-[0_24px_60px_-28px_rgba(26,22,16,0.35)]"
                        style={{ borderLeft: `2px solid ${c.color}` }}
                      >
                        <motion.div
                          initial={false}
                          animate={{ opacity: on ? 1 : 0, y: on ? 0 : 8 }}
                          transition={{ duration: 0.8, delay: on ? 0.3 : 0, ease: EXPO }}
                          className="flex items-center gap-2.5"
                        >
                          <CenterIcon id={c.id} color={c.color} />
                          <span className="font-mono text-[10px] tracking-[0.3em] text-ink/45">{c.num}</span>
                          <span className="font-mono text-[10px] tracking-[0.18em]" style={{ color: c.color }}>{c.en}</span>
                          <span className="h-px flex-1 bg-ink/10" />
                        </motion.div>
                        <motion.h3
                          initial={false}
                          animate={{ opacity: on ? 1 : 0, y: on ? 0 : 10 }}
                          transition={{ duration: 0.85, delay: on ? 0.4 : 0, ease: EXPO }}
                          className="mt-3 font-display text-[clamp(1.1rem,1.75vw,1.45rem)] font-bold leading-snug text-ink"
                        >
                          <span style={{ color: c.color }}>{c.name}</span>
                          <span className="text-ink/45"> — </span>
                          {c.sub}
                        </motion.h3>
                        <motion.p
                          initial={false}
                          animate={{ opacity: on ? 1 : 0, y: on ? 0 : 10 }}
                          transition={{ duration: 0.85, delay: on ? 0.5 : 0, ease: EXPO }}
                          className="mt-2.5 text-[clamp(0.82rem,1.12vw,1rem)] leading-relaxed text-ink-soft"
                        >
                          {c.line1}
                          <br />
                          <span className="font-mono text-[0.82em] text-ink/55">핵심 감정:{" "}</span>
                          <span className="font-semibold text-ink">{c.emotion}</span>
                          <span className="text-ink/45"> — </span>
                          {c.tail}
                        </motion.p>
                      </div>
                    </Step>
                  </div>

                  {/* 반대편 마이크로 라벨 */}
                  <div
                    aria-hidden
                    className="absolute z-10"
                    style={{
                      top: pct(c.y), transform: "translateY(-50%)",
                      ...(isLeft ? { left: "calc(100% + 1.2rem)" } : { right: "calc(100% + 1.2rem)" }),
                    }}
                  >
                    <motion.span
                      initial={false}
                      animate={{ opacity: on ? 1 : 0, x: on ? 0 : isLeft ? -10 : 10 }}
                      transition={{ duration: 0.8, delay: on ? 0.25 : 0, ease: EXPO }}
                      className="block font-mono text-[10px] tracking-[0.3em]"
                      style={{ color: c.color }}
                    >
                      {c.num} — {c.id.toUpperCase()}
                    </motion.span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ===== STEP 4 — 정리 선언 ===== */}
        <div className="relative z-20 flex h-[12vh] flex-col items-center justify-center text-center">
          <Step at={4} step={step} effect="fade">
            <div className="mb-2 font-mono text-[10px] tracking-[0.45em] text-orange/70">THE THREE ENGINES</div>
          </Step>
          <p className="text-balance-k font-display text-[clamp(1.5rem,3vw,2.7rem)] font-bold leading-tight text-ink">
            <TextSplit text="모든 클라이언트는 — 이 셋 중 하나의" per="char" show={step >= 4} stagger={0.028} />{" "}
            <span className="text-orange">
              <TextSplit text="엔진으로" per="char" show={step >= 4} delay={0.45} stagger={0.028} />
            </span>{" "}
            <TextSplit text="움직입니다." per="char" show={step >= 4} delay={0.6} stagger={0.028} />
          </p>
        </div>
      </div>

      {/* 마진 마감 — 모노 캡션 */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 2 }}
        className="absolute bottom-[9.5vh] left-[5vw] font-mono text-[10px] tracking-[0.3em] text-ink/35"
      >
        FIG.18 — THREE CENTERS OF INTELLIGENCE
      </motion.div>
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 2.2 }}
        className="absolute right-7 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] tracking-[0.5em] text-ink/30 md:block"
        style={{ writingMode: "vertical-rl" }}
      >
        HOW TO READ A CLIENT — HEAD · HEART · GUT
      </motion.div>

      <Grain opacity={0.045} />
    </section>
  );
}
