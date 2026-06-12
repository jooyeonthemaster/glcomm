"use client";

import { motion } from "framer-motion";
import type { SlideProps } from "@/components/deck/types";
import Particles from "@/components/ui/Particles";
import TextSplit from "@/components/ui/TextSplit";
import Step from "@/components/ui/Step";
import Kicker from "@/components/ui/Kicker";
import Grain from "@/components/ui/Grain";

const EXPO = [0.16, 1, 0.3, 1] as const;

/** 미답의 답란에서 점멸하는 캐럿 — '아직 쓰이지 않은 숫자'의 긴장감. hot=오렌지 점등 */
function Caret({
  on,
  hot = false,
  className = "",
}: {
  on: boolean;
  hot?: boolean;
  className?: string;
}) {
  return (
    <motion.span
      aria-hidden
      initial={false}
      animate={on ? { opacity: [1, 1, 0, 0] } : { opacity: 0 }}
      transition={
        on
          ? { duration: 1.1, repeat: Infinity, ease: "linear", times: [0, 0.5, 0.5, 1] }
          : { duration: 0.25 }
      }
      className={`inline-block w-[2px] transition-colors duration-700 ${
        hot ? "bg-orange" : "bg-ink/55"
      } ${className}`}
    />
  );
}

/** 질문 상단의 모노 라벨 행 — Q 번호 + 점선 리더 + 빈 답란(%). hot(STEP 3)이면 답란이 오렌지로 점등 */
function QuestionLabel({ no, caretOn, hot }: { no: string; caretOn: boolean; hot: boolean }) {
  return (
    <div className="flex w-full max-w-[720px] items-end gap-5">
      <span
        className={`font-mono text-[12px] tracking-[0.4em] transition-colors duration-700 md:text-[13px] ${
          hot ? "text-orange/90" : "text-ink/55"
        }`}
      >
        {no}
      </span>
      <span className="mb-[0.35em] flex-1 border-b border-dashed border-ink/20" />
      <span
        className={`flex items-end gap-2 font-mono text-[12px] tracking-[0.2em] transition-colors duration-700 ${
          hot ? "text-orange" : "text-mute"
        }`}
      >
        <span
          className={`relative inline-block h-[1.25em] w-16 border-b transition-colors duration-700 ${
            hot ? "border-orange/80" : "border-ink/35"
          }`}
        >
          <Caret on={caretOn} hot={hot} className="absolute bottom-[3px] left-1 h-[0.95em]" />
        </span>
        %
      </span>
    </div>
  );
}

/**
 * S03 — 두 가지 질문. 좌측 정렬 에디토리얼.
 * STEP 0: 리드 (자동)
 * STEP 1: 오렌지 수직선 드로잉 + 질문 1 (Q.01)
 * STEP 2: 질문 2 (Q.02 — '당신이라서' 오렌지) · 두 질문 잔류
 * STEP 3: 마무리 모노 캡션 (페이오프 — 두 답란이 오렌지로 점등하며 호응)
 */
export default function S03_TwoQuestions({ step }: SlideProps) {
  return (
    <section
      data-scene="s03"
      className="relative h-full w-full overflow-hidden bg-paper"
    >
      {/* ── 배경 레이어 ───────────────────────────────── */}
      <Particles mode="dust" color="#d04a02" density={240} opacity={0.38} />

      {/* 좌상단 웜 라디얼 — 종이에 스민 잉크 */}
      <div
        aria-hidden
        className="absolute -left-[16vw] -top-[24vh] h-[72vh] w-[58vw]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(208,74,2,0.07), rgba(208,74,2,0.02) 50%, transparent 70%)",
        }}
      />

      {/* 원장(ledger) 괘선 — S01과 이어지는 회계의 질감 */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0 47px, #1a1610 47px 48px)",
        }}
      />

      {/* 워터마크 % 1 — 우측 거대 채움. 질문이 시작되면 짙어진다 */}
      <div className="absolute right-[-5vw] top-1/2 -translate-y-1/2 select-none">
        <motion.div
          aria-hidden
          initial={false}
          animate={{ opacity: step >= 1 ? 1 : 0.45 }}
          transition={{ duration: 1.8, ease: EXPO }}
          className="-rotate-6 font-display text-[clamp(22rem,38vw,42rem)] font-black leading-none text-ink/[0.04]"
        >
          %
        </motion.div>
      </div>

      {/* 워터마크 % 2 — 좌하단 아웃라인. 두 번째 질문과 함께 떠오른다 */}
      <div className="absolute bottom-[11vh] left-[1vw] select-none">
        <motion.div
          aria-hidden
          initial={false}
          animate={{ opacity: step >= 2 ? 1 : 0 }}
          transition={{ duration: 1.6, ease: EXPO }}
          className="rotate-6 font-display text-[clamp(9rem,16vw,17rem)] font-black leading-none"
          style={{ WebkitTextStroke: "1.5px rgba(26,22,16,0.09)", color: "transparent" }}
        >
          %
        </motion.div>
      </div>

      {/* ── 콘텐츠 레이어 ─────────────────────────────── */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1760px] flex-col justify-center px-[5vw] pb-[8vh]">
        {/* 킥커 (마운트 자동) */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: EXPO }}
        >
          <Kicker tone="ink">PROLOGUE — TWO QUESTIONS</Kicker>
        </motion.div>

        {/* STEP 0 — 리드. 질문이 시작되면 한 톤 물러난다 */}
        <motion.div
          initial={{ opacity: 0, y: 28, filter: "blur(10px)" }}
          animate={{
            opacity: step >= 1 ? 0.55 : 1,
            y: 0,
            filter: "blur(0px)",
          }}
          transition={{ duration: 1.1, ease: EXPO }}
          className="mt-[3.5vh]"
        >
          <p className="text-balance-k font-display text-[clamp(1.25rem,2.1vw,1.9rem)] font-bold leading-relaxed text-ink">
            시작하기 전에 — 두 가지만 묻겠습니다.
          </p>
        </motion.div>

        {/* 질문 블록 — 좌측 오렌지 수직선이 STEP 1에서 위→아래로 그어진다 */}
        <div className="relative mt-[6vh]">
          <motion.div
            aria-hidden
            initial={false}
            animate={{ scaleY: step >= 1 ? 1 : 0, opacity: step >= 1 ? 1 : 0 }}
            transition={{ duration: 1.3, ease: EXPO }}
            className="absolute bottom-0 left-0 top-0 w-[2px] origin-top bg-orange"
          />
          {/* 펜 끝 — 선이 다 그어진 자리의 잉크 점 (S01 서명 모티프의 에코) */}
          <motion.div
            aria-hidden
            initial={false}
            animate={step >= 1 ? { scale: 1, opacity: 0.9 } : { scale: 0, opacity: 0 }}
            transition={{ duration: 0.4, delay: step >= 1 ? 1.15 : 0, ease: EXPO }}
            className="absolute -bottom-[3px] -left-[3px] h-2 w-2 rounded-full bg-orange"
          />

          <div className="flex flex-col gap-[5vh] pl-[3.5vw]">
            {/* STEP 1 — 질문 1 */}
            <div>
              <Step at={1} step={step} effect="left" className="mb-[2vh]">
                <QuestionLabel no="Q.01" caretOn={step === 1 || step >= 3} hot={step >= 3} />
              </Step>
              <h2 className="font-display text-[clamp(2.2rem,4.6vw,5rem)] font-bold leading-[1.16] tracking-[-0.01em] text-ink">
                <span className="block">
                  <TextSplit
                    text="당신의 업무 중, AI가 대신할 수 있는 일은"
                    per="char"
                    show={step >= 1}
                    stagger={0.028}
                    delay={0.12}
                  />
                </span>
                <span className="block">
                  <TextSplit
                    text="몇 퍼센트입니까."
                    per="char"
                    show={step >= 1}
                    stagger={0.028}
                    delay={0.64}
                  />
                </span>
              </h2>
            </div>

            {/* STEP 2 — 질문 2 ('당신이라서' 오렌지) */}
            <div>
              <Step at={2} step={step} effect="left" className="mb-[2vh]">
                <QuestionLabel no="Q.02" caretOn={step >= 2} hot={step >= 3} />
              </Step>
              <h2 className="font-display text-[clamp(2.2rem,4.6vw,5rem)] font-bold leading-[1.16] tracking-[-0.01em] text-ink">
                <span className="block">
                  <TextSplit
                    text="그리고 —"
                    per="char"
                    show={step >= 2}
                    stagger={0.028}
                    delay={0.12}
                  />{" "}
                  <span className="text-orange">
                    <TextSplit
                      text="'당신이라서'"
                      per="char"
                      show={step >= 2}
                      stagger={0.028}
                      delay={0.24}
                    />
                  </span>{" "}
                  <TextSplit
                    text="가능한 일은,"
                    per="char"
                    show={step >= 2}
                    stagger={0.028}
                    delay={0.44}
                  />
                </span>
                <span className="block">
                  <TextSplit
                    text="몇 퍼센트입니까."
                    per="char"
                    show={step >= 2}
                    stagger={0.028}
                    delay={0.62}
                  />
                </span>
              </h2>
            </div>
          </div>
        </div>

        {/* STEP 3 — 마무리 모노 캡션 (씬의 페이오프 — 빔프로젝터 판독 가능 크기, '두 숫자'는 답란 점등과 호응) */}
        <Step at={3} step={step} effect="rise" delay={0.1} className="mt-[5.5vh] pl-[3.5vw]">
          <div className="flex items-start gap-5">
            <span aria-hidden className="mt-[0.9em] h-[2px] w-10 shrink-0 bg-orange" />
            <p className="font-mono text-[clamp(1.05rem,1.5vw,1.5rem)] leading-[1.9] tracking-[0.04em] text-ink">
              강의가 끝나면, <span className="text-orange">두 숫자</span>가 모두 달라져 있을
              겁니다.
              <br />
              <span className="text-ink/80">끝까지 자신에게 물으며 따라오십시오.</span>
            </p>
          </div>
        </Step>
      </div>

      {/* 우측 마진 세로 캡션 — 모노 마감 */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 1.6 }}
        className="absolute right-7 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] tracking-[0.5em] text-ink/30 md:block"
        style={{ writingMode: "vertical-rl" }}
      >
        TWO QUESTIONS — TWO NUMBERS WILL CHANGE
      </motion.div>

      <Grain opacity={0.045} />
    </section>
  );
}
