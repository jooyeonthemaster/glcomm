"use client";

import { motion } from "framer-motion";

const EXPO = [0.16, 1, 0.3, 1] as const;

/**
 * 클립 와이프 + 켄번즈 이미지 리빌.
 * show 가 true 가 되는 순간: clip-path 와이프로 드러나며 이미지가 미세하게 줌아웃.
 * dir: 와이프 방향.
 */
export default function ImageReveal({
  src,
  alt = "",
  show,
  dir = "up",
  delay = 0,
  duration = 1.2,
  kenburns = true,
  className = "",
  imgClassName = "",
}: {
  src: string;
  alt?: string;
  show: boolean;
  dir?: "up" | "down" | "left" | "right";
  delay?: number;
  duration?: number;
  kenburns?: boolean;
  className?: string;
  imgClassName?: string;
}) {
  const clipHidden =
    dir === "up"
      ? "inset(100% 0% 0% 0%)"
      : dir === "down"
        ? "inset(0% 0% 100% 0%)"
        : dir === "left"
          ? "inset(0% 100% 0% 0%)"
          : "inset(0% 0% 0% 100%)";

  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={false}
      animate={{
        clipPath: show ? "inset(0% 0% 0% 0%)" : clipHidden,
        opacity: show ? 1 : 0,
      }}
      transition={{ duration, delay: show ? delay : 0, ease: EXPO }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <motion.img
        src={src}
        alt={alt}
        draggable={false}
        className={`h-full w-full object-cover ${imgClassName}`}
        initial={false}
        animate={{ scale: show ? 1 : kenburns ? 1.18 : 1 }}
        transition={{ duration: duration * 1.4, delay: show ? delay : 0, ease: EXPO }}
      />
    </motion.div>
  );
}
