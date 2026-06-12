import type { SlideDef } from "@/components/deck/types";

import S01_Hero from "./S01_Hero";
import S02_Signature from "./S02_Signature";
import S03_TwoQuestions from "./S03_TwoQuestions";
import S04_Washington from "./S04_Washington";
import S05_Mythos from "./S05_Mythos";
import S06_Courtroom from "./S06_Courtroom";
import S07_ER from "./S07_ER";
import S08_AndAccounting from "./S08_AndAccounting";
import S09_WrongQuestion from "./S09_WrongQuestion";
import S10_Hackathon from "./S10_Hackathon";
import S11_Amplify from "./S11_Amplify";
import S12_RealThreat from "./S12_RealThreat";
import S13_SecondQuestion from "./S13_SecondQuestion";
import S14_Origin1994 from "./S14_Origin1994";
import S15_Climb from "./S15_Climb";
import S16_GLCOMM from "./S16_GLCOMM";
import S17_Proof from "./S17_Proof";
import S18_ThreeCenters from "./S18_ThreeCenters";
import S19_TypeTable from "./S19_TypeTable";
import S20_ReadTheRoom from "./S20_ReadTheRoom";
import S21_TwoTracks from "./S21_TwoTracks";
import S22_LastSignature from "./S22_LastSignature";
import S23_Thanks from "./S23_Thanks";

const ACT = {
  prologue: "PROLOGUE — 서명",
  act1: "ACT 1 — 경고",
  act2: "ACT 2 — 질문이 틀렸다",
  act3: "ACT 3 — 남은 질문",
  act4: "ACT 4 — 어느 장사꾼 이야기",
  act5: "ACT 5 — 사람을 읽는 기술",
  finale: "FINALE — 마지막 서명",
} as const;

export const SLIDES: SlideDef[] = [
  { id: "s01", act: ACT.prologue, steps: 3, theme: "paper", Comp: S01_Hero },
  { id: "s02", act: ACT.prologue, steps: 5, theme: "paper", Comp: S02_Signature },
  { id: "s03", act: ACT.prologue, steps: 4, theme: "paper", Comp: S03_TwoQuestions },
  { id: "s04", act: ACT.act1, steps: 5, theme: "night", Comp: S04_Washington },
  { id: "s05", act: ACT.act1, steps: 7, theme: "night", Comp: S05_Mythos },
  { id: "s06", act: ACT.act1, steps: 7, theme: "paper", Comp: S06_Courtroom },
  { id: "s07", act: ACT.act1, steps: 5, theme: "paper", Comp: S07_ER },
  { id: "s08", act: ACT.act1, steps: 6, theme: "paper", Comp: S08_AndAccounting },
  { id: "s09", act: ACT.act2, steps: 3, theme: "paper", Comp: S09_WrongQuestion },
  { id: "s10", act: ACT.act2, steps: 6, theme: "paper", Comp: S10_Hackathon },
  { id: "s11", act: ACT.act2, steps: 5, theme: "paper", Comp: S11_Amplify },
  { id: "s12", act: ACT.act2, steps: 5, theme: "paper", Comp: S12_RealThreat },
  { id: "s13", act: ACT.act3, steps: 4, theme: "paper", Comp: S13_SecondQuestion },
  { id: "s14", act: ACT.act4, steps: 6, theme: "paper", Comp: S14_Origin1994 },
  { id: "s15", act: ACT.act4, steps: 5, theme: "paper", Comp: S15_Climb },
  { id: "s16", act: ACT.act4, steps: 7, theme: "night", Comp: S16_GLCOMM },
  { id: "s17", act: ACT.act4, steps: 3, theme: "paper", Comp: S17_Proof },
  { id: "s18", act: ACT.act5, steps: 5, theme: "paper", Comp: S18_ThreeCenters },
  { id: "s19", act: ACT.act5, steps: 7, theme: "paper", Comp: S19_TypeTable },
  { id: "s20", act: ACT.act5, steps: 5, theme: "paper", Comp: S20_ReadTheRoom },
  { id: "s21", act: ACT.finale, steps: 4, theme: "paper", Comp: S21_TwoTracks },
  { id: "s22", act: ACT.finale, steps: 5, theme: "paper", Comp: S22_LastSignature },
  { id: "s23", act: ACT.finale, steps: 3, theme: "paper", Comp: S23_Thanks },
];
