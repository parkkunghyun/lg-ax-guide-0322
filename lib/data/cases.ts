import type { CaseStudy } from "@/lib/types/case";

export const caseStudies: CaseStudy[] = [
  {
    id: "excel-ppt-automation",
    title: "고객응답 자동 분석시스템",
    summary: {
      before: "매주 고객 응답 데이터를 수작업으로 분석하여 1~2일 소요",
      after: "AI 기반 자동 분석으로 약 3시간 내 처리 및 인사이트 도출",
    },
    impact: "업무 수행 시간 약 80~90% 절감",
    tags: ["Office", "자동화", "보고서"],
    situation:
      `다양한 채널에서 주관식 VOC 데이터가 지속적으로 누적되며, 월 수백~수천 건의 데이터가 발생하고 있습니다. 
      이를 수작업으로 분석하고 있어 업무 리소스가 과도하게 소요되고, 분석의 일관성과 객관성이 떨어지는 한계가 있습니다.`,
    painPoints: [
      "다양한 채널에서 발생하는 대량의 VOC 데이터를 수작업으로 처리해야 해 업무 부담이 큼",
      "분석 기준이 정리되어 있지 않아 인사이트 도출이 어렵고 결과의 일관성이 부족함",
      "설문 내용에 불필요한 중복 및 노이즈가 있어 정확도가 떨어지고 있음",
    ],
    axApproach:
      "생성형 AI를 활용하여 고객 응답을 자동으로 분류하고 감정을 분석하며, 주요 키워드를 추출해 핵심 인사이트를 도출하도록 구성했습니다.",
    tools: ["Excel", "VBA", "python", "LLM API(선택)"],
    workflow: [
      {
        step: 1,
        title: "데이터 수집",
        description:
          "설문조사, 이벤트, SNS 등 다양한 채널에서 수집한 VOC 데이터를 수집합니다.",
      },
      {
        step: 2,
        title: "데이터 정리",
        description:
          "중복·오류 데이터를 제거하고 분석이 가능하도록 데이터를 정리합니다.",
      },
      {
        step: 3,
        title: "AI 기반 분석",
        description:
          "AI를 활용해 고객 응답을 분류하고 감정 분석 및 주요 키워드를 추출합니다.",
      },
      {
        step: 4,
        title: "인사이트 도출",
        description:
          "분석 결과를 바탕으로 주요 이슈와 개선 포인트를 정리합니다.",
      },
    ],
    results: {
      quantitative: [
        "VOC 분석 및 처리 시간 약 1~2일 → 3시간으로 단축",
  "업무 수행 시간 약 80~90% 절감"
      ],
      qualitative: [
        "분석 기준 표준화를 통해 주관적 판단 감소",
  "고객 인사이트 도출 속도 향상",
      ],
    },
    resultImage: "/case1/고객업무분석사례1.png",
    resultImageAlt: "고객응답 자동 분석시스템 결과 화면",
    resultImageCaption:
      "고객 업무 분석을 자동화한 산출물 화면입니다.",
    
  },
  {
    id: "voc-dashboard",
    title: "VOC 데이터 분석 대시보드",
    summary: {
      before: "VOC 데이터가 엑셀·메일에 흩어져 예측 분석이 어려움",
      after: "VOC 대시보드를 통해 2026년 집중관리 업체 예측 및 인사이트 제공",
    },
    impact: "연간 약 36시간 업무 시간 절감 · VOC 예측 기반 선제 대응",
    tags: ["VOC", "BI", "분석"],
    situation: `3개년 VOC 데이터를 기반으로 2026년 VOC를 예측하고 집중 관리 업체를 선정하고자 합니다.

다만 현재는 숫자 중심 분석으로 전반적인 현황 파악이 어렵고, 보고 시마다 별도 시각화 작업이 필요한 비효율이 발생하고 있습니다.`,
    painPoints: [
      "동일 이슈가 채널마다 다르게 표현되어 집계가 일관되지 않음",
      "주간 리포트 작성에 반나절 이상 소요",
    ],
    axApproach: `여러 해에 걸쳐 누적된 VOC 데이터를 취합하고 양식에 맞게 정리한 뒤, Python으로 대시보드를 생성했습니다.
이를 통해 연도별 변화, 주요 이슈, 집중 관리 대상 업체를 누구나 쉽게 한눈에 확인할 수 있도록 구성했습니다.`,
    tools: ["Excel", "VBA", "Python"],
    workflow: [
      {
        step: 1,
        title: "3개년 VOC 데이터 통합",
        description:
          "각 연도별로 분산되어 있는 VOC 데이터를 Excel VBA를 활용하여 하나의 표준화된 데이터셋으로 자동 취합합니다.",
      },
      {
        step: 2,
        title: "핵심 분석 지표 및 시각화 기준 정의",
        description:
          "연도별 VOC 추이, 업체별 발생 빈도, 주요 이슈 유형 등 분석 목적에 맞는 핵심 지표와 시각화 기준을 설계합니다.",
      },
      {
        step: 3,
        title: "Python 기반 VOC 대시보드 구현",
        description:
          "Python을 활용하여 대량 데이터를 분석하고, 정의된 기준에 따라 그래프 및 대시보드를 자동 생성하여 인사이트를 직관적으로 제공합니다.",
      },
    ],
    results: {
      quantitative: [
        "월 4시간 → 1시간 단축 (약 75% 감소)",
        "연간 약 36시간 업무 시간 절감",
      ],
      qualitative: [
        "사전 대응이 가능해져 리스크 관리 수준 향상",
        "데이터가 통합되어 조회 및 관리 효율성 개선",
      ],
    },
    resultImage: "/case2/voc사례1.png",
    resultImageAlt: "VOC 데이터 분석 대시보드 결과 화면",
    resultImageCaption:
      "3개년 VOC 데이터를 통합·분석해 구현한 대시보드로, 추이·업체별 현황을 한 화면에서 확인할 수 있습니다.",
  },
  {
    id: "news-crawl-mail",
    title: "뉴스 자동 수집 + 요약 + 메일 발송",
  summary: {
    before: "담당자가 매일 뉴스를 찾아 요약하고 메일로 공유",
    after: "키워드 기반으로 뉴스 수집부터 요약, 메일 발송까지 자동화",
  },
  impact: "뉴스 모니터링 및 공유 시간 약 80% 절감",
  tags: ["뉴스수집", "요약", "자동메일"],
  situation:
    "전략·대외팀은 매일 산업 및 경쟁사 뉴스를 확인해야 했고, 여러 사람이 같은 뉴스를 중복으로 정리해 공유하는 비효율이 발생하고 있었습니다.",
  painPoints: [
    "뉴스 출처가 많아 중요한 정보를 놓치는 경우 발생",
    "사람마다 요약 방식이 달라 공유 내용의 일관성이 부족",
    "중요 뉴스 판단 기준이 달라 전달 품질이 일정하지 않음",
  ],
  axApproach:
    "AI를 활용해 키워드에 맞는 뉴스를 자동으로 수집하고, 핵심 내용만 간단하게 요약하여 중요한 뉴스만 메일로 전달하도록 구성했습니다.",
  tools: ["뉴스 API", "AI 요약", "메일 자동 발송"],
    workflow: [
      {
        step: 1,
        title: "뉴스 수집 기준 설정",
        description:
          "관심 키워드를 설정하여 필요한 뉴스만 자동으로 수집합니다.",
      },
      {
        step: 2,
        title: "중복 제거 및 정리",
        description:
          "같은 뉴스는 제거하고, 핵심 내용만 정리합니다.",
      },
      {
        step: 3,
        title: "메일 자동 발송",
        description:
          "중요한 뉴스만 모아 매일 메일로 자동 전달합니다.",
      },
    ],
    results: {
      quantitative: [
        "뉴스 확인 시간 일 2시간 → 약 20분으로 단축",
        "중복 뉴스 공유 약 60% 감소",
      ],
      qualitative: [
        "뉴스 요약 방식이 통일되어 공유 품질 향상",
        "중요 뉴스를 빠르게 확인할 수 있는 환경 구축",
      ],
    },
    
  },
  {
    id: "pdf-excel-extraction",
    title: "월간 데이터 가공 및 분석 자동화 시스템",
    summary: {
      before: "Outlook·SAP 등에서 받은 데이터를 수작업으로 취합·정리",
      after: "자동 수집 및 정리 후 보고 형식으로 가공 후 Outlook으로 자동 발송",
    },
    impact: "데이터 처리 시간 약 60~70% 절감 (월 1.5시간 → 0.5시간)",
    tags: ["Excel", "VBA", "매크로"],
    situation:
      "매월 수율(불량률, Loss율), 검수 건 등의 여러 Raw data들을 취합하고 분석하여 보고용 엑셀을 만들고 있습니다.",
    painPoints: [
      "매월마다 취합 및 분석을 위해 매번 반복적으로 시간을 할애하고 있음",
      "숫자·단위·세율 오타가 잦음",
    ],
    axApproach:
      "엑셀 VBA를 활용해서 취합 및 분석 매크로를 만들어 회사 보고 양식에 맞게 자동으로 처리되도록 구성했습니다.",
    tools: ["Excel", "VBA", "매크로"],
    workflow: [
      {
        step: 1,
        title: "데이터 수집",
        description:
          "Outlook, SAP, MES 등에서 생성되는 엑셀 데이터를 VBA 매크로를 만들어 자동으로 저장합니다.",
      },
      {
        step: 2,
        title: "데이터 정리",
        description:
          "수집된 데이터를 하나로 모아 표준 형식으로 정리합니다.",
      },
      {
        step: 3,
        title: "필요 데이터 가공",
        description:
          "필요한 데이터만 추출하여 보고 및 활용에 맞게 가공합니다.",
      },
      {
        step: 4,
        title: "자동 전달",
        description:
          "정리된 데이터를 메일 등으로 자동 전달하여 공유합니다.",
      },
    ],
    results: {
      quantitative: [
        "데이터 취합 및 정리 시간 월 1.5시간 → 0.5시간으로 단축",
        "연간 약 12시간 업무 시간 절감",
      ],
      qualitative: [
        "수작업 입력 및 복사 과정 감소로 휴먼에러 최소화",
        "반복 업무 자동화를 통해 데이터 처리 효율성 향상",
        "데이터 준비 시간이 단축되어 분석 및 활용 집중도 향상",
      ],
    },
    resultImage: "/case4/사례4.png",
    resultImageAlt: "월간 데이터 가공 및 분석 자동화 시스템 결과 화면",
    resultImageCaption:
      "VBA를 활용한 월간 데이터 가공·분석 자동화 산출물 화면입니다.",
  },
];

export function getCaseById(id: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.id === id);
}

export function getAllCaseIds(): string[] {
  return caseStudies.map((c) => c.id);
}
