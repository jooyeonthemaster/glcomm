"use client";

import { motion } from "framer-motion";

/**
 * 폴라로이드 프레임 사진 — 오리진 스토리(1994) 연출용.
 * show 시 책상에 던져 놓듯 등장 (낙하 + 회전 정착).
 */
export default function Polaroid({
  src,
  caption,
  show,
  rotate = -3,
  delay = 0,
  className = "",
}: {
  src: string;
  caption?: string;
  show: boolean;
  rotate?: number;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={`bg-cream p-3 pb-4 shadow-[0_18px_50px_rgba(26,22,16,0.28)] ${className}`}
      initial={false}
      animate={
        show
          ? { opacity: 1, y: 0, scale: 1, rotate, filter: "blur(0px)" }
          : { opacity: 0, y: -90, scale: 1.15, rotate: rotate * 3, filter: "blur(6px)" }
      }
      transition={{
        duration: 0.7,
        delay: show ? delay : 0,
        ease: [0.22, 1.1, 0.36, 1],
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={caption ?? ""}
        draggable={false}
        className="aspect-square w-full object-cover"
      />
      {caption && (
        <div className="pt-3 text-center font-mono text-[11px] tracking-[0.18em] text-ink-soft">
          {caption}
        </div>
      )}
    </motion.div>
  );
}
