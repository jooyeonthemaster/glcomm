# DESIGN.md — 아트 디렉션 바이블

**작품명**: 마지막 서명 — AI의 시대, 대체 불가능한 전문가의 조건 (삼일회계법인 특별강연, 2026 인터랙티브 키노트)
**무드**: 파이낸셜 타임스의 종이 질감 + 애플 키노트의 호흡 + A24 타이틀 시퀀스의 타이포그래피. "회계법인의 품격"과 "압도적 연출"의 교차점.
**구동**: 프레젠테이션 포인터(클리커). 스크롤 없음. 클릭 = 비트(beat).
**타겟 환경**: 16:9 빔프로젝터/대형 모니터 풀스크린 (1920×1080 기준). 데스크톱 전용.

---

## 1. 컬러 시스템 (globals.css @theme 정의 — Tailwind 유틸리티로 사용)

| 토큰 | 값 | Tailwind | 용도 |
|---|---|---|---|
| paper | #F7F3EA | `bg-paper` | **기본 배경.** 웜 페이퍼 화이트 |
| cream | #FFFDF6 | `bg-cream` | 떠 있는 카드/문서 표면 |
| sand | #ECE5D4 | `bg-sand` | 가라앉은 패널, 표 헤더 |
| ink | #1A1610 | `text-ink` `bg-ink` | 기본 텍스트. 웜 블랙 |
| ink-soft | #4D463A | `text-ink-soft` | 보조 텍스트 |
| mute | #9A917E | `text-mute` | 음소거 텍스트, 패배자 수치 |
| orange | #D04A02 | `text-orange` `bg-orange` | **시그니처.** PwC 오렌지. 강조·서명·진행바 |
| flame | #FE5000 | `text-flame` | 핫 액센트 (글로우 중심, 다크 씬) |
| amber | #FFB600 | `text-amber` | 보조 강조 — 정말 아껴 쓸 것 |
| blood | #C0271C | `text-blood` | 위험/경고 (Mythos 탈출 카드 등) |
| night | #121008 | `bg-night` | 다크 씬 배경 (S04·S05·S16) |
| night-soft | #221C12 | `bg-night-soft` | 다크 씬 카드 표면 |
| bone | #F2EDE3 | `text-bone` | 다크 씬 위의 밝은 텍스트 |

**규율**: 오렌지가 주인공 — 한 화면에 오렌지 강조는 1~2곳. blood 는 위협 비트에서만. amber 는 거의 금지 수준으로 아껴라. 투명도 변형(`text-ink/60`, `bg-orange/10`, `border-ink/15`)은 자유.

**다크 씬 (night)**: S04, S05, S16 단 3개. 라이트 덱 속의 다크 씬은 '사건'이다 — 진입은 하드 컷, 복귀는 안도감.

## 2. 타이포그래피

| 역할 | 클래스 | 폰트 | 사용처 |
|---|---|---|---|
| Display | `font-display` | Noto Serif KR 600/700/900 | 거대 제목, 선언문. weight 900 위주 |
| Body | `font-body` | Pretendard Variable | 본문, 설명 |
| Data | `font-mono` | IBM Plex Mono | 날짜, 숫자, 킥커, 문서/점호 연출 |

**스케일 (fluid 권장값)**:
- 메가 타이틀: `text-[clamp(3.5rem,10vw,10rem)] font-display font-black leading-[1.04] tracking-[-0.02em]`
- 씬 타이틀: `text-[clamp(2.2rem,5.5vw,5rem)] font-display font-bold leading-[1.16]`
- 서브 카피: `text-[clamp(1.05rem,1.7vw,1.5rem)] text-ink-soft leading-relaxed`
- 캡션/킥커: `font-mono text-[11px] md:text-xs tracking-[0.35em] uppercase`
- 한국어: 제목·카피에 `text-balance-k` 적용 권장.

## 3. 모션 언어 — "클릭의 물리학"

- 기본 이징: `[0.16, 1, 0.3, 1]` (expo-out). 등장 duration 0.9~1.2s.
- **클릭 1번 = 의미 1개.** 한 스텝에 등장하는 정보는 한 덩어리. 클릭했는데 아무 일도 안 일어나는 스텝, 클릭 한 번에 정보가 쏟아지는 스텝 — 둘 다 실패.
- 등장한 요소는 원칙적으로 **잔류**한다 (다음 스텝이 쌓임). 교체가 필요하면 Step 의 `until` 로 명시적 퇴장.
- 도장(stamp) 비트: 빠르고 무겁게 (0.5s, 오버슈트 이징). 종이가 눌리는 물리감.
- 스프링/바운스 금지 (Polaroid·stamp 의 절제된 오버슈트 제외). 무게감 있게.
- 거대 숫자는 반드시 CountUp. 등장 스텝에서 1.5~2s 카운트업.
- 모든 transition 에 ease 명시. 기본 CSS transition 방치 금지.

## 4. 씬 구성 규칙

- 모든 씬 루트: `<section data-scene="sXX" className="relative h-full w-full overflow-hidden">` — **씬은 fixed 덱 안에 살기 때문에 `h-full w-full` (min-h-screen 금지)**.
- 콘텐츠 래퍼: `max-w-[1500px] mx-auto px-[5vw] h-full flex ...` 패턴.
- 하단 HUD(진행바)와 겹치지 않게 주요 콘텐츠는 하단 8% 를 비워라 (`pb-[8vh]` 권장).
- 배경 레이어(Particles/글로우/워터마크) → 콘텐츠 레이어 → 캡션 레이어 순서로 z 정리.
- 사진은 `/assets/*.jpg` (public). `<img>` 직접 사용 (next/image 금지 — 정적 발표용). draggable={false}.
- 사진 위 텍스트는 반드시 스크림(그라디언트 오버레이) 위에.

## 5. 액트별 비주얼 시그니처

- **PROLOGUE (S01–S03)**: 종이 + 오렌지 잉크. 거대한 여백, 펜 스트로크 모티프. Particles dust.
- **ACT 1 (S04–S08)**: S04·S05 만 칠흑(night) — 금융 위협의 밤. S06 부터 종이 복귀: 신문 1면, 데이터 차트. 모노 점호 리듬.
- **ACT 2 (S09–S12)**: 종이 위의 도장과 수식. 스탬프 미학의 절정. 한 씬 한 선언.
- **ACT 3 (S13)**: 노을 — 하단 오렌지 그라디언트가 차오르는 전환부.
- **ACT 4 (S14–S17)**: 사진의 액트. 폴라로이드(과거) → 풀블리드 시네마(현재, S16 만 night). 질감과 회상.
- **ACT 5 (S18–S20)**: 라인 드로잉 SVG + 표. 정보 설계의 액트 — 가장 '강의자료'다운 부분을 가장 우아하게.
- **FINALE (S21–S23)**: 회수와 침묵. S02 문서의 재등장. 오렌지 새벽빛. 고요.

## 6. 금지사항

- 외부 이미지 URL/외부 폰트/추가 npm 패키지 금지. 로컬 `/assets/*` 와 CSS/SVG/three 만.
- 이모지 금지. 아이콘이 필요하면 SVG 라인 드로잉으로 직접.
- 보라색, 무지개 그라디언트, 차가운 파랑 금지 (덱 전체가 웜 톤이다).
- 렌더 중 `Math.random()`/`Date.now()` 금지 — 의사난수는 인덱스 수식 `((i * 37) % 89) / 89`.
- `window`/`document` 접근은 useEffect 안에서만.
- 타이틀 아래 장식용 액센트 라인 금지 (AI 슬라이드 클리셰). 여백으로 호흡하라.
