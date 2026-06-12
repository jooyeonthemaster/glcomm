# PRIMITIVES.md — 코어 컴포넌트 API + 구현 하드 룰

스택: Next.js 15 (App Router) / React 19 / TypeScript strict / Tailwind v4 / framer-motion v12 / three.
경로 별칭: `@/*` = 프로젝트 루트. **스크롤 없음 — 모든 씬은 fixed 덱 안의 `h-full` 레이어다.**

---

## 덱 계약 (반드시 지킬 것)

모든 씬 컴포넌트는 `SlideProps` 를 받는 클라이언트 컴포넌트다:

```tsx
"use client";
import type { SlideProps } from "@/components/deck/types";

export default function S09_WrongQuestion({ step }: SlideProps) {
  return (
    <section data-scene="s09" className="relative h-full w-full overflow-hidden bg-paper">
      ...
    </section>
  );
}
```

- `step`: 현재 공개된 스텝 (0부터). 클릭마다 +1. **스토리보드의 STEP N = `step >= N`**.
- `steps`: 총 스텝 수 (registry 와 일치 — 스토리보드에 명시된 수치 그대로).
- 뒤로가기 시 step 이 줄어든다 — 모든 연출은 **양방향**이어야 한다 (Step/TextSplit/ImageReveal 은 자동 처리됨. 직접 motion.div 를 쓸 때도 `initial={false}` + `animate={조건 ? A : B}` 패턴으로).
- 슬라이드 마운트 시 STEP 0 콘텐츠는 자동 재생된다 (initial={false} 덕에 이전 상태에서 자연 전이).

## 사용 가능한 프리미티브 (`@/components/ui/*`)

### `<Step at={2} step={step} until={5} effect="rise" delay={0.15} className="">`
클릭 스텝 게이트 — **핵심 프리미티브.** step >= at 등장, step >= until 퇴장(옵션).
effect: `rise`(기본) `fade` `blur` `scale` `left` `right` `stamp` `drop`.
ghost=false 면 숨김 시 display 까지 제거. 같은 자리 교체 연출은 부모를 `relative`, 자식들을 `absolute inset-0` + until 로.

### `<TextSplit text="질문이 틀렸다" per="char" show={step >= 1} stagger={0.05} className="..." />`
글자/단어 마스크 리빌. show 가 false→true 되는 순간 재생. 거대 타이틀 전용. 한국어는 per="char".

### `<CountUp to={37.8} decimals={1} show={step >= 4} duration={2} prefix="" suffix="%" className="" />`
스텝 구동 카운트업. 콤마 자동, tabular-nums 자동. 한 번 재생되면 유지.

### `<Kicker tone="ink|orange|bone|mute">ACT 1 — 워싱턴의 새벽</Kicker>`
씬 상단 모노 라벨 (라인 + 와이드 트래킹). 다크 씬에서는 tone="bone" 또는 "orange".

### `<Stamp at={1} step={step} tone="orange|blood|ink" sub="WRONG QUESTION" className="text-[clamp(...)]">질문이 틀렸다.</Stamp>`
거대 도장. 글자 크기는 className 으로 (font-display font-black 은 내장).

### `<ImageReveal src="/assets/proj-dubai-1.jpg" show={step >= 3} dir="up|down|left|right" delay={0} className="absolute inset-0" />`
클립 와이프 + 켄번즈 이미지. 풀블리드 몽타주의 기본 단위. className 으로 크기/위치 지정 필수.

### `<Polaroid src="/assets/vendor-2.jpg" caption="1994 — 한약재" show={step >= 1} rotate={-4} delay={0.1} className="w-56" />`
폴라로이드 사진 — 던져 놓듯 등장. rotate 는 각기 다르게 (-6~6).

### `<Particles mode="dust|storm|web" color="#d04a02" density={320} opacity={0.5} />`
three.js 배경 입자. **부모 relative 필수.** dust=부유(라이트), storm=불안(다크), web=네트워크(관계 씬).
씬당 최대 1개. density 600 이하.

### `<Grain opacity={0.05} />`
종이 그레인. 라이트 씬 루트 마지막에 한 장.

## 구현 하드 룰 (위반 = 빌드 실패/시각 붕괴)

1. 모든 씬 파일 첫 줄 `"use client";`. default export 함수명 = 파일명과 동일.
2. 루트: `<section data-scene="sXX" className="relative h-full w-full overflow-hidden ...">` — min-h-screen/100vh 금지, h-full.
3. import 허용: `react`, `framer-motion`, `three`(직접 쓸 일 거의 없음 — Particles 로 충분), `@/components/ui/*`, `@/components/deck/types`. 그 외 금지.
4. 직접 motion 사용 시 반드시 `initial={false}` — 마운트 시 깜빡임/뒤로가기 파손 방지. (마운트 1회성 인트로 연출만 예외적으로 initial 허용)
5. 렌더 경로 `Math.random()`/`Date.now()` 금지. 장식 난수는 `((i * 37) % 89) / 89`.
6. TypeScript strict 통과. 콜백 파라미터 타입 명시. `as any` 금지(불가피 시 1회).
7. 텍스트는 스토리보드 카피 **그대로** (줄바꿈 위치만 자유). 임의 요약·재작성 금지.
8. 큰 SVG 도형은 viewBox 기반. 선 그리기: `<motion.path initial={false} animate={{ pathLength: step >= 1 ? 1 : 0 }} transition={{ duration: 1.4, ease: [0.16,1,0.3,1] }} />` (style 이 아니라 animate 로 pathLength 전달).
9. 이미지는 `<img src="/assets/..." draggable={false}>`. 비디오는 `<video src="/assets/showreel-1.mp4" muted loop autoPlay playsInline>`.
10. 하단 8% 는 HUD 영역 — 주요 텍스트 배치 금지 (`pb-[8vh]`).
11. 파일당 150~400줄. 부족한 디테일보다 풍부한 디테일. 모든 등장 요소에 모션 — 정적 div 덩어리는 실패작.
12. 씬 내부에서 키보드/마우스 이벤트 청취 금지 — 입력은 덱 엔진의 소유물.

## 완성도 기준

"있어 보이는" 수준이 아니라 **어워드 수상급**. 배경에 미세한 라디얼/워터마크 레이어, 전경에 거대 타이포, 모노 캡션 마감. 클릭 한 번 한 번이 '연출된 순간'이어야 한다. 스토리보드의 연출 지시는 최소 요구사항이다 — 더하라, 빼지 마라.
