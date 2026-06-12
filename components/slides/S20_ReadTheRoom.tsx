"use client";

import { motion } from "framer-motion";
import type { SlideProps } from "@/components/deck/types";
import Step from "@/components/ui/Step";
import TextSplit from "@/components/ui/TextSplit";
import Kicker from "@/components/ui/Kicker";
import Particles from "@/components/ui/Particles";
import Grain from "@/components/ui/Grain";

const EXPO = [0.16, 1, 0.3, 1] as const;

type CenterKind = "head" | "heart" | "gut";

type Persona = {
  key: CenterKind;
  file: string;
  tab: string;
  watermark: string;
  title: string;
  sub: string;
  lead: string;
  rest: string;
  script: string;
};

const PERSONAS: readonly Persona[] = [
  {
    key: "head", file: "FILE A — HEAD TYPE", tab: "A · 머리형", watermark: "HEAD",
    title: "머리형 CFO", sub: "— 그는 불안을 데이터로 잠재운다",
    lead: "결론보다 근거 먼저.", rest: "숫자로 말하고, 검토할 시간을 줘라. 잡담은 짧게.",
    script: '"검토 자료를 미리 보내드리겠습니다."',
  },
  {
    key: "heart", file: "FILE B — HEART TYPE", tab: "B · 가슴형", watermark: "HEART",
    title: "가슴형 CFO", sub: "— 그는 숫자 전에 사람을 본다",
    lead: "안부, 시간, 진심.", rest: "관계가 계약서보다 먼저다. 이 결정이 '그의 위상'에 주는 의미를 말하라.",
    script: '"대표님이 계셔서 이 프로젝트가 가능했습니다."',
  },
  {
    key: "gut", file: "FILE C — GUT TYPE", tab: "C · 장형", watermark: "GUT",
    title: "장형 CFO", sub: "— 그는 첫 문장에서 당신을 판단한다",
    lead: "첫 문장에 결론.", rest: "확신 있는 어조. 변죽을 울리는 순간 진다. 주도권은 그에게 — 정면승부는 당신이.",
    script: '"핵심은 이것입니다. 결정은 대표님이 하십니다."',
  },
];

/** 세 중심의 라인 드로잉 아이콘 — S18 인체 점등과의 시각 연속성 */
function CenterIcon({ kind, active }: { kind: CenterKind; active: boolean }) {
  const draw = (d: string, delay: number, k: string) => (
    <motion.path
      key={k} d={d} fill="none" stroke="currentColor" strokeWidth={1.7}
      strokeLinecap="round" strokeLinejoin="round" initial={false}
      animate={{ pathLength: active ? 1 : 0, opacity: active ? 1 : 0 }}
      transition={{ duration: 1.1, delay: active ? delay : 0, ease: EXPO }}
    />
  );
  const dot = (cx: number, cy: number, r: number, delay: number, k: string) => (
    <motion.circle
      key={k} cx={cx} cy={cy} r={r} fill="currentColor" initial={false}
      animate={{ scale: active ? 1 : 0, opacity: active ? 1 : 0 }}
      transition={{ duration: 0.45, delay: active ? delay : 0, ease: [0.34, 1.2, 0.64, 1] }}
      style={{ transformBox: "fill-box", transformOrigin: "center" }}
    />
  );

  return (
    <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden>
      {kind === "head" && (
        <>
          {draw("M24 9 a15 15 0 1 1 -0.02 0", 0.15, "skull")}
          {draw("M17 22 L24 17 L31 23 M24 17 L24 28 M17 22 L24 28 L31 23", 0.5, "net")}
          {[[17, 22], [24, 17], [31, 23], [24, 28]].map(([cx, cy], i) =>
            dot(cx, cy, 1.9, 0.75 + i * 0.07, `n${i}`)
          )}
        </>
      )}
      {kind === "heart" && (
        <>
          {draw(
            "M24 37 C 15 29.8, 9.5 24.2, 9.5 17.9 C 9.5 13.2, 13 9.7, 17.2 9.7 C 20 9.7, 22.7 11.3, 24 14 C 25.3 11.3, 28 9.7, 30.8 9.7 C 35 9.7, 38.5 13.2, 38.5 17.9 C 38.5 24.2, 33 29.8, 24 37 Z",
            0.15,
            "outline"
          )}
          {draw("M15 22.5 H20 L22.5 18 L25.7 27 L28 22.5 H33", 0.7, "pulse")}
        </>
      )}
      {kind === "gut" && (
        <>
          {draw("M8.5 28 a15.5 15.5 0 0 1 31 0", 0.15, "arc-outer")}
          {draw("M13.8 28 a10.2 10.2 0 0 1 20.4 0", 0.4, "arc-inner")}
          {draw("M16.5 35 H31.5", 0.85, "base")}
          {dot(24, 28, 3.1, 0.7, "core")}
        </>
      )}
    </svg>
  );
}

/**
 * S20 — 내일 아침의 미팅. 실전 시뮬레이션.
 * STEP 0: 타이틀 — 내일 아침, 당신 앞에 앉을 CFO는 누구인가
 * STEP 1~3: CFO 페르소나 도시에(dossier) 카드 — 깊이감 있는 crossfade 교체
 * STEP 4: 디브리프 — 같은 보고서, 세 명의 독자. 오렌지 펀치.
 */
export default function S20_ReadTheRoom({ step }: SlideProps) {
  const current = Math.min(step, 3); // 0 = 카드 이전, 1..3 = 활성 페르소나
  const debrief = step >= 4;
  const marks = ["AM 09:00", ...PERSONAS.map((p) => p.watermark)];

  return (
    <section
      data-scene="s20"
      className="relative h-full w-full overflow-hidden bg-paper"
    >
      {/* ---------- 배경 레이어 ---------- */}
      <Particles mode="web" color="#d04a02" density={240} opacity={0.3} />

      {/* 원장 괘선 — 가로줄 + 마진 세로선 */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0 51px, #1a1610 51px 52px)",
        }}
      />
      <div aria-hidden className="absolute inset-y-0 left-[7vw] w-px bg-orange/15" />
      <div aria-hidden className="absolute inset-y-0 left-[calc(7vw+7px)] w-px bg-orange/[0.07]" />

      {/* 상단 라디얼 빛 / 하단 오렌지 새벽빛 (디브리프에서 차오름) */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(255,253,246,0.85), transparent 62%)",
        }}
      />
      <motion.div
        aria-hidden initial={false} animate={{ opacity: debrief ? 1 : 0.42 }}
        transition={{ duration: 1.6, ease: EXPO }}
        className="absolute inset-x-0 bottom-[-32vh] h-[62vh]"
        style={{
          background:
            "radial-gradient(ellipse 72% 52% at 50% 100%, rgba(208,74,2,0.14), rgba(208,74,2,0.04) 48%, transparent 72%)",
        }}
      />

      {/* 워터마크 — 시각(時刻) → 활성 중심의 영문 명 crossfade */}
      <div aria-hidden className="pointer-events-none absolute bottom-[9vh] right-[-1vw] select-none">
        {marks.map((m, i) => (
          <motion.div
            key={m} initial={false}
            animate={!debrief && current === i ? { opacity: 0.045, x: 0 } : { opacity: 0, x: 36 }}
            transition={{ duration: 1.2, ease: EXPO }}
            className="absolute bottom-0 right-0 font-display text-[26vh] font-black leading-none tracking-[-0.04em] whitespace-nowrap text-ink"
          >
            {m}
          </motion.div>
        ))}
      </div>

      {/* ---------- 콘텐츠 레이어 ---------- */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1500px] flex-col items-center px-[5vw] pb-[8vh] pt-[7vh]">
        {/* 킥커 — 마운트 자동 */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: EXPO }}
        >
          <Kicker tone="mute">ACT 5 — SIMULATION · TOMORROW 09:00 AM</Kicker>
        </motion.div>

        {/* STEP 0 — 타이틀. 디브리프에서 한 톤 가라앉는다 */}
        <motion.h1
          initial={false}
          animate={{ opacity: debrief ? 0.35 : 1 }}
          transition={{ duration: 0.9, ease: EXPO }}
          className="text-balance-k mt-[3.5vh] text-center font-display font-black leading-[1.16] tracking-[-0.02em] text-ink"
        >
          <div className="text-[clamp(1.9rem,4.2vw,3.9rem)]">
            <TextSplit text="내일 아침 — 당신 앞에 앉을" per="char" delay={0.4} stagger={0.05} />
          </div>
          <div className="text-[clamp(1.9rem,4.2vw,3.9rem)]">
            <TextSplit text="CFO는, 누구입니까." per="char" delay={0.85} stagger={0.055} />
          </div>
        </motion.h1>

        {/* STEP 1 — 페르소나 인덱스 탭 */}
        <Step at={1} step={step} effect="rise" className="mt-[3.5vh]">
          <div className="flex items-center gap-[3.2vw]">
            {PERSONAS.map((p, i) => {
              const revealed = step >= i + 1;
              const isOn = current === i + 1;
              return (
                <div key={p.key} className="flex flex-col items-center gap-2">
                  <motion.span
                    initial={false}
                    animate={{
                      opacity: isOn ? 1 : revealed ? 0.48 : 0.16,
                      y: isOn ? 0 : 2,
                    }}
                    transition={{ duration: 0.7, ease: EXPO }}
                    className={`font-mono text-[11px] tracking-[0.3em] md:text-xs ${
                      isOn ? "text-orange" : "text-ink"
                    }`}
                  >
                    {p.tab}
                  </motion.span>
                  <motion.span
                    initial={false}
                    animate={{ scaleX: isOn ? 1 : 0, opacity: isOn ? 1 : 0 }}
                    transition={{ duration: 0.8, ease: EXPO }}
                    className="h-px w-full origin-left bg-orange/80"
                  />
                </div>
              );
            })}
          </div>
        </Step>

        {/* 카드 스테이지 — 도시에 파일 더미 위에서 crossfade 교체 */}
        <div className="relative mt-[3vh] h-[clamp(300px,42vh,460px)] w-full max-w-[1060px]">
          {/* 밑장 — 종이 더미의 깊이 */}
          <Step at={1} step={step} effect="fade" delay={0.2} className="absolute inset-0">
            <div className="absolute inset-x-14 -bottom-5 top-12 rotate-[-1.6deg] rounded-md border border-ink/[0.07] bg-cream/60" />
            <div className="absolute inset-x-8 -bottom-2.5 top-7 rotate-[1.2deg] rounded-md border border-ink/10 bg-cream/80 shadow-sm" />
          </Step>

          {PERSONAS.map((p, i) => {
            const idx = i + 1;
            const isActive = step >= 1 && current === idx;
            const isPast = current > idx;
            const child = (delay: number) => ({
              initial: false as const,
              animate: isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 },
              transition: { duration: 0.75, delay: isActive ? delay : 0, ease: EXPO },
            });
            return (
              <motion.div
                key={p.key}
                initial={false}
                animate={
                  isActive
                    ? { opacity: 1, y: 0, scale: 1, rotate: 0, filter: "blur(0px)" }
                    : isPast
                      ? { opacity: 0, y: -38, scale: 0.9, rotate: -1.4, filter: "blur(8px)" }
                      : { opacity: 0, y: 54, scale: 1.045, rotate: 1, filter: "blur(8px)" }
                }
                transition={{ duration: 0.85, ease: EXPO }}
                style={{ zIndex: isActive ? 3 : isPast ? 1 : 2, pointerEvents: isActive ? undefined : "none" }}
                aria-hidden={!isActive}
                className="absolute inset-0 flex flex-col justify-center gap-[2.4vh] rounded-lg border border-ink/10 bg-cream px-[clamp(1.8rem,3.6vw,3.6rem)] py-[clamp(1.4rem,3vh,2.4rem)] shadow-[0_26px_70px_rgba(26,22,16,0.13)]"
              >
                {/* 파일 태그 — 우상단 */}
                <motion.div
                  {...child(0.5)}
                  className="absolute right-6 top-5 rotate-2 border border-ink/20 px-2.5 py-1 font-mono text-[10px] tracking-[0.25em] text-ink/50"
                >
                  {p.file}
                </motion.div>

                {/* 라벨 — 아이콘 글로우 + 페르소나 명 */}
                <div className="flex items-center gap-[1.6vw]">
                  <div className="relative flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-full border border-orange/35 bg-paper text-orange">
                    <motion.div
                      aria-hidden
                      initial={false}
                      animate={{ opacity: isActive ? 1 : 0, scale: isActive ? 1 : 0.7 }}
                      transition={{ duration: 1, delay: isActive ? 0.25 : 0, ease: EXPO }}
                      className="absolute -inset-4 rounded-full animate-pulse-soft"
                      style={{
                        background:
                          "radial-gradient(circle, rgba(208,74,2,0.28), rgba(208,74,2,0.08) 55%, transparent 72%)",
                      }}
                    />
                    <CenterIcon kind={p.key} active={isActive} />
                  </div>
                  <motion.div {...child(0.12)}>
                    <h3 className="font-display text-[clamp(1.45rem,2.5vw,2.25rem)] font-bold leading-tight text-ink">
                      {p.title}
                    </h3>
                    <p className="mt-1 font-display text-[clamp(0.98rem,1.5vw,1.3rem)] font-medium text-ink-soft">
                      {p.sub}
                    </p>
                  </motion.div>
                </div>

                {/* 헤어라인 */}
                <motion.div {...child(0.26)} className="flex items-center">
                  <span className="h-px w-14 bg-orange/60" />
                  <span className="h-px flex-1 bg-ink/10" />
                </motion.div>

                {/* 전략 */}
                <motion.div {...child(0.36)}>
                  <div className="font-mono text-[10px] tracking-[0.3em] text-mute">
                    전략 — STRATEGY
                  </div>
                  <p className="text-balance-k mt-2 text-[clamp(1.02rem,1.6vw,1.42rem)] leading-relaxed">
                    <span className="font-medium text-ink">{p.lead}</span>{" "}
                    <span className="text-ink-soft">{p.rest}</span>
                  </p>
                </motion.div>

                {/* 한 줄 스크립트 */}
                <motion.div {...child(0.5)}>
                  <div className="font-mono text-[10px] tracking-[0.3em] text-mute">
                    한 줄 스크립트 예시 — SCRIPT
                  </div>
                  <div className="mt-2 border-l-2 border-orange/80 bg-sand/60 px-5 py-3.5 font-mono text-[clamp(0.92rem,1.35vw,1.18rem)] text-ink/85">
                    {p.script}
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* ---------- STEP 4 — 디브리프 베일 ---------- */}
      <Step at={4} step={step} effect="blur" className="absolute inset-0 z-20">
        <div
          aria-hidden
          className="absolute inset-0 backdrop-blur-[7px]"
          style={{
            background:
              "linear-gradient(to bottom, rgba(247,243,234,0.93), rgba(247,243,234,0.8) 46%, rgba(247,243,234,0.95))",
          }}
        />
        <div className="relative mx-auto flex h-full max-w-[1500px] flex-col items-center justify-center px-[5vw] pb-[8vh] text-center">
          <Kicker tone="orange">DEBRIEF — ONE REPORT, THREE READERS</Kicker>

          <h2 className="text-balance-k mt-[5vh] font-display font-bold leading-[1.22] tracking-[-0.02em] text-ink">
            <div className="text-[clamp(1.9rem,4.3vw,3.9rem)]">
              <TextSplit text="같은 보고서도 — 읽는 사람에 따라," per="char" show={debrief} delay={0.25} stagger={0.04} />
            </div>
            <div className="text-[clamp(1.9rem,4.3vw,3.9rem)]">
              <TextSplit text="세 번 다시 써야 합니다." per="char" show={debrief} delay={0.7} stagger={0.05} />
            </div>
          </h2>

          <div className="relative mt-[6vh]">
            <motion.div
              aria-hidden initial={false} animate={{ opacity: debrief ? 1 : 0 }}
              transition={{ duration: 1.6, delay: debrief ? 1.4 : 0, ease: EXPO }}
              className="absolute -inset-x-16 -inset-y-8"
              style={{
                background:
                  "radial-gradient(ellipse 60% 70% at 50% 50%, rgba(208,74,2,0.1), transparent 70%)",
              }}
            />
            <p className="text-balance-k relative font-display text-[clamp(1.45rem,3vw,2.7rem)] font-black leading-[1.3] text-orange">
              <TextSplit
                text="AI는 보고서를 쓰고 — 당신은, 사람을 읽으십시오."
                per="char"
                show={debrief}
                delay={1.25}
                stagger={0.04}
              />
            </p>
          </div>

          <motion.div
            initial={false} animate={{ opacity: debrief ? 1 : 0, y: debrief ? 0 : 10 }}
            transition={{ duration: 1.1, delay: debrief ? 2.3 : 0, ease: EXPO }}
            className="mt-[6vh] font-mono text-[10px] tracking-[0.4em] text-ink/40 md:text-[11px]"
          >
            AI WRITES THE REPORT — YOU READ THE ROOM.
          </motion.div>
        </div>
      </Step>

      {/* ---------- 마진 모노 캡션 ---------- */}
      <motion.div
        aria-hidden initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.4, delay: 1.8 }}
        className="absolute left-7 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] tracking-[0.5em] text-ink/30 md:block"
        style={{ writingMode: "vertical-rl" }}
      >
        ACT 5 — READING PEOPLE, IN PRACTICE
      </motion.div>
      <motion.div
        aria-hidden initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.4, delay: 1.8 }}
        className="absolute right-7 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] tracking-[0.5em] text-ink/30 md:block"
        style={{ writingMode: "vertical-rl" }}
      >
        S.20 — TOMORROW MORNING · ONE TABLE, THREE ENGINES
      </motion.div>
      <motion.div
        aria-hidden initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.2 }}
        className="absolute right-[5vw] top-[6vh] font-mono text-[10px] tracking-[0.3em] text-ink/35"
      >
        DOSSIER 20 / 23
      </motion.div>

      <Grain opacity={0.045} />
    </section>
  );
}
