"use client";

import Step from "./Step";

/**
 * 거대 도장 — "질문이 틀렸다." 류의 선언 비트.
 * Step(effect="stamp") 위에 도장 시각(두꺼운 보더, 기울어짐)을 입힌 헬퍼.
 */
export default function Stamp({
  at,
  step,
  until,
  tone = "orange",
  sub,
  className = "",
  children,
}: {
  at: number;
  step: number;
  until?: number;
  tone?: "orange" | "blood" | "ink";
  sub?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const border =
    tone === "orange"
      ? "border-orange text-orange"
      : tone === "blood"
        ? "border-blood text-blood"
        : "border-ink text-ink";

  return (
    <Step at={at} step={step} until={until} effect="stamp" className={className}>
      <div className="inline-flex flex-col items-center gap-3">
        <span
          className={`inline-block border-[5px] md:border-[7px] ${border} px-[0.5em] py-[0.18em] font-display font-black leading-none tracking-tight`}
          style={{ borderRadius: "0.08em" }}
        >
          {children}
        </span>
        {sub && (
          <span className={`font-mono text-[10px] md:text-xs tracking-[0.3em] uppercase opacity-70 ${tone === "orange" ? "text-orange" : tone === "blood" ? "text-blood" : "text-ink"}`}>
            {sub}
          </span>
        )}
      </div>
    </Step>
  );
}
