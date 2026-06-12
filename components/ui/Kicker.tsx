"use client";

/**
 * 씬 상단 모노 라벨 — 가는 라인 + 트래킹 넓은 대문자.
 * tone: 슬라이드 배경에 맞춰 선택.
 */
export default function Kicker({
  tone = "ink",
  children,
  className = "",
}: {
  tone?: "ink" | "orange" | "bone" | "mute";
  children: React.ReactNode;
  className?: string;
}) {
  const color =
    tone === "orange"
      ? "text-orange"
      : tone === "bone"
        ? "text-bone/70"
        : tone === "mute"
          ? "text-mute"
          : "text-ink/60";
  const line =
    tone === "orange"
      ? "bg-orange/70"
      : tone === "bone"
        ? "bg-bone/40"
        : "bg-ink/30";

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className={`h-px w-10 ${line}`} />
      <span
        className={`font-mono text-[11px] md:text-xs tracking-[0.35em] uppercase ${color}`}
      >
        {children}
      </span>
    </div>
  );
}
