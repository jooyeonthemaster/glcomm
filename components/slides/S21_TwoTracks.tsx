"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import type { SlideProps } from "@/components/deck/types";
import Step from "@/components/ui/Step";
import TextSplit from "@/components/ui/TextSplit";
import Kicker from "@/components/ui/Kicker";
import Particles from "@/components/ui/Particles";
import Grain from "@/components/ui/Grain";

const EXPO = [0.16, 1, 0.3, 1] as const;
/** 자석 스냅 — 절제된 오버슈트 (도장 계열) */
const MAGNET = [0.34, 1.2, 0.64, 1] as const;

const SHADOW_REST =
  "0 22px 60px rgba(26,22,16,0.10), 0 0 0px rgba(254,80,0,0)";
const SHADOW_UNDER =
  "0 14px 40px rgba(26,22,16,0.08), 0 0 50px rgba(254,80,0,0.18)";
const SHADOW_FUSED =
  "0 30px 90px rgba(208,74,2,0.16), 0 0 110px rgba(254,80,0,0.30)";

/** 카드 내부 항목 리빌 (양방향 안전) */
const reveal = (on: boolean, delay: number) => ({
  initial: false as const,
  animate: on
    ? { opacity: 1, y: 0, filter: "blur(0px)" }
    : { opacity: 0, y: 18, filter: "blur(6px)" },
  transition: { duration: 0.8, delay: on ? delay : 0, ease: EXPO },
});

/** 라인 드로잉 아이콘 — 칩(지배) / 벤다이어그램(관계) */
const ICON_CHIP = [
  "M14 14 H34 V34 H14 Z",
  "M24 14 V7",
  "M24 41 V34",
  "M14 24 H7",
  "M41 24 H34",
  "M21 24 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0",
];
const ICON_VENN = [
  "M9 24 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0",
  "M19 24 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0",
];

function TrackCard({
  step,
  at,
  side,
  trackLabel,
  title,
  body,
  action,
  footer,
  iconPaths,
}: {
  step: number;
  at: number;
  side: "left" | "right";
  trackLabel: string;
  title: string;
  body: ReactNode;
  action: string;
  footer: string;
  iconPaths: string[];
}) {
  const on = step >= at;
  const fused = step >= 3;
  const dir = side === "left" ? 1 : -1;

  return (
    <div
      className={`absolute top-0 ${side === "left" ? "left-0" : "right-0"} flex h-full w-[46%] items-center`}
    >
      <motion.div
        initial={false}
        animate={
          fused
            ? {
                x: `${59 * dir}%`,
                opacity: 0.45,
                rotate: -3.2 * dir,
                scale: 0.97,
                filter: "blur(2px)",
                borderColor: "rgba(208,74,2,0.55)",
                boxShadow: SHADOW_UNDER,
              }
            : on
              ? {
                  x: "0%",
                  opacity: 1,
                  rotate: -1.2 * dir,
                  scale: 1,
                  filter: "blur(0px)",
                  borderColor: "rgba(26,22,16,0.16)",
                  boxShadow: SHADOW_REST,
                }
              : {
                  x: `${-125 * dir}%`,
                  opacity: 0,
                  rotate: -7 * dir,
                  scale: 1,
                  filter: "blur(10px)",
                  borderColor: "rgba(26,22,16,0.16)",
                  boxShadow: SHADOW_REST,
                }
        }
        transition={{ duration: fused ? 0.7 : 0.95, ease: EXPO }}
        className="w-full border-[3px] bg-cream/90 p-[clamp(1.6rem,2.8vw,2.8rem)]"
      >
        {/* 헤더 — 트랙 라벨 + 아이콘 */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <motion.div
              {...reveal(on, 0.15)}
              className="font-mono text-[10px] tracking-[0.45em] text-ink/45 md:text-[11px]"
            >
              {trackLabel}
            </motion.div>
            <motion.h3
              {...reveal(on, 0.28)}
              className="mt-3 font-display text-[clamp(1.7rem,3vw,2.7rem)] font-black leading-[1.12] tracking-[-0.01em] text-ink"
            >
              {title}
            </motion.h3>
          </div>
          <svg
            viewBox="0 0 48 48"
            className="mt-1 h-[clamp(2.4rem,3.4vw,3.2rem)] w-[clamp(2.4rem,3.4vw,3.2rem)] shrink-0"
            fill="none"
            aria-hidden
          >
            {iconPaths.map((d, i) => (
              <motion.path
                key={i}
                d={d}
                stroke="#1A1610"
                strokeOpacity={0.55}
                strokeWidth={1.6}
                strokeLinecap="round"
                initial={false}
                animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
                transition={{
                  duration: 1.1,
                  delay: on ? 0.35 + i * 0.12 : 0,
                  ease: EXPO,
                }}
              />
            ))}
          </svg>
        </div>

        {/* 구분 괘선 */}
        <motion.div
          initial={false}
          animate={on ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
          transition={{ duration: 0.9, delay: on ? 0.4 : 0, ease: EXPO }}
          className="mt-[2.2vh] h-px w-full origin-left bg-ink/15"
        />

        {/* 본문 */}
        <motion.p
          {...reveal(on, 0.55)}
          className="text-balance-k mt-[2.4vh] text-[clamp(1rem,1.45vw,1.35rem)] leading-relaxed text-ink-soft"
        >
          {body}
        </motion.p>
        <motion.p
          {...reveal(on, 0.72)}
          className="text-balance-k mt-[1.8vh] border-l-2 border-orange/50 pl-4 text-[clamp(1rem,1.45vw,1.35rem)] font-medium leading-relaxed text-ink"
        >
          {action}
        </motion.p>

        {/* 카드 푸터 — 모노 마감 */}
        <motion.div
          {...reveal(on, 0.85)}
          className="mt-[2.6vh] flex items-center justify-between border-t border-ink/10 pt-3 font-mono text-[9px] tracking-[0.3em] text-mute md:text-[10px]"
        >
          <span>{footer}</span>
          <span>{side === "left" ? "01 / 02" : "02 / 02"}</span>
        </motion.div>
      </motion.div>
    </div>
  );
}

/** 하단 무기 점호 칩 */
function WeaponChip({ on, label }: { on: boolean; label: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <motion.span
        initial={false}
        animate={{
          backgroundColor: on ? "#1A1610" : "rgba(26,22,16,0.18)",
          scale: on ? 1 : 0.7,
        }}
        transition={{ duration: 0.6, ease: EXPO }}
        className="h-1.5 w-1.5"
      />
      <motion.span
        initial={false}
        animate={{ color: on ? "#4D463A" : "#9A917E", opacity: on ? 1 : 0.55 }}
        transition={{ duration: 0.6, ease: EXPO }}
        className="font-mono text-[9px] uppercase tracking-[0.32em] md:text-[10px]"
      >
        {label}
      </motion.span>
    </div>
  );
}

/**
 * S21 — 무기는 두 개. 두 트랙 카드의 합체.
 * STEP 0: 리드 — 정리하겠습니다. 무기는, 두 개입니다 (자동)
 * STEP 1: TRACK 1 카드 — 좌측 슬라이드 인
 * STEP 2: TRACK 2 카드 — 우측 슬라이드 인
 * STEP 3: 합체 — 두 카드가 자석처럼 붙고, 오렌지 발광 단일 카드
 */
export default function S21_TwoTracks({ step }: SlideProps) {
  const fused = step >= 3;

  return (
    <section
      data-scene="s21"
      className="relative h-full w-full overflow-hidden bg-paper"
    >
      {/* ── 배경 레이어 ─────────────────────────────── */}
      <Particles mode="dust" color="#d04a02" density={280} opacity={0.38} />

      {/* 하단 오렌지 라디얼 — 합체에서 차오른다 */}
      <motion.div
        aria-hidden
        initial={false}
        animate={{ opacity: fused ? 1 : 0.4 }}
        transition={{ duration: 1.5, ease: EXPO }}
        className="absolute inset-x-0 bottom-[-44vh] h-[84vh]"
        style={{
          background:
            "radial-gradient(ellipse 72% 55% at 50% 100%, rgba(208,74,2,0.17), rgba(208,74,2,0.05) 45%, transparent 70%)",
        }}
      />

      {/* 원장(ledger) 가로 괘선 */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0 47px, #1a1610 47px 48px)",
        }}
      />

      {/* 거대 숫자 워터마크 — 2가 1이 되는 순간 */}
      <div
        aria-hidden
        className="absolute inset-0 flex select-none items-center justify-center"
      >
        <motion.span
          initial={false}
          animate={
            fused
              ? { opacity: 0, scale: 1.14, filter: "blur(10px)" }
              : { opacity: 0.045, scale: 1, filter: "blur(0px)" }
          }
          transition={{ duration: 1.4, ease: EXPO }}
          className="absolute font-display text-[58vh] font-black leading-none text-ink"
        >
          2
        </motion.span>
        <motion.span
          initial={false}
          animate={
            fused
              ? { opacity: 0.05, scale: 1, filter: "blur(0px)" }
              : { opacity: 0, scale: 0.86, filter: "blur(10px)" }
          }
          transition={{ duration: 1.4, delay: fused ? 0.5 : 0, ease: EXPO }}
          className="absolute font-display text-[58vh] font-black leading-none text-orange"
        >
          1
        </motion.span>
      </div>

      {/* ── 상단 킥커 (마운트 1회성 인트로) ───────────── */}
      <motion.div
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.15, ease: EXPO }}
        className="absolute left-[5vw] right-[5vw] top-[5.5vh] z-20 flex items-center justify-between"
      >
        <Kicker tone="ink">FINALE — 무기는 두 개</Kicker>
        <span className="hidden font-mono text-[10px] uppercase tracking-[0.4em] text-ink/35 md:block">
          RECAP — TWO WEAPONS
        </span>
      </motion.div>

      {/* ── 콘텐츠 ─────────────────────────────────── */}
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1600px] flex-col px-[6vw] pb-[8vh] pt-[12.5vh]">
        {/* STEP 0 — 리드 (카드 등장 후 위로 양보, 합체에서 한 발 물러섬) */}
        <motion.div
          initial={false}
          animate={{
            scale: step >= 1 ? 0.84 : 1,
            y: step >= 1 ? -6 : 0,
            opacity: fused ? 0.45 : 1,
          }}
          transition={{ duration: 1, ease: EXPO }}
          className="text-center"
        >
          <div className="font-display text-[clamp(1.3rem,2.2vw,2rem)] font-bold text-ink-soft">
            <TextSplit text="정리하겠습니다." per="char" delay={0.25} stagger={0.06} />
          </div>
          <h2 className="mt-[1.2vh] font-display text-[clamp(2.4rem,5.2vw,4.6rem)] font-black leading-[1.14] tracking-[-0.02em] text-ink">
            <TextSplit text="— 무기는," per="char" delay={0.8} stagger={0.06} />{" "}
            <TextSplit
              text="두 개"
              per="char"
              delay={1.25}
              stagger={0.09}
              className="text-orange"
            />
            <TextSplit text="입니다." per="char" delay={1.5} stagger={0.06} />
          </h2>
        </motion.div>

        {/* ── 트랙 스테이지 ──────────────────────────── */}
        <div className="relative mt-[3vh] min-h-0 flex-1">
          {/* STEP 1 — TRACK 1 (좌) */}
          <TrackCard
            step={step}
            at={1}
            side="left"
            trackLabel="TRACK 1 —"
            title="AI를 지배하라."
            body={
              <>
                당신의 전문성 × AI ={" "}
                <span className="font-semibold text-ink">
                  검증할 수 있는 자의 증폭.
                </span>
              </>
            }
            action="오늘 밤부터, 검색창 대신 AI에게 물어라."
            footer="WEAPON 01 — EXPERTISE × AI"
            iconPaths={ICON_CHIP}
          />

          {/* STEP 2 — TRACK 2 (우) */}
          <TrackCard
            step={step}
            at={2}
            side="right"
            trackLabel="TRACK 2 —"
            title="사람을 얻어라."
            body={
              <>
                AI가 영원히 흉내 낼 수 없는 것 —{" "}
                <span className="font-semibold text-ink">신뢰, 책임, 관계.</span>
              </>
            }
            action="상대의 엔진을 읽고, 상대의 언어로 말하라."
            footer="WEAPON 02 — TRUST · PEOPLE"
            iconPaths={ICON_VENN}
          />

          {/* 두 카드 사이의 × — 합체의 자석 코어 */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <motion.span
              initial={false}
              animate={
                fused
                  ? { opacity: 0, scale: 2.4, color: "#FE5000" }
                  : step >= 2
                    ? { opacity: 1, scale: 1, color: "rgba(26,22,16,0.32)" }
                    : { opacity: 0, scale: 0.4, color: "rgba(26,22,16,0.32)" }
              }
              transition={{ duration: 0.7, ease: EXPO }}
              className="font-display text-[7vh] font-black leading-none"
            >
              ×
            </motion.span>
          </div>

          {/* 합체 섬광 — 자석이 붙는 찰나 */}
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
            <motion.div
              initial={false}
              animate={
                fused
                  ? { opacity: [0, 0.85, 0], scale: [0.6, 1.1, 1.35] }
                  : { opacity: 0, scale: 0.6 }
              }
              transition={
                fused
                  ? { duration: 1.3, delay: 0.4, times: [0, 0.4, 1], ease: EXPO }
                  : { duration: 0.3, ease: EXPO }
              }
              className="h-[62vh] w-[62vh]"
              style={{
                background:
                  "radial-gradient(circle, rgba(254,80,0,0.30), rgba(254,80,0,0.08) 45%, transparent 68%)",
              }}
            />
          </div>

          {/* STEP 3 — 오렌지 발광 단일 카드 */}
          <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center">
            <motion.div
              initial={false}
              animate={
                fused
                  ? { opacity: 1, scale: 1, filter: "blur(0px)" }
                  : { opacity: 0, scale: 0.82, filter: "blur(16px)" }
              }
              transition={
                fused
                  ? { duration: 0.75, delay: 0.5, ease: MAGNET }
                  : { duration: 0.4, ease: EXPO }
              }
              className="relative w-[58%] border-[3px] bg-cream px-[clamp(2rem,3.6vw,3.6rem)] py-[clamp(1.8rem,3.2vw,3.2rem)] text-center"
              style={{
                borderColor: "rgba(208,74,2,0.85)",
                boxShadow: SHADOW_FUSED,
              }}
            >
              {/* 이중 괘선 + 내부 발광 */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-2 border border-orange/30"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(208,74,2,0.07), transparent 70%)",
                }}
              />

              <div className="relative font-mono text-[10px] tracking-[0.5em] text-orange/85 md:text-[11px]">
                TRACK 1 × TRACK 2
              </div>

              <p className="text-balance-k relative mt-[2.6vh] font-display text-[clamp(1.8rem,3.5vw,3.2rem)] font-black leading-[1.3] tracking-[-0.01em] text-ink">
                <TextSplit
                  text="이 둘을 모두 쥔 회계사를 —"
                  per="char"
                  show={fused}
                  delay={0.28}
                  stagger={0.025}
                />
                <br />
                <TextSplit
                  text="대체할 수 있는 것은,"
                  per="char"
                  show={fused}
                  delay={0.68}
                  stagger={0.025}
                />{" "}
                <TextSplit
                  text="세상에 없습니다."
                  per="char"
                  show={fused}
                  delay={0.98}
                  stagger={0.03}
                  className="text-orange"
                />
              </p>

              <Step at={3} step={step} effect="rise" delay={1.35} className="relative mt-[2.8vh]">
                <div className="flex items-center justify-center gap-3">
                  <span className="h-px w-8 bg-orange/50" />
                  <span className="font-mono text-[9px] tracking-[0.4em] text-ink/45 md:text-[10px]">
                    IRREPLACEABLE — THE LAST SIGNATURE
                  </span>
                  <span className="h-px w-8 bg-orange/50" />
                </div>
              </Step>
            </motion.div>
          </div>
        </div>

        {/* ── 하단 무기 점호 ─────────────────────────── */}
        <div className="relative z-10 mt-[3vh] flex items-center justify-center gap-7">
          <WeaponChip on={step >= 1} label="WEAPON 01 — DOMINATE AI" />
          <motion.span
            initial={false}
            animate={{
              color: fused ? "#D04A02" : "rgba(26,22,16,0.30)",
              opacity: step >= 2 ? 1 : 0.35,
              rotate: fused ? 45 : 0,
            }}
            transition={{ duration: 0.8, ease: EXPO }}
            className="font-display text-sm font-black leading-none"
          >
            ×
          </motion.span>
          <WeaponChip on={step >= 2} label="WEAPON 02 — WIN PEOPLE" />
        </div>
      </div>

      {/* ── 좌우 마진 세로 캡션 (마운트 1회성) ─────────── */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 1.8 }}
        className="absolute left-7 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] tracking-[0.5em] text-ink/30 md:block"
        style={{ writingMode: "vertical-rl" }}
      >
        FINALE — TWO TRACKS, ONE SIGNATURE
      </motion.div>
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 1.8 }}
        className="absolute right-7 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] tracking-[0.5em] text-ink/30 md:block"
        style={{ writingMode: "vertical-rl" }}
      >
        DOMINATE AI · WIN PEOPLE
      </motion.div>

      <Grain opacity={0.045} />
    </section>
  );
}
