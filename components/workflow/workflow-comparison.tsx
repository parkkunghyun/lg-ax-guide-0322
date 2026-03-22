import type { LucideIcon } from "lucide-react";
import {
  ArrowDown,
  CheckCircle2,
  FileCheck,
  Files,
  FolderOpen,
  GitMerge,
  Grid3x3,
  Save,
  TableProperties,
  XCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const WRONG_EXAMPLE =
  "엑셀 파일들 열어서 하나로 취합하면 끝";

const RIGHT_STEPS: { text: string; icon: LucideIcon }[] = [
  { text: "취합할 파일이 있는 폴더를 선택한다", icon: FolderOpen },
  { text: "그 폴더 안 파일 목록을 보고, 쓸 파일을 고른다", icon: Files },
  {
    text: "각 파일마다 표·데이터가 어떻게 생겼는지 확인한다",
    icon: TableProperties,
  },
  {
    text: "가져올 행·열(데이터 범위)을 정한다",
    icon: Grid3x3,
  },
  {
    text: "합친 결과를 넣을 파일·시트 위치를 정한다",
    icon: Save,
  },
  { text: "설정대로 데이터를 한곳으로 모은다", icon: GitMerge },
  {
    text: "파일 이름까지 정해서 최종 결과를 저장한다",
    icon: FileCheck,
  },
];

export function WorkflowComparison() {
  return (
    <section className="mb-12" aria-labelledby="workflow-compare-title">
      <h2
        id="workflow-compare-title"
        className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-50"
      >
        잘못된 워크플로우 vs 잘 작성된 워크플로우
      </h2>
      <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
        한 줄로 끝내면 빠르게 보이지만, 단계가 빠지면 오류와 재작업이 생깁니다.
        좌우를 비교해 보세요.
      </p>

      <div className="relative mt-8 flex flex-col gap-6 lg:grid lg:grid-cols-2 lg:gap-8">
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 lg:block"
          aria-hidden
        >
          <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-500 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
            VS
          </span>
        </div>

        {/* 잘못된 예 */}
        <Card className="border-red-200/90 bg-gradient-to-b from-red-50/80 to-white dark:border-red-900/50 dark:from-red-950/30 dark:to-slate-950/80">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2 text-red-700 dark:text-red-400">
              <XCircle className="h-6 w-6 shrink-0" aria-hidden />
              <h3 className="text-lg font-semibold tracking-tight">
                이렇게만 쓰면 위험해요
              </h3>
            </div>
            <p className="text-xs text-red-600/80 dark:text-red-400/80">
              한 줄짜리 · 단계 없음
            </p>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="rounded-xl border border-dashed border-red-200 bg-white/70 p-4 text-sm leading-relaxed text-slate-700 dark:border-red-900/40 dark:bg-slate-950/50 dark:text-slate-300">
              “{WRONG_EXAMPLE}”
            </div>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-500">
              무엇을 어디서 가져와서, 어디에 어떤 이름으로 저장하는지 알 수
              없어요.
            </p>
          </CardContent>
        </Card>

        <div className="flex justify-center lg:hidden" aria-hidden>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
            VS
          </span>
        </div>

        {/* 올바른 예 */}
        <Card className="border-emerald-200/90 bg-gradient-to-b from-emerald-50/80 to-white dark:border-emerald-900/50 dark:from-emerald-950/25 dark:to-slate-950/80">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-400">
              <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden />
              <h3 className="text-lg font-semibold tracking-tight">
                이렇게 쪼개면 실행 가능해요
              </h3>
            </div>
            <p className="text-xs text-emerald-700/90 dark:text-emerald-400/90">
              순서대로 · 무엇을 할지 보임
            </p>
          </CardHeader>
          <CardContent className="pt-0">
            <ul className="space-y-0">
              {RIGHT_STEPS.map((item, index) => {
                const Icon = item.icon;
                return (
                  <li key={item.text}>
                    <div className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <span
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-800 shadow-sm dark:bg-emerald-950/80 dark:text-emerald-200"
                          aria-hidden
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        {index < RIGHT_STEPS.length - 1 ? (
                          <div
                            className="flex flex-col items-center py-0.5 text-emerald-400 dark:text-emerald-600"
                            aria-hidden
                          >
                            <ArrowDown className="h-4 w-4" />
                            <span className="h-2 w-px flex-1 bg-gradient-to-b from-emerald-300 to-transparent dark:from-emerald-700" />
                          </div>
                        ) : null}
                      </div>
                      <div className="flex min-w-0 flex-1 pb-4 pt-1 last:pb-0">
                        <span className="text-sm leading-snug text-slate-800 dark:text-slate-200">
                          {item.text}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
