export type AxAreaId =
  | "dataCollection"
  | "dataAnalysis"
  | "docGen"
  | "automation";

export const AX_AREA_OPTIONS: {
  id: AxAreaId;
  label: string;
  description: string;
}[] = [
  {
    id: "dataCollection",
    label: "데이터 수집",
    description: "크롤링, API 연동, 양식 정리 등 원천 데이터 확보",
  },
  {
    id: "dataAnalysis",
    label: "데이터 분석",
    description: "집계, 시각화, 인사이트 도출, 품질 검증",
  },
  {
    id: "docGen",
    label: "문서 생성",
    description: "보고서, 메일, 슬라이드 등 산출물 초안 작성",
  },
  {
    id: "automation",
    label: "자동화 실행",
    description: "스케줄 실행, 알림, 승인 플로우 등 반복 업무 자동화",
  },
];
