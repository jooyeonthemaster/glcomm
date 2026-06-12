"use client";

import { useEffect, useRef, useState } from "react";
import { animate } from "framer-motion";

/**
 * 클릭 스텝 구동 카운트업. show=true 가 되는 순간 0(또는 from)→to.
 * 천단위 콤마, 소수점, prefix/suffix 지원. tabular-nums 자동.
 */
export default function CountUp({
  to,
  from = 0,
  show,
  duration = 1.8,
  decimals = 0,
  prefix = "",
  suffix = "",
  className = "",
}: {
  to: number;
  from?: number;
  show: boolean;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const [val, setVal] = useState(from);
  const played = useRef(false);

  useEffect(() => {
    if (!show) return;
    if (played.current) return;
    played.current = true;
    const controls = animate(from, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setVal(v),
    });
    return () => controls.stop();
  }, [show, from, to, duration]);

  const fmt = val.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span className={`tabular-nums ${className}`}>
      {prefix}
      {fmt}
      {suffix}
    </span>
  );
}
