"use client";

import { motion, type TargetAndTransition } from "framer-motion";
import type { ReactNode } from "react";

const EXPO = [0.16, 1, 0.3, 1] as const;

export type StepEffect =
  | "rise" // 아래에서 떠오름 + 블러 해제 (기본)
  | "fade" // 단순 페이드
  | "blur" // 제자리 블러 해제
  | "scale" // 살짝 커지며 등장
  | "left" // 왼쪽에서
  | "right" // 오른쪽에서
  | "stamp" // 도장 찍힘 (크게→제자리, 회전)
  | "drop"; // 위에서 떨어짐 (묵직)

const HIDDEN: Record<StepEffect, TargetAndTransition> = {
  rise: { opacity: 0, y: 42, filter: "blur(8px)" },
  fade: { opacity: 0 },
  blur: { opacity: 0, filter: "blur(14px)" },
  scale: { opacity: 0, scale: 0.92, filter: "blur(6px)" },
  left: { opacity: 0, x: -56, filter: "blur(6px)" },
  right: { opacity: 0, x: 56, filter: "blur(6px)" },
  stamp: { opacity: 0, scale: 1.9, rotate: -10, filter: "blur(4px)" },
  drop: { opacity: 0, y: -64, scale: 1.06, filter: "blur(8px)" },
};

const SHOWN: Record<StepEffect, TargetAndTransition> = {
  rise: { opacity: 1, y: 0, filter: "blur(0px)" },
  fade: { opacity: 1 },
  blur: { opacity: 1, filter: "blur(0px)" },
  scale: { opacity: 1, scale: 1, filter: "blur(0px)" },
  left: { opacity: 1, x: 0, filter: "blur(0px)" },
  right: { opacity: 1, x: 0, filter: "blur(0px)" },
  stamp: { opacity: 1, scale: 1, rotate: -4, filter: "blur(0px)" },
  drop: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
};

/**
 * 클릭 스텝 게이트 — 덱의 핵심 프리미티브.
 * step >= at 이면 등장, until 이 주어지면 step >= until 에서 퇴장.
 * 퇴장한 요소는 pointer-events 만 끄고 자리를 유지한다(레이아웃 시프트 방지).
 * 자리 자체를 비워야 하면 ghost=false (display 까지 제어).
 */
export default function Step({
  at,
  step,
  until,
  effect = "rise",
  duration,
  delay = 0,
  ghost = true,
  className = "",
  children,
}: {
  at: number;
  step: number;
  until?: number;
  effect?: StepEffect;
  duration?: number;
  delay?: number;
  ghost?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  const on = step >= at && (until === undefined || step < until);
  const past = until !== undefined && step >= until;
  const dur =
    duration ?? (effect === "stamp" ? 0.55 : effect === "fade" ? 0.8 : 1.05);

  return (
    <motion.div
      initial={false}
      animate={on ? SHOWN[effect] : past ? { opacity: 0, filter: "blur(10px)", y: -24 } : HIDDEN[effect]}
      transition={{
        duration: on ? dur : 0.45,
        delay: on ? delay : 0,
        ease: effect === "stamp" && on ? [0.34, 1.2, 0.64, 1] : EXPO,
      }}
      className={className}
      style={{
        pointerEvents: on ? undefined : "none",
        ...(ghost ? {} : { display: on ? undefined : "none" }),
      }}
      aria-hidden={!on}
    >
      {children}
    </motion.div>
  );
}
