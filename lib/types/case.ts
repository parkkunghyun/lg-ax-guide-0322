export type WorkflowStep = {
  step: number;
  title: string;
  description: string;
};

export type CodeOrPromptExample = {
  title: string;
  content: string;
  language?: "prompt" | "typescript" | "python" | "sql";
};

export type CaseStudy = {
  id: string;
  title: string;
  summary: {
    before: string;
    after: string;
  };
  impact: string;
  tags: string[];
  situation: string;
  painPoints: string[];
  axApproach: string;
  tools: string[];
  workflow: WorkflowStep[];
  results: {
    quantitative: string[];
    qualitative: string[];
  };
  /** 결과 화면 등 산출물 이미지 (public 기준 경로, 예: /case2/shot.png) */
  resultImage?: string;
  resultImageAlt?: string;
  resultImageCaption?: string;
  examples?: CodeOrPromptExample[];
};
