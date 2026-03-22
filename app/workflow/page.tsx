import type { Metadata } from "next";
import { WorkflowWizard } from "@/components/workflow/workflow-wizard";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "AX 워크플로우 설계",
  description:
    "업무 정의부터 AX 적용 영역까지 단계별로 나만의 워크플로우 초안을 만듭니다.",
};

export default function WorkflowPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
      <header className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          나만의 AX 워크플로우 만들기
        </h1>
        <p className="mt-3 text-lg text-slate-600 dark:text-slate-400">
          네 단계로 업무를 정리하고, AI·자동화가 들어갈 지점을 명확히 해 보세요.
        </p>
      </header>

      <section
        id="guide"
        className="mb-12 scroll-mt-8"
        aria-labelledby="guide-title"
      >
        <h2
          id="guide-title"
          className="text-xl font-semibold text-slate-900 dark:text-slate-50"
        >
          워크플로우 작성법 이해하기
        </h2>
        <Card className="mt-4 border-slate-200/90 dark:border-slate-800">
          <CardContent className="space-y-4 pt-6 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            <p>
              <strong className="text-slate-900 dark:text-slate-100">
                업무 정의
              </strong>
              에서는 “누가, 무엇을, 어떤 주기로” 하는지까지 적어 주세요. 추상적
              표현보다 구체적 행동이 좋습니다.
            </p>
            <p>
              <strong className="text-slate-900 dark:text-slate-100">
                Pain Point
              </strong>
              는 비용·시간·품질·리스크 중 무엇이 가장 아픈지 드러내는 문장이
              좋습니다.
            </p>
            <p>
              <strong className="text-slate-900 dark:text-slate-100">
                To-Be
              </strong>
              는 “완벽한 AI”가 아니라{" "}
              <span className="font-medium text-slate-900 dark:text-slate-100">
                측정 가능한 다음 단계
              </span>
              로 써 보세요.
            </p>
            <p>
              마지막{" "}
              <strong className="text-slate-900 dark:text-slate-100">
                AX 적용 영역
              </strong>
              은 여러 개 선택할 수 있습니다. PoC 범위를 좁힐 때도 유용합니다.
            </p>
          </CardContent>
        </Card>
      </section>

      <Card className="border-slate-200/90 p-6 shadow-sm dark:border-slate-800 sm:p-8">
        <WorkflowWizard />
      </Card>
    </div>
  );
}
