# 마지막 서명 — AI의 시대, 대체 불가능한 전문가의 조건

삼일회계법인 특별강연 · 조중규 ㈜GL.COMM 대표이사 · 2026.06
포인터(클리커) 구동 인터랙티브 키노트. 23개 씬, 115개 클릭 비트.

## 실행

```bash
npm install
npm run dev      # http://localhost:3801
# 또는 발표용 프로덕션:
npm run build && npm start
```

## 발표 조작 (프레젠테이션 클리커 그대로 사용 가능)

| 입력 | 동작 |
|---|---|
| 클리커 ▶ / `PageDown` / `→` / `↓` / `Space` / `Enter` / 좌클릭 | 다음 비트 |
| 클리커 ◀ / `PageUp` / `←` / `↑` / `Backspace` / 우클릭 | 이전 비트 |
| 클리커 블랭크 버튼 / `b` / `.` | 화면 블랭크 토글 |
| 클리커 슬라이드쇼 버튼 / `F5` / `f` | 전체화면 토글 |
| `Home` / `End` | 처음 / 마지막 슬라이드 |

- URL 해시(`#12.3`)로 위치가 저장됩니다 — 새로고침해도 그 자리에서 재개.
- 발표 전 체크: 전체화면(`f`) → `Home` → 클리커 테스트 한 번.

## QA

```bash
npm run build && npm start          # 터미널 1
node scripts/snap-all.js            # 터미널 2 — qa/ 폴더에 115장 전수 캡처
```

## 구조

- `components/deck/` — 클리커 덱 엔진 (Deck, HUD, types)
- `components/ui/` — 연출 프리미티브 (Step, TextSplit, CountUp, Stamp, ImageReveal, Polaroid, Particles, Grain, Kicker)
- `components/slides/` — 씬 S01–S23 + registry
- `docs/` — DESIGN.md(아트 디렉션) · PRIMITIVES.md(구현 규칙) · STORYBOARD.md(전체 카피·연출 대본)
- `public/assets/` — 원본 강의안(PPTX)에서 추출·최적화한 사진 89장 + 쇼릴 영상 3편
