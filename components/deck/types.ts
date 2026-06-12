import type { ComponentType } from "react";

/** 모든 슬라이드 컴포넌트가 받는 props */
export type SlideProps = {
  /** 현재 공개된 스텝 (0 = 슬라이드 진입 직후). 클릭마다 +1 */
  step: number;
  /** 이 슬라이드의 총 스텝 수 (step 은 0 ~ steps-1) */
  steps: number;
  /** 현재 화면에 표시 중인지 (exit 애니메이션 중엔 false) */
  active: boolean;
};

export type SlideTheme = "paper" | "night";

export type SlideDef = {
  /** "s01" 형식 고유 id */
  id: string;
  /** HUD 에 표시되는 액트 라벨 */
  act: string;
  /** 클릭 스텝 수 (>=1). step 은 0..steps-1 */
  steps: number;
  /** HUD 대비 색상용 슬라이드 배경 톤 */
  theme: SlideTheme;
  Comp: ComponentType<SlideProps>;
};
