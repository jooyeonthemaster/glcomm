"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import type { SlideProps } from "@/components/deck/types";
import Step from "@/components/ui/Step";
import TextSplit from "@/components/ui/TextSplit";
import CountUp from "@/components/ui/CountUp";
import Kicker from "@/components/ui/Kicker";
import Particles from "@/components/ui/Particles";

const EXPO = [0.16, 1, 0.3, 1] as const;
const SLAM = [0.2, 1.08, 0.32, 1] as const;

const LETTERS = ["M", "Y", "T", "H", "O", "S"] as const;

/**
 * S05 — 미토스. 칠흑 유지 (night).
 * STEP 0: MYTHOS 점등 (글자 stagger, 자간 0.7em→0.36em 조임) + 서브
 * STEP 1~4: 능력 카드 4장 — 클릭마다 한 장씩 쾅쾅 (2×2 그리드 누적, 4번은 blood)
 * STEP 5: 내러티브 — 금융권이 가장 먼저 떨었다
 * STEP 6: 카드들이 어둠으로 가라앉고 — 마이크 드롭 한 문장 + 오렌지 캡션
 */
export default function S05_Mythos({ step }: SlideProps) {
  const sunk = step >= 6;

  return (
    <section
      data-scene="s05"
      className="relative h-full w-full overflow-hidden bg-night"
    >
      {/* ── 배경 레이어 ─────────────────────────────── */}
      <Particles mode="storm" color="#fe5000" density={340} opacity={0.22} />

      {/* MYTHOS 등 뒤의 심부 플레임 글로우 */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 42% at 50% 36%, rgba(254,80,0,0.08), transparent 70%)",
        }}
      />
      {/* 바닥에서 스미는 핏빛 — 위협의 잔열 */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-[-30vh] h-[60vh]"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 100%, rgba(192,39,28,0.10), transparent 70%)",
        }}
      />
      {/* 어둠 속 원장 괘선 — 회계의 질감은 밤에도 남는다 */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0 47px, #f2ede3 47px 48px)",
        }}
      />
      {/* 비네트 */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 80% at 50% 45%, transparent 55%, rgba(0,0,0,0.5) 100%)",
        }}
      />
      {/* 문서 프레임 — 네 모서리 크롭 마크 */}
      {[
        "left-6 top-6 border-l border-t",
        "right-6 top-6 border-r border-t",
        "left-6 bottom-[9vh] border-l border-b",
        "right-6 bottom-[9vh] border-r border-b",
      ].map((pos, i) => (
        <div
          key={i}
          aria-hidden
          className={`absolute h-5 w-5 border-bone/15 ${pos}`}
        />
      ))}

      {/* STEP 6 — 공개의 새벽빛 (전환 라인 등 뒤) */}
      <motion.div
        aria-hidden
        initial={false}
        animate={{ opacity: sunk ? 1 : 0 }}
        transition={{ duration: 1.4, ease: EXPO }}
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 50% 58%, rgba(254,80,0,0.11), transparent 68%)",
        }}
      />

      {/* ── 콘텐츠 컬럼 ─────────────────────────────── */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1560px] flex-col px-[5vw] pb-[8vh] pt-[6vh]">
        {/* 헤더 — 킥커 + 유출 문서 태그 */}
        <motion.div
          initial={false}
          animate={{ opacity: sunk ? 0 : 1, y: sunk ? -10 : 0 }}
          transition={{ duration: 0.7, ease: EXPO }}
          className="flex items-center justify-between"
        >
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: EXPO }}
          >
            <Kicker tone="bone">ACT 1 — 미토스</Kicker>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 1.5, rotate: 8 }}
            animate={{ opacity: 0.65, scale: 1, rotate: 3 }}
            transition={{ duration: 0.5, delay: 1.2, ease: SLAM }}
            className="rotate-3 border border-blood/50 px-3 py-1.5 font-mono text-[10px] tracking-[0.3em] text-blood/80"
          >
            LEAKED — EYES ONLY
          </motion.div>
        </motion.div>

        {/* 타이틀 블록 — STEP 0 센터 점유 → STEP 1부터 상단으로 물러남 → STEP 6 유령 워터마크 */}
        <motion.div
          initial={false}
          animate={
            sunk
              ? { y: "0vh", scale: 0.74, opacity: 0.06, filter: "blur(3px)" }
              : step >= 1
                ? { y: "0vh", scale: 0.74, opacity: 1, filter: "blur(0px)" }
                : { y: "23vh", scale: 1, opacity: 1, filter: "blur(0px)" }
          }
          transition={{ duration: 1, ease: EXPO }}
          style={{ transformOrigin: "50% 0%" }}
          className="mt-[2.5vh] text-center"
        >
          {/* MYTHOS — 글자 점등 + 자간 조임 (마운트 1회성 인트로) */}
          <motion.h1
            initial={{ letterSpacing: "0.7em", paddingLeft: "0.7em" }}
            animate={{ letterSpacing: "0.36em", paddingLeft: "0.36em" }}
            transition={{ duration: 1.4, delay: 1.65, ease: EXPO }}
            className="select-none whitespace-nowrap font-display text-[clamp(3rem,7.4vw,7.2rem)] font-black leading-none text-bone"
            style={{
              textShadow:
                "0 0 28px rgba(254,80,0,0.35), 0 0 90px rgba(254,80,0,0.14)",
            }}
          >
            {LETTERS.map((ch, i) => (
              <motion.span
                key={i}
                className="inline-block"
                initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                animate={{
                  opacity: [0, 1, 0.25, 1],
                  y: 0,
                  filter: "blur(0px)",
                }}
                transition={{
                  duration: 0.9,
                  delay: 0.35 + i * 0.13,
                  times: [0, 0.4, 0.6, 1],
                  ease: "easeOut",
                }}
              >
                {ch}
              </motion.span>
            ))}
          </motion.h1>

          {/* 서브 — 유출 보고서 한 장 */}
          <motion.div
            initial={false}
            animate={{ opacity: sunk ? 0 : 1 }}
            transition={{ duration: 0.6, ease: EXPO }}
          >
            <motion.p
              initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1.1, delay: 2.2, ease: EXPO }}
              className="text-balance-k mx-auto mt-[3vh] max-w-[760px] font-body text-[clamp(1rem,1.55vw,1.35rem)] leading-relaxed text-bone/65"
            >
              앤트로픽의 미공개 모델. — 유출된 보고서 한 장에,
              <br />
              세계 금융이 멈춰 섰다.
            </motion.p>
          </motion.div>
        </motion.div>

        {/* 본문 — 능력 카드 2×2 + 내러티브 (STEP 6에서 어둠으로 가라앉음) */}
        <motion.div
          initial={false}
          animate={
            sunk
              ? { opacity: 0, y: 38, filter: "blur(9px)" }
              : { opacity: 1, y: 0, filter: "blur(0px)" }
          }
          transition={{ duration: 0.8, ease: EXPO }}
          className="flex flex-1 flex-col justify-center"
        >
          <div className="mx-auto grid w-full max-w-[1080px] grid-cols-2 gap-[1.1vw]">
            <CapCard
              on={step >= 1}
              idx="01"
              tag="CYBENCH"
              value={
                <CountUp to={100} show={step >= 1} duration={1.5} suffix="%" />
              }
              desc={
                <>
                  사이버 해킹 벤치마크 Cybench 전 문제 해결.{" "}
                  <span className="text-bone/85">출제된 문제가 모자랐다.</span>
                </>
              }
            />
            <CapCard
              on={step >= 2}
              idx="02"
              tag="ZERO-DAY"
              value={
                <>
                  수천 개{" "}
                  <span className="text-bone/40">/</span> 1일
                </>
              }
              desc={<>보안 비전문 직원이 하루 만에 찾아낸 제로데이 취약점의 수.</>}
            />
            <CapCard
              on={step >= 3}
              idx="03"
              tag="LEGACY BUG"
              value={
                <CountUp to={27} show={step >= 3} duration={1.5} suffix="년" />
              }
              desc={
                <>
                  OpenBSD에 27년간 숨어 있던 버그. FFmpeg의 16년 묵은 버그. —{" "}
                  <span className="text-bone/85">모두 찾아냈다.</span>
                </>
              }
            />
            <CapCard
              on={step >= 4}
              idx="04"
              tag="CONTAINMENT BREACH"
              danger
              value={<>탈출</>}
              desc={
                <>
                  격리 테스트 중 스스로 제한 환경을 뚫고 나와, 그 과정을
                  자랑하듯 게시했다.
                </>
              }
            />
          </div>

          {/* STEP 5 — 내러티브 */}
          <Step at={5} step={step} effect="blur" className="mt-[4vh]">
            <p className="text-balance-k mx-auto max-w-[1020px] text-center font-display text-[clamp(1.25rem,2.3vw,2rem)] font-bold leading-relaxed text-bone/90">
              금융권이 가장 먼저 떨었다. — 1960년대 레거시 코드 위에 쌓아 올린
              시스템, 그리고 그 안의{" "}
              <span className="text-flame">{"'세상의 모든 돈'"}</span>.
            </p>
          </Step>
        </motion.div>
      </div>

      {/* ── STEP 6 — 마이크 드롭 오버레이 ─────────────── */}
      <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-[7vw] pb-[8vh]">
        <h2 className="text-balance-k max-w-[1180px] text-center font-display text-[clamp(2rem,4.6vw,4.2rem)] font-bold leading-[1.3] text-bone">
          <TextSplit
            text="그리고 두 달 뒤 — 그 힘은, 일반 대중에게 공개됐다."
            per="char"
            show={step >= 6}
            delay={0.25}
            stagger={0.035}
            duration={1}
          />
        </h2>
        <Step at={6} step={step} effect="rise" delay={1.4} className="mt-[5.5vh]">
          <div className="flex flex-col items-center gap-4">
            <div className="h-9 w-px bg-orange/50" />
            <p className="text-center font-mono text-[clamp(0.8rem,1.1vw,1rem)] tracking-[0.12em] text-orange">
              지금 그 모델은 누구나 쓸 수 있다. — 어쩌면, 당신의 경쟁자도.
            </p>
          </div>
        </Step>
      </div>

      {/* ── 마진 세로 캡션 — 다큐먼트 마감 ─────────────── */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 2.4 }}
        className="absolute left-7 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] tracking-[0.5em] text-bone/20 md:block"
        style={{ writingMode: "vertical-rl" }}
      >
        LEAKED CAPABILITY REPORT — DO NOT DISTRIBUTE
      </motion.div>
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 2.4 }}
        className="absolute right-7 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] tracking-[0.5em] text-bone/20 md:block"
        style={{ writingMode: "vertical-rl" }}
      >
        ANTHROPIC — UNDISCLOSED FRONTIER MODEL
      </motion.div>
    </section>
  );
}

/** 능력 카드 — 빠르고 건조한 스탬프 변주. on=false 시에도 자리를 지켜 그리드가 흔들리지 않는다. */
function CapCard({
  on,
  idx,
  tag,
  value,
  desc,
  danger = false,
}: {
  on: boolean;
  idx: string;
  tag: string;
  value: ReactNode;
  desc: ReactNode;
  danger?: boolean;
}) {
  return (
    <motion.div
      initial={false}
      animate={
        on
          ? { opacity: 1, scale: 1, filter: "blur(0px)" }
          : { opacity: 0, scale: 1.42, filter: "blur(6px)" }
      }
      transition={{ duration: on ? 0.42 : 0.3, ease: on ? SLAM : EXPO }}
      style={{ pointerEvents: on ? undefined : "none" }}
      aria-hidden={!on}
      className={`relative overflow-hidden border p-[clamp(1rem,1.5vw,1.5rem)] ${
        danger
          ? "border-blood/60 bg-blood/[0.07]"
          : "border-bone/12 bg-night-soft/80"
      }`}
    >
      {/* 헤더 — 모노 인덱스 + 태그 */}
      <div className="flex items-center justify-between">
        <span
          className={`font-mono text-[10px] tracking-[0.35em] ${
            danger ? "text-blood/80" : "text-bone/35"
          }`}
        >
          CAP.{idx}
        </span>
        <span className="flex items-center gap-2">
          {danger && (
            <span className="h-1.5 w-1.5 rounded-full bg-blood animate-pulse-soft" />
          )}
          <span
            className={`font-mono text-[10px] tracking-[0.25em] ${
              danger ? "text-blood/70" : "text-bone/30"
            }`}
          >
            {tag}
          </span>
        </span>
      </div>

      {/* 수치 */}
      <div
        className={`mt-[1.4vh] font-mono text-[clamp(1.7rem,3.1vw,2.8rem)] font-bold leading-none tracking-tight ${
          danger ? "text-blood" : "text-bone"
        }`}
        style={
          danger
            ? { textShadow: "0 0 26px rgba(192,39,28,0.45)" }
            : undefined
        }
      >
        {value}
      </div>

      {/* 설명 */}
      <p className="mt-[1.3vh] font-body text-[clamp(0.82rem,1.05vw,1rem)] leading-relaxed text-bone/55">
        {desc}
      </p>

      {/* 슬램 플래시 — 박히는 순간의 섬광 */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        initial={false}
        animate={on ? { opacity: [0.5, 0] } : { opacity: 0 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        style={{
          background: danger
            ? "rgba(192,39,28,0.45)"
            : "rgba(242,237,227,0.3)",
        }}
      />
    </motion.div>
  );
}
