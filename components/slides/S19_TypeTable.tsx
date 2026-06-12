"use client";

import { motion } from "framer-motion";
import type { SlideProps } from "@/components/deck/types";
import Step from "@/components/ui/Step";
import TextSplit from "@/components/ui/TextSplit";
import Kicker from "@/components/ui/Kicker";
import Particles from "@/components/ui/Particles";
import Grain from "@/components/ui/Grain";

const EXPO = [0.16, 1, 0.3, 1] as const;

/* ---------- 에니어그램 휠 지오메트리 (결정적 — 렌더 난수 없음) ---------- */
const CX = 200;
const CY = 200;
const R = 150;
const rad = (d: number) => (d * Math.PI) / 180;
const px = (d: number, r: number) => +(CX + r * Math.sin(rad(d))).toFixed(2);
const py = (d: number, r: number) => +(CY - r * Math.cos(rad(d))).toFixed(2);
/** 점 9가 정북, 시계방향으로 40도 간격 (n*40deg) */
const NODES = Array.from({ length: 9 }, (_, i) => ({ n: i + 1, x: px((i + 1) * 40, R), y: py((i + 1) * 40, R) }));
const line = (ns: number[]) =>
  ns.map((n, i) => `${i === 0 ? "M" : "L"}${NODES[n - 1].x} ${NODES[n - 1].y}`).join(" ") + " Z";
const TRIANGLE = line([9, 3, 6]);
const HEXAD = line([1, 4, 2, 8, 5, 7]);
const arc = (a0: number, a1: number, r: number) =>
  `M${px(a0, r)} ${py(a0, r)} A${r} ${r} 0 0 1 ${px(a1, r)} ${py(a1, r)}`;
const ARC_HEAD = arc(185, 295, 174); // 5·6·7 — 좌하단
const ARC_HEART = arc(65, 175, 174); // 2·3·4 — 우하단
const ARC_GUT = arc(305, 415, 174); // 8·9·1 — 상단

type Center = "head" | "heart" | "gut";
const centerOf = (n: number): Center =>
  n >= 5 && n <= 7 ? "head" : n >= 2 && n <= 4 ? "heart" : "gut";

/* ---------- 컬럼 배지 아이콘 — SVG 라인 드로잉 (머리=사고 네트워크 / 가슴=심장 / 장=코어) ---------- */
function CenterIcon({ center, className = "" }: { center: Center; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      {center === "head" && (
        <>
          <circle cx="12" cy="6.6" r="2.1" />
          <circle cx="6.4" cy="16" r="2.1" />
          <circle cx="17.6" cy="16" r="2.1" />
          <path d="M10.9 8.4 7.5 14.2M13.1 8.4l3.4 5.8M8.5 16h7" />
        </>
      )}
      {center === "heart" && (
        <path d="M12 19.1C7.6 15.3 5.2 12.9 5.2 10.3a3.6 3.6 0 0 1 6.8-1.6 3.6 3.6 0 0 1 6.8 1.6c0 2.6-2.4 5-6.8 8.8Z" />
      )}
      {center === "gut" && (
        <>
          <circle cx="12" cy="12" r="7" />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
        </>
      )}
    </svg>
  );
}

const CENTERS = [
  { center: "head" as Center, name: "머리형", en: "HEAD · THINKING", badge: "border-[1.5px] border-dashed border-ink/55 bg-cream text-ink" },
  { center: "heart" as Center, name: "가슴형", en: "HEART · FEELING", badge: "border-[1.5px] border-orange/75 bg-orange/[0.05] text-orange" },
  { center: "gut" as Center, name: "장형", en: "GUT · INSTINCT", badge: "border border-ink bg-ink text-paper" },
] as const;

const ROWS = [
  { label: "주요 에너지", cells: ["지식 에너지", "감정 에너지", "아랫배 에너지"] },
  { label: "주요 관심사", cells: ["전반적인 상황 — 이것저것 두루두루", "사람 관계 (타인)", "자신의 힘과 존재"] },
  { label: "말투", cells: ["논리적, 간단명료", "주변 상황에 대한 설명이 길다", "단도직입적, 명령적"] },
  { label: "의사결정 기준", cells: ["논리와 이성, 타당성", "영향을 받는 사람이 누구인가?", "원칙과 주관, 당연과 의무"] },
  { label: "성격 · 내면 욕구", cells: ["차분 — 인정에 대한 욕구", "다정다감 — 인정받으려는 욕구", "권위 — 통제·지배하려는 욕구"] },
] as const;

const LEGEND = [
  { center: "head" as Center, name: "머리", nums: "5·6·7", types: "탐구자·충성가·낙천가" },
  { center: "heart" as Center, name: "가슴", nums: "2·3·4", types: "조력가·성취가·예술가" },
  { center: "gut" as Center, name: "장", nums: "8·9·1", types: "지도자·중재자·개혁가" },
] as const;

/** 휠 위 호(arc) 라벨 — 중심별 위치/색 */
const ARC_LABELS = [
  { text: "장", deg: 360, fill: "#1A1610", o: 0.75, delay: 1.75 },
  { text: "가슴", deg: 120, fill: "#D04A02", o: 0.85, delay: 1.8 },
  { text: "머리", deg: 240, fill: "#1A1610", o: 0.6, delay: 1.85 },
] as const;

const GRID = "grid grid-cols-[clamp(118px,12vw,184px)_1fr_1fr_1fr]";

/**
 * S19 — 유형 분석표 (원본 강의안의 심장). steps=7
 * STEP 0: 타이틀 + 3열 헤더(배지) + 빈 괘선 골격
 * STEP 1~5: 행이 하나씩 채워진다 (컬럼별 좌→우 stagger)
 * STEP 6: 테이블 축소+우측, 좌측에서 에니어그램 휠이 드로잉된다
 */
export default function S19_TypeTable({ step }: SlideProps) {
  const wheel = step >= 6;
  const filled = Math.min(step, 5);

  return (
    <section data-scene="s19" className="relative h-full w-full overflow-hidden bg-paper">
      {/* ---------- 배경 레이어 ---------- */}
      <Particles mode="dust" color="#d04a02" density={220} opacity={0.3} />

      {/* 원장 괘선(가로줄) + 마진 세로선(이중) + 상단 크림 라디얼 + 하단 웜 글로우 */}
      <div aria-hidden className="absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: "repeating-linear-gradient(to bottom, transparent 0 51px, #1a1610 51px 52px)" }} />
      <div aria-hidden className="absolute inset-y-0 left-[7vw] w-px bg-orange/15" />
      <div aria-hidden className="absolute inset-y-0 left-[calc(7vw+7px)] w-px bg-orange/[0.07]" />
      <div aria-hidden className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse 72% 48% at 50% 0%, rgba(255,253,246,0.85), transparent 62%)" }} />
      <div aria-hidden className="absolute inset-x-0 bottom-[-28vh] h-[52vh]"
        style={{ background: "radial-gradient(ellipse 70% 50% at 50% 100%, rgba(208,74,2,0.06), transparent 70%)" }} />

      {/* 워터마크 — 거대한 에니어그램 지오메트리 (STEP 6 의 복선) */}
      <motion.svg aria-hidden viewBox="0 0 400 400" initial={false}
        animate={{ opacity: wheel ? 0.025 : 0.05, rotate: wheel ? 14 : 8 }}
        transition={{ duration: 1.6, ease: EXPO }}
        className="pointer-events-none absolute right-[-16vh] top-1/2 h-[86vh] w-[86vh] -translate-y-1/2 select-none">
        <circle cx={CX} cy={CY} r={R} fill="none" stroke="#1A1610" strokeWidth={2} />
        <path d={TRIANGLE} fill="none" stroke="#1A1610" strokeWidth={2} />
        <path d={HEXAD} fill="none" stroke="#1A1610" strokeWidth={1.4} />
      </motion.svg>

      {/* ---------- 콘텐츠 레이어 ---------- */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1500px] flex-col px-[5vw] pb-[8vh] pt-[6.5vh]">
        {/* 헤더 — 킥커 + 타이틀 + 출처 캡션 */}
        <div className="flex items-end justify-between gap-6">
          <div>
            <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.15, ease: EXPO }}>
              <Kicker tone="mute">ACT 5 — READING PEOPLE</Kicker>
            </motion.div>
            <h1 className="mt-[2.2vh] font-display text-[clamp(1.8rem,3.6vw,3.2rem)] font-black leading-[1.16] tracking-[-0.02em] text-ink">
              <TextSplit text="성격 유형 분석 — 세 가지 힘의 중심." per="char" delay={0.4} stagger={0.035} />
            </h1>
          </div>
          <motion.div aria-hidden initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 1.1, delay: 1.1, ease: EXPO }}
            className="hidden shrink-0 text-right font-mono text-[10px] leading-relaxed tracking-[0.28em] text-ink/35 md:block">
            EXHIBIT 19 / 23
            <br />
            SOURCE — LECTURE SLIDE 44 · REDESIGNED
          </motion.div>
        </div>

        {/* 메인 존 — 테이블 (STEP 6: 축소+우측) + 에니어그램 휠 (좌측) */}
        <div className="relative mt-[3.5vh] min-h-0 flex-1">
          <motion.div initial={false}
            animate={wheel ? { scale: 0.66, opacity: 0.92 } : { scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: EXPO }}
            className="mx-auto h-full w-full max-w-[1160px] origin-right">
            {/* 테이블 골격 — 마운트 1회 페이드 인 */}
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.45, ease: EXPO }}
              className="flex h-full flex-col">
              {/* 컬럼 헤더 — STEP 0 자동 등장 (배지 stagger) */}
              <div className={GRID}>
                <div className="flex items-end pb-[1.6vh]">
                  <span className="font-mono text-[10px] tracking-[0.32em] text-mute">CRITERIA</span>
                </div>
                {CENTERS.map((c, i) => (
                  <motion.div key={c.name}
                    initial={{ opacity: 0, y: 26, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 1, delay: 0.7 + i * 0.14, ease: EXPO }}
                    className="flex flex-col items-center gap-[1vh] border-l border-ink/[0.07] pb-[1.8vh]">
                    <div className={`flex h-[clamp(42px,4.6vh,58px)] w-[clamp(42px,4.6vh,58px)] items-center justify-center rounded-full ${c.badge}`}>
                      <CenterIcon center={c.center} className="h-[55%] w-[55%]" />
                    </div>
                    <div className="font-display text-[clamp(1.1rem,1.8vw,1.6rem)] font-bold leading-none text-ink">{c.name}</div>
                    <div className="font-mono text-[9px] tracking-[0.3em] text-mute md:text-[10px]">{c.en}</div>
                  </motion.div>
                ))}
              </div>

              {/* 헤더 하단 강괘선 — 좌→우 드로잉 */}
              <motion.div aria-hidden initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
                transition={{ duration: 1.2, delay: 1.05, ease: EXPO }}
                className="h-[2px] w-full origin-left bg-ink/65" />

              {/* 행 1~5 — STEP N 에서 좌→우 시차로 채워진다 */}
              {ROWS.map((row, ri) => {
                const at = ri + 1;
                const on = step >= at;
                return (
                  <div key={row.label} className={`relative min-h-0 flex-1 ${GRID} items-center border-b border-ink/10`}>
                    {/* 최신 행 마커 — 방금 읽힌 행 */}
                    <motion.span aria-hidden initial={false}
                      animate={step === at ? { opacity: 1, scaleY: 1 } : { opacity: 0, scaleY: 0.3 }}
                      transition={{ duration: 0.7, ease: EXPO }}
                      className="absolute left-[-14px] top-1/2 h-[46%] w-[3px] -translate-y-1/2 bg-orange" />
                    {/* 행 채움 스윕 — 종이 위를 훑고 지나가는 빛 */}
                    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
                      <motion.div initial={false}
                        animate={on ? { x: ["-30%", "540%"], opacity: [0, 1, 0] } : { x: "-30%", opacity: 0 }}
                        transition={{ duration: 1.1, delay: on ? 0.12 : 0, ease: "easeOut" }}
                        className="h-full w-[22%] bg-gradient-to-r from-transparent via-orange/10 to-transparent" />
                    </div>
                    <Step at={at} step={step} effect="left" className="flex items-baseline gap-2.5 pr-4">
                      <span className="font-mono text-[10px] tabular-nums text-orange/55">0{at}</span>
                      <span className="font-mono text-[clamp(0.65rem,0.85vw,0.8rem)] tracking-[0.14em] text-ink/60">{row.label}</span>
                    </Step>
                    {row.cells.map((cell, ci) => (
                      <div key={ci} className="flex h-full items-center justify-center border-l border-ink/[0.07] px-[1.2vw] text-center">
                        <Step at={at} step={step} effect="rise" delay={0.14 + ci * 0.12} className="w-full">
                          <span className={`text-balance-k text-[clamp(0.82rem,1.15vw,1.06rem)] leading-snug ${ci === 1 ? "text-ink" : "text-ink-soft"}`}>
                            {cell}
                          </span>
                        </Step>
                      </div>
                    ))}
                  </div>
                );
              })}

              {/* 테이블 푸터 — 채움 진행 모노 카운터 */}
              <div className="relative flex justify-end pt-2">
                <motion.span initial={false} animate={{ opacity: wheel ? 0 : 1 }}
                  transition={{ duration: 0.5, ease: EXPO }}
                  className="font-mono text-[10px] tracking-[0.3em] text-ink/35">
                  RECORD 0{filled} / 05
                </motion.span>
                <motion.span initial={false} animate={{ opacity: wheel ? 1 : 0 }}
                  transition={{ duration: 0.8, delay: wheel ? 0.6 : 0, ease: EXPO }}
                  className="absolute right-0 top-2 font-mono text-[10px] tracking-[0.3em] text-orange/60">
                  05 / 05 — WHEEL REVEALED
                </motion.span>
              </div>
            </motion.div>
          </motion.div>

          {/* STEP 6 — 에니어그램 휠 패널 (좌측 슬라이드 인 + SVG 드로잉) */}
          <Step at={6} step={step} effect="left" delay={0.05} className="absolute inset-y-0 left-0 flex w-[37%] flex-col items-center justify-center">
            {/* 휠 뒤 크림 글로우 */}
            <div aria-hidden className="absolute inset-[-10%]"
              style={{ background: "radial-gradient(ellipse 60% 55% at 50% 46%, rgba(255,253,246,0.9), transparent 68%)" }} />
            <svg viewBox="-26 -26 452 452" className="relative w-[min(46vh,92%)]" aria-label="에니어그램 — 9유형, 3중심">
              {/* 외곽 원 + 내부 도형 (트라이앵글·헥사드) 드로잉 */}
              <motion.circle
                cx={CX} cy={CY} r={R} fill="none" stroke="#1A1610" strokeOpacity={0.3} strokeWidth={1.5}
                initial={false} animate={{ pathLength: wheel ? 1 : 0 }}
                transition={{ duration: 1.1, delay: wheel ? 0.25 : 0, ease: EXPO }}
              />
              <motion.path
                d={TRIANGLE} fill="none" stroke="#1A1610" strokeOpacity={0.35} strokeWidth={1.5} strokeLinejoin="round"
                initial={false} animate={{ pathLength: wheel ? 1 : 0 }}
                transition={{ duration: 1, delay: wheel ? 0.55 : 0, ease: EXPO }}
              />
              <motion.path
                d={HEXAD} fill="none" stroke="#1A1610" strokeOpacity={0.22} strokeWidth={1.2} strokeLinejoin="round"
                initial={false} animate={{ pathLength: wheel ? 1 : 0 }}
                transition={{ duration: 1.3, delay: wheel ? 0.7 : 0, ease: EXPO }}
              />
              {/* 중심별 호 — 가슴(오렌지 드로잉)/장(굵은 잉크 드로잉)/머리(점선 페이드: 점선은 pathLength 와 충돌) */}
              <motion.path
                d={ARC_HEART} fill="none" stroke="#D04A02" strokeWidth={3} strokeLinecap="round"
                initial={false} animate={{ pathLength: wheel ? 1 : 0 }}
                transition={{ duration: 0.9, delay: wheel ? 1.35 : 0, ease: EXPO }}
              />
              <motion.path
                d={ARC_GUT} fill="none" stroke="#1A1610" strokeWidth={5} strokeLinecap="round"
                initial={false} animate={{ pathLength: wheel ? 1 : 0 }}
                transition={{ duration: 0.9, delay: wheel ? 1.5 : 0, ease: EXPO }}
              />
              <motion.path
                d={ARC_HEAD} fill="none" stroke="#1A1610" strokeWidth={2} strokeLinecap="round" strokeDasharray="1 7"
                initial={false} animate={{ opacity: wheel ? 0.85 : 0 }}
                transition={{ duration: 1, delay: wheel ? 1.45 : 0, ease: EXPO }}
              />
              {/* 9개 노드 — 점호하듯 점등 */}
              {NODES.map((node, i) => {
                const c = centerOf(node.n);
                return (
                  <motion.g key={node.n} initial={false}
                    animate={wheel ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                    transition={{ duration: 0.55, delay: wheel ? 0.95 + i * 0.055 : 0, ease: EXPO }}
                    style={{ transformBox: "fill-box", transformOrigin: "center" }}>
                    <circle cx={node.x} cy={node.y} r={15.5}
                      fill={c === "gut" ? "#1A1610" : "#FFFDF6"}
                      stroke={c === "heart" ? "#D04A02" : "#1A1610"}
                      strokeWidth={c === "head" ? 1.4 : 1.6}
                      strokeDasharray={c === "head" ? "2.6 3.4" : undefined} />
                    <text x={node.x} y={node.y} textAnchor="middle" dominantBaseline="central"
                      fontSize={16} className="font-mono"
                      fill={c === "gut" ? "#F7F3EA" : c === "heart" ? "#D04A02" : "#1A1610"}>
                      {node.n}
                    </text>
                  </motion.g>
                );
              })}
              {/* 호 라벨 */}
              {ARC_LABELS.map((l) => (
                <motion.text key={l.text} x={px(l.deg, 205)} y={py(l.deg, 205)}
                  textAnchor="middle" fontSize={15} className="font-mono" fill={l.fill}
                  initial={false} animate={{ opacity: wheel ? l.o : 0 }}
                  transition={{ duration: 0.8, delay: wheel ? l.delay : 0, ease: EXPO }}>
                  {l.text}
                </motion.text>
              ))}
            </svg>

            {/* 범례 — 중심별 9유형 (스토리보드 카피 그대로) */}
            <div className="relative mt-[2.6vh] flex flex-col gap-[1.1vh]">
              {LEGEND.map((l, i) => (
                <motion.div key={l.center} initial={false}
                  animate={wheel ? { opacity: 1, x: 0 } : { opacity: 0, x: -26 }}
                  transition={{ duration: 0.9, delay: wheel ? 1.5 + i * 0.15 : 0, ease: EXPO }}
                  className="flex items-baseline gap-3">
                  <span aria-hidden
                    className={`inline-block h-2.5 w-2.5 shrink-0 translate-y-px rounded-full ${
                      l.center === "head" ? "border-[1.5px] border-dashed border-ink/60"
                        : l.center === "heart" ? "border-[1.5px] border-orange" : "bg-ink"
                    }`} />
                  <span className="font-display text-[clamp(0.95rem,1.35vw,1.25rem)] font-bold text-ink">
                    {l.name} <span className={l.center === "heart" ? "text-orange" : "text-ink"}>{l.nums}</span>
                  </span>
                  <span className="text-[clamp(0.78rem,1.05vw,0.98rem)] leading-snug text-ink-soft">({l.types})</span>
                </motion.div>
              ))}
              <motion.div initial={false} animate={{ opacity: wheel ? 1 : 0 }}
                transition={{ duration: 1, delay: wheel ? 2.05 : 0, ease: EXPO }}
                className="mt-[0.6vh] font-mono text-[9px] tracking-[0.32em] text-mute md:text-[10px]">
                ENNEAGRAM — 9 TYPES · 3 ENGINES
              </motion.div>
            </div>
          </Step>
        </div>
      </div>

      {/* ---------- 마진 모노 캡션 ---------- */}
      <motion.div aria-hidden initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 1.8 }}
        className="absolute left-7 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] tracking-[0.5em] text-ink/30 md:block"
        style={{ writingMode: "vertical-rl" }}>
        THREE CENTERS — HOW TO READ A CLIENT
      </motion.div>
      <motion.div aria-hidden initial={false} animate={{ opacity: wheel ? 1 : 0 }}
        transition={{ duration: 1.2, delay: wheel ? 0.8 : 0, ease: EXPO }}
        className="absolute right-7 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] tracking-[0.5em] text-orange/45 md:block"
        style={{ writingMode: "vertical-rl" }}>
        NINE TYPES, THREE ENGINES — ENNEAGRAM
      </motion.div>

      <Grain opacity={0.045} />
    </section>
  );
}
