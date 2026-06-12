"use client";

import { motion } from "framer-motion";
import type { SlideProps } from "@/components/deck/types";
import Step from "@/components/ui/Step";
import TextSplit from "@/components/ui/TextSplit";
import Kicker from "@/components/ui/Kicker";
import Particles from "@/components/ui/Particles";
import Grain from "@/components/ui/Grain";

const EXPO = [0.16, 1, 0.3, 1] as const;

type WinnerCard = {
  /** 이 카드가 뒤집히는 스텝 */
  at: number;
  rank: string;
  rankClass: string;
  label: string;
  nameLead: string;
  role: string;
  desc: string;
  tilt: number;
  baseH: string;
  baseNo: string;
  delay: number;
};

/* 시상대 배치: [3RD, 1ST, PRIZE] — 플립 순서는 1ST(1) → 3RD(2) → PRIZE(3) */
const CARDS: WinnerCard[] = [
  {
    at: 2,
    rank: "3RD",
    rankClass: "text-[clamp(2.3rem,3.6vw,3.4rem)]",
    label: "THIRD PLACE",
    nameLead: "미할 네도시트코 — ",
    role: "심장내과 전문의.",
    desc: "환자 맞춤 설명·사후관리 서비스 제작.",
    tilt: -1.4,
    baseH: "h-[4.8vh]",
    baseNo: "03",
    delay: 0.85,
  },
  {
    at: 1,
    rank: "1ST",
    rankClass: "text-[clamp(2.3rem,3.6vw,3.4rem)]",
    label: "FIRST PLACE",
    nameLead: "마이 브라운 — ",
    role: "변호사.",
    desc: "개인 상해 전문. 건축 인허가 법규를 자동 분석하는 'CrossBeam' 으로 우승.",
    tilt: 0.9,
    baseH: "h-[8vh]",
    baseNo: "01",
    delay: 0.6,
  },
  {
    at: 3,
    rank: "PRIZE",
    rankClass: "text-[clamp(1.45rem,2.3vw,2.1rem)]",
    label: "CREATIVITY PRIZE",
    nameLead: "아셉 바그야 — ",
    role: "전자음악가.",
    desc: "AI 반주를 실시간 제어하는 앱으로 창의상.",
    tilt: 1.7,
    baseH: "h-[2.8vh]",
    baseNo: "PR",
    delay: 1.1,
  },
];

/** 시상대 위 수상자 카드 — 클릭마다 rotateY 플립으로 정체가 공개된다. */
function PodiumCard({ card, flipped }: { card: WinnerCard; flipped: boolean }) {
  return (
    <div className="flex w-[clamp(170px,15vw,240px)] shrink-0 flex-col items-center">
      {/* 카드 — 마운트 인트로(1회성) → 플립은 step 구동 */}
      <motion.div
        initial={{ opacity: 0, y: 64, filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 1.15, delay: card.delay, ease: EXPO }}
        className="relative w-full"
        style={{ rotate: card.tilt }}
      >
        {/* 플립 순간 — 오렌지 펄스 (1회 발화, 양방향 안전) */}
        <motion.div
          aria-hidden
          initial={false}
          animate={
            flipped
              ? { opacity: [0, 0.85, 0], scale: [0.7, 1.12, 1.3] }
              : { opacity: 0, scale: 0.7 }
          }
          transition={
            flipped
              ? { duration: 1.1, times: [0, 0.3, 1], ease: "easeOut" }
              : { duration: 0.3 }
          }
          className="pointer-events-none absolute -inset-8 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(208,74,2,0.22), transparent 65%)",
          }}
        />

        {/* 미세 스케일 펀치 */}
        <motion.div
          initial={false}
          animate={flipped ? { scale: [0.97, 1.04, 1] } : { scale: 1 }}
          transition={
            flipped
              ? { duration: 0.8, times: [0, 0.45, 1], ease: EXPO }
              : { duration: 0.5, ease: EXPO }
          }
        >
          <div style={{ perspective: 1400 }}>
            <motion.div
              initial={false}
              animate={flipped ? { rotateY: 180, y: -8 } : { rotateY: 0, y: 0 }}
              transition={{ duration: 0.95, ease: EXPO }}
              className="relative aspect-[3/4.1] w-full"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* 앞면 — 메달 랭크 */}
              <div
                className="absolute inset-0 flex flex-col items-center justify-center rounded-[3px] border border-ink/20 bg-cream shadow-[0_18px_40px_-18px_rgba(26,22,16,0.35)]"
                style={{
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                }}
              >
                <div className="absolute inset-[7px] rounded-[2px] border border-ink/10" />
                <div className="absolute left-1/2 top-1/2 aspect-square h-[46%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink/[0.09]" />
                <div className="absolute left-1/2 top-1/2 aspect-square h-[38%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-ink/[0.07]" />
                <div className="absolute top-4 font-mono text-[9px] tracking-[0.3em] text-mute">
                  ANTHROPIC HACKATHON
                </div>
                <div
                  className={`font-mono font-bold tracking-[-0.04em] text-ink ${card.rankClass}`}
                >
                  {card.rank}
                </div>
                <div className="mt-2 font-mono text-[9px] tracking-[0.35em] text-mute">
                  {card.label}
                </div>
                <div className="absolute bottom-4 font-mono text-[9px] tracking-[0.3em] text-ink/40">
                  2026. 02
                </div>
              </div>

              {/* 뒷면 — 수상자의 정체 */}
              <div
                className="absolute inset-0 flex flex-col rounded-[3px] border border-ink/20 bg-cream p-5 text-left shadow-[0_18px_40px_-18px_rgba(26,22,16,0.35)]"
                style={{
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
              >
                <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.3em] text-mute">
                  <span>{card.rank}</span>
                  <span>{card.label}</span>
                </div>
                <div className="my-auto">
                  <h3 className="font-display text-[clamp(1.05rem,1.45vw,1.3rem)] font-black leading-snug text-ink">
                    {card.nameLead}
                    <span className="text-orange">{card.role}</span>
                  </h3>
                  <p className="mt-3 text-[clamp(0.78rem,0.95vw,0.92rem)] leading-relaxed text-ink-soft">
                    {card.desc}
                  </p>
                </div>
                <div className="h-px w-8 bg-ink/20" />
                <div
                  aria-hidden
                  className="pointer-events-none absolute bottom-1 right-2 select-none font-mono text-[2.6rem] font-bold text-ink/[0.05]"
                >
                  {card.rank}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* 시상대 단 — 사선 해칭의 종이 블록 */}
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: card.delay + 0.18, ease: EXPO }}
        className={`relative mt-2 w-[86%] border border-b-0 border-ink/15 bg-sand/70 ${card.baseH}`}
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, rgba(26,22,16,0.05) 0 1px, transparent 1px 7px)",
        }}
      >
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-mono text-[clamp(0.7rem,0.9vw,0.85rem)] font-bold tracking-[0.25em] text-ink/25">
          {card.baseNo}
        </span>
      </motion.div>
    </div>
  );
}

/**
 * S10 — 반전의 명단. 시상대 연출.
 * STEP 0: 킥커 + 타이틀 + 카드 3장(앞면) 등장 (자동)
 * STEP 1~3: 카드가 한 장씩 뒤집히며 수상자의 정체 공개 (1ST → 3RD → PRIZE)
 * STEP 4: 펀치 — 다섯 명 중 개발자는 단 한 명
 * STEP 5: 정리 — '빌더(Builder)'의 탄생 + 인용 캡션
 */
export default function S10_Hackathon({ step }: SlideProps) {
  return (
    <section
      data-scene="s10"
      className="relative h-full w-full overflow-hidden bg-paper"
    >
      {/* ── 배경 레이어 ── */}
      <Particles mode="dust" color="#d04a02" density={260} opacity={0.4} />
      {/* 상단 스포트라이트 — 시상대를 비추는 빛 */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-[-30vh] h-[75vh]"
        style={{
          background:
            "radial-gradient(ellipse 42% 55% at 50% 0%, rgba(208,74,2,0.11), rgba(208,74,2,0.03) 50%, transparent 72%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-[-40vh] h-[60vh]"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 100%, rgba(208,74,2,0.07), transparent 70%)",
        }}
      />
      {/* 원장 가로 괘선 + 좌우 마진 세로 괘선 */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0 47px, #1a1610 47px 48px)",
        }}
      />
      <div aria-hidden className="absolute left-[7%] top-0 h-full w-px bg-ink/[0.07]" />
      <div aria-hidden className="absolute left-[calc(7%+6px)] top-0 h-full w-px bg-ink/[0.04]" />
      <div aria-hidden className="absolute right-[7%] top-0 h-full w-px bg-ink/[0.07]" />
      {/* 거대 워터마크 — 스텝마다 미세 패럴랙스 */}
      <motion.div
        aria-hidden
        initial={false}
        animate={{ x: step * -14 }}
        transition={{ duration: 1.3, ease: EXPO }}
        className="pointer-events-none absolute inset-x-0 top-[15%] select-none whitespace-nowrap text-center font-display text-[clamp(8rem,16vw,16rem)] font-black tracking-[0.02em] text-ink/[0.035]"
      >
        HACKATHON
      </motion.div>

      {/* ── 콘텐츠 레이어 ── */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1500px] flex-col px-[5vw] pb-[9vh] pt-[5vh]">
        {/* STEP 0 — 킥커 + 타이틀 (펀치 비트에서 한 톤 가라앉음) */}
        <motion.div
          initial={false}
          animate={{
            opacity: step >= 4 ? 0.4 : 1,
            scale: step >= 4 ? 0.96 : 1,
          }}
          transition={{ duration: 0.9, ease: EXPO }}
          className="shrink-0 text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease: EXPO }}
            className="flex justify-center"
          >
            <Kicker tone="ink">
              ACT 2 — 반전의 명단 · ANTHROPIC HACKATHON 2026. 02
            </Kicker>
          </motion.div>
          <h2 className="text-balance-k mt-[2.2vh] font-display text-[clamp(1.5rem,2.7vw,2.5rem)] font-bold leading-[1.18] tracking-[-0.01em] text-ink">
            <TextSplit
              text="세계 최대 AI 기업이 연 코딩 대회 — 그 시상대."
              per="word"
              delay={0.4}
              stagger={0.08}
            />
          </h2>
        </motion.div>

        {/* STEP 1~3 — 시상대: 카드가 한 장씩 뒤집힌다 */}
        <motion.div
          initial={false}
          animate={{
            scale: step >= 4 ? 0.85 : 1,
            y: step >= 4 ? -14 : 0,
            opacity: step >= 5 ? 0.55 : 1,
            filter: step >= 5 ? "saturate(0.6)" : "saturate(1)",
          }}
          transition={{ duration: 1, ease: EXPO }}
          className="flex min-h-0 flex-1 items-end justify-center gap-[3vw] pb-[1vh] pt-[2.5vh]"
        >
          {CARDS.map((card) => (
            <PodiumCard key={card.rank} card={card} flipped={step >= card.at} />
          ))}
        </motion.div>

        {/* STEP 4 — 펀치: 씬의 클라이맥스. 타이틀·카드보다 명확히 한 체급 위 */}
        <div className="shrink-0 pt-[2vh] text-center">
          <motion.div
            initial={false}
            animate={
              step >= 4
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 24, scale: 0.97 }
            }
            transition={{ duration: 1, ease: EXPO }}
            className="font-display text-[clamp(2rem,4.4vw,4rem)] font-black leading-[1.16] tracking-[-0.015em] text-ink"
          >
            <TextSplit
              text="수상자 다섯 명 중 —"
              per="char"
              show={step >= 4}
              stagger={0.03}
              className="block"
            />
            <TextSplit
              text="전문 개발자는, 단 한 명이었다."
              per="char"
              show={step >= 4}
              delay={0.35}
              stagger={0.03}
              className="block"
            />
          </motion.div>

          {/* STEP 5 — 정리 + 인용 캡션 */}
          <Step at={5} step={step} effect="rise" delay={0.1} className="mt-[2vh]">
            <p className="text-balance-k font-display text-[clamp(1.15rem,2.1vw,1.85rem)] font-bold leading-relaxed text-ink-soft">
              {"개발자들의 잔치에서 비개발자가 우승하는 시대. "}
              <span className="text-orange">{"— '빌더(Builder)'의 탄생."}</span>
            </p>
            <p className="mt-[1.8vh] font-mono text-[10.5px] tracking-[0.14em] text-mute md:text-[11.5px]">
              {'"코딩은 상당 부분 해결된 문제다." — 보리스 체르니, 클로드 코드 총괄'}
            </p>
          </Step>
        </div>
      </div>

      {/* ── 마진 세로 캡션 ── */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 1.8 }}
        className="absolute left-7 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] tracking-[0.5em] text-ink/30 md:block"
        style={{ writingMode: "vertical-rl" }}
      >
        ACT 2 — WRONG QUESTION
      </motion.div>
      <motion.div
        aria-hidden
        initial={false}
        animate={{ opacity: step >= 4 ? 1 : 0 }}
        transition={{ duration: 1.2, ease: EXPO }}
        className="absolute right-7 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] tracking-[0.5em] text-ink/30 md:block"
        style={{ writingMode: "vertical-rl" }}
      >
        FIVE WINNERS — ONE PROFESSIONAL DEVELOPER
      </motion.div>

      <Grain opacity={0.045} />
    </section>
  );
}
