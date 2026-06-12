"use client";

import { Fragment } from "react";
import { motion } from "framer-motion";

/**
 * 단어/글자 단위 마스크 리빌 타이포그래피 (클릭 스텝 구동).
 * show=true 가 되는 순간 글자들이 순차 리빌된다.
 * show 를 생략하면 마운트 시 자동 재생.
 * char 모드에서도 단어 단위로 nowrap 그룹을 묶어 한국어 줄바꿈을 보호한다.
 */
export default function TextSplit({
  text,
  per = "char",
  show = true,
  delay = 0,
  stagger = 0.05,
  duration = 0.9,
  className = "",
}: {
  text: string;
  per?: "word" | "char";
  show?: boolean;
  delay?: number;
  stagger?: number;
  duration?: number;
  className?: string;
}) {
  const words = text.split(" ");
  let runningIndex = 0;

  const piece = (content: string, key: number | string, idx: number) => (
    <span
      key={key}
      className="inline-block overflow-hidden align-bottom pb-[0.1em] -mb-[0.1em]"
    >
      <motion.span
        className="inline-block"
        initial={false}
        animate={
          show
            ? { y: "0%", opacity: 1 }
            : { y: "115%", opacity: 0 }
        }
        transition={{
          duration: show ? duration : 0.3,
          delay: show ? delay + idx * stagger : 0,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {content}
      </motion.span>
    </span>
  );

  return (
    <span className={className} aria-label={text}>
      {words.map((w, wi) => (
        <Fragment key={wi}>
          <span className="inline-block whitespace-nowrap">
            {per === "word"
              ? piece(w, "w", runningIndex++)
              : Array.from(w).map((ch, ci) => piece(ch, ci, runningIndex++))}
          </span>
          {wi < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}
