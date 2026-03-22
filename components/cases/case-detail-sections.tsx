import Image from "next/image";
import type { CaseStudy } from "@/lib/types/case";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Props = { data: CaseStudy };

export function CaseDetailSections({ data }: Props) {
  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
          1. 업무 상황
        </h2>
        <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {data.situation}
        </p>
      </section>

      <section>
        <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
          2. Pain Point (문제점)
        </h2>
        <ul className="mt-2 list-inside list-disc space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
          {data.painPoints.map((p) => (
            <li key={p} className="leading-relaxed">
              {p}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
          3. AX 적용 방식
        </h2>
        <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {data.axApproach}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {data.tools.map((t) => (
            <span
              key={t}
              className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-800 dark:bg-slate-800 dark:text-slate-200"
            >
              {t}
            </span>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
          4. Workflow (단계별 프로세스)
        </h2>
        <Card className="mt-3 border-slate-200/90 dark:border-slate-800">
          <CardContent className="p-4 sm:p-5">
            <ol className="space-y-6">
              {data.workflow.map((w, i) => (
                <li
                  key={w.step}
                  className={
                    i > 0
                      ? "border-t border-slate-200 pt-6 dark:border-slate-800"
                      : ""
                  }
                >
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                    {w.step}. {w.title}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {w.description}
                  </p>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </section>

      <section>
        <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
          5. 결과 (정량 / 정성)
        </h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <Card>
            <CardHeader className="pb-2 pt-4">
              <CardTitle className="text-sm font-semibold">정량 성과</CardTitle>
            </CardHeader>
            <CardContent className="pb-4 pt-0">
              <ul className="list-inside list-disc space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {data.results.quantitative.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2 pt-4">
              <CardTitle className="text-sm font-semibold">정성 성과</CardTitle>
            </CardHeader>
            <CardContent className="pb-4 pt-0">
              <ul className="list-inside list-disc space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {data.results.qualitative.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {data.resultImage ? (
          <div className="mt-8">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
              결과물
            </h3>
            {data.resultImageCaption ? (
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {data.resultImageCaption}
              </p>
            ) : null}
            <div className="relative mt-4 overflow-hidden rounded-xl border border-slate-200 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-900/30">
              <Image
                src={data.resultImage}
                alt={data.resultImageAlt ?? "사례 결과물"}
                width={1600}
                height={900}
                className="h-auto w-full object-contain"
                sizes="(max-width: 768px) 100vw, 896px"
                priority={false}
              />
            </div>
          </div>
        ) : null}
      </section>

      {data.examples && data.examples.length > 0 && (
        <section>
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
            6. 프롬프트 / 코드 예시
          </h2>
          <div className="mt-3 space-y-3">
            {data.examples.map((ex) => (
              <Card key={ex.title}>
                <CardHeader className="pb-2 pt-4">
                  <CardTitle className="text-sm font-semibold">{ex.title}</CardTitle>
                </CardHeader>
                <CardContent className="pb-4 pt-0">
                  <pre className="overflow-x-auto rounded-lg bg-slate-950 p-3 text-left text-[11px] leading-relaxed text-slate-100 dark:bg-slate-900">
                    <code>{ex.content}</code>
                  </pre>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
