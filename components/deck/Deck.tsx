"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { SlideDef } from "./types";
import HUD from "./HUD";

const EXPO = [0.16, 1, 0.3, 1] as const;

/**
 * 포인터(프레젠테이션 클리커) 기반 덱 엔진.
 *
 * 입력 매핑 — 시중 클리커(로지텍/켄싱턴 등)가 보내는 키를 1급으로 지원:
 *  다음:   PageDown · → · ↓ · Space · Enter · 마우스 좌클릭
 *  이전:   PageUp · ← · ↑ · Backspace · 마우스 우클릭
 *  블랭크: b 또는 . (클리커의 화면 블랭크 버튼)
 *  전체화면: f 또는 F5 (클리커의 슬라이드쇼 시작 버튼)
 *  처음/끝: Home / End
 */
export default function Deck({ slides }: { slides: SlideDef[] }) {
  const [pos, setPos] = useState({ s: 0, k: 0 });
  const [black, setBlack] = useState(false);
  const [idle, setIdle] = useState(false);
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  // URL 해시에서 위치 복원 (#5.2 = 6번째 슬라이드 3번째 스텝)
  useEffect(() => {
    const m = window.location.hash.match(/^#(\d+)(?:\.(\d+))?$/);
    if (m) {
      const s = Math.min(parseInt(m[1], 10), slides.length - 1);
      const k = Math.min(parseInt(m[2] ?? "0", 10), slides[s].steps - 1);
      setPos({ s, k });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    window.history.replaceState(null, "", `#${pos.s}.${pos.k}`);
  }, [pos]);

  const next = useCallback(() => {
    setBlack(false);
    setPos((p) => {
      const def = slides[p.s];
      if (p.k < def.steps - 1) return { s: p.s, k: p.k + 1 };
      if (p.s < slides.length - 1) return { s: p.s + 1, k: 0 };
      return p;
    });
  }, [slides]);

  const prev = useCallback(() => {
    setBlack(false);
    setPos((p) => {
      if (p.k > 0) return { s: p.s, k: p.k - 1 };
      if (p.s > 0) return { s: p.s - 1, k: slides[p.s - 1].steps - 1 };
      return p;
    });
  }, [slides]);

  // 키보드 (클리커 포함)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key;
      if (["PageDown", "ArrowRight", "ArrowDown", " ", "Enter", "n"].includes(k)) {
        e.preventDefault();
        if (!e.repeat) next();
      } else if (["PageUp", "ArrowLeft", "ArrowUp", "Backspace", "p"].includes(k)) {
        e.preventDefault();
        if (!e.repeat) prev();
      } else if (k === "b" || k === "B" || k === ".") {
        e.preventDefault();
        setBlack((v) => !v);
      } else if (k === "f" || k === "F" || k === "F5") {
        e.preventDefault();
        if (document.fullscreenElement) void document.exitFullscreen();
        else void document.documentElement.requestFullscreen();
      } else if (k === "Home") {
        e.preventDefault();
        setPos({ s: 0, k: 0 });
      } else if (k === "End") {
        e.preventDefault();
        setPos({ s: slides.length - 1, k: 0 });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, slides.length]);

  // 마우스: 좌클릭 다음 / 우클릭 이전
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const onPointer = (e: PointerEvent) => {
      if (e.button === 0) next();
    };
    const onContext = (e: MouseEvent) => {
      e.preventDefault();
      prev();
    };
    root.addEventListener("pointerdown", onPointer);
    root.addEventListener("contextmenu", onContext);
    return () => {
      root.removeEventListener("pointerdown", onPointer);
      root.removeEventListener("contextmenu", onContext);
    };
  }, [next, prev]);

  // 커서 자동 숨김 (2.6초 무입력)
  useEffect(() => {
    const wake = () => {
      setIdle(false);
      if (idleTimer.current) clearTimeout(idleTimer.current);
      idleTimer.current = setTimeout(() => setIdle(true), 2600);
    };
    wake();
    window.addEventListener("mousemove", wake);
    return () => {
      window.removeEventListener("mousemove", wake);
      if (idleTimer.current) clearTimeout(idleTimer.current);
    };
  }, []);

  const def = slides[pos.s];
  const totalSteps = useMemo(
    () => slides.reduce((a, d) => a + d.steps, 0),
    [slides]
  );
  const doneSteps = useMemo(
    () => slides.slice(0, pos.s).reduce((a, d) => a + d.steps, 0) + pos.k + 1,
    [slides, pos]
  );

  return (
    <div
      ref={rootRef}
      className={`fixed inset-0 overflow-hidden select-none ${
        idle ? "cursor-hidden" : ""
      } ${def.theme === "night" ? "bg-night" : "bg-paper"}`}
      style={{ transition: "background-color 0.9s ease" }}
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={def.id}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 0.986, filter: "blur(12px)" }}
          animate={{
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            transition: { duration: 0.85, ease: EXPO },
          }}
          exit={{
            opacity: 0,
            scale: 1.012,
            filter: "blur(10px)",
            transition: { duration: 0.45, ease: "easeIn" },
          }}
        >
          <def.Comp step={pos.k} steps={def.steps} active />
        </motion.div>
      </AnimatePresence>

      <HUD
        slides={slides}
        s={pos.s}
        k={pos.k}
        progress={doneSteps / totalSteps}
        theme={def.theme}
      />

      {/* 블랭크 스크린 (클리커 b / .) */}
      <AnimatePresence>
        {black && (
          <motion.div
            className="absolute inset-0 z-50 bg-black"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.35 } }}
            exit={{ opacity: 0, transition: { duration: 0.35 } }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
