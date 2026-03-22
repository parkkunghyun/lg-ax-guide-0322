import type { Metadata } from "next";
import { Download } from "lucide-react";
import { WorkflowComparison } from "@/components/workflow/workflow-comparison";
import { Card, CardContent } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button-link";

/** `public/case1/` 기준 엑셀 파일 — 클릭 시 다운로드 */
const WORKFLOW_SHEET_HREF =
  "/case1/" +
  encodeURIComponent("핸즈온(Hands-on) 세션_수행시트.xlsx");

export const metadata: Metadata = {
  title: "AX 워크플로우 설계",
  description:
    "잘못된 예와 올바른 워크플로우를 비교하고, 작성 가이드와 실습용 시트를 받아 보세요.",
};

export default function WorkflowPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:py-16">
      <header className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          워크플로우 작성법 이해하기
        </h1>
      </header>

      <WorkflowComparison />

      <section
        id="guide"
        className="mb-12 scroll-mt-8"
        aria-labelledby="guide-title"
      >
        <h2
          id="guide-title"
          className="text-xl font-semibold text-slate-900 dark:text-slate-50"
        >
          작성 가이드
        </h2>
        <Card className="mt-4 border-slate-200/90 dark:border-slate-800">
          <CardContent className="space-y-4 pt-6 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            <p>
              업무를 한 줄로 적지 말고, 실행 순서대로 단계화해 주세요.
            </p>
            <p>
              각 단계는 무엇을 선택하고, 확인하고, 처리하는지 보이게 적어 주세요.
            </p>
            <p>
              추상적인 표현보다 파일, 데이터 범위, 저장 위치처럼 구체적으로 적는
              것이 좋습니다.
            </p>
            <p>
              마지막에는 결과물 저장 또는 전달 방식까지 포함해 주세요.
            </p>
          </CardContent>
        </Card>
      </section>

      <section
        className="mb-12 scroll-mt-8"
        aria-labelledby="sheet-download-title"
      >
        <h2
          id="sheet-download-title"
          className="text-xl font-semibold text-slate-900 dark:text-slate-50"
        >
          워크플로우 작성 시트
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          실습용 엑셀 시트를 받아 직접 작성해 보세요. 저장 위치는 브라우저
          기본 다운로드 폴더입니다.
        </p>
        <div className="mt-4">
          <ButtonLink
            href={WORKFLOW_SHEET_HREF}
            download="핸즈온(Hands-on) 세션_수행시트.xlsx"
            variant="secondary"
            className="gap-2"
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden />
            워크플로우 작성 시트 다운로드 하기
          </ButtonLink>
        </div>
      </section>
    </div>
  );
}
