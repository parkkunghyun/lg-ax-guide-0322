"use client";

import { useMemo, useState, useTransition } from "react";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import {
  submitWorkflow,
  type WorkflowSubmitResult,
} from "@/app/actions/workflow";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { AX_AREA_OPTIONS, type AxAreaId } from "@/lib/types/workflow";
import { cn } from "@/lib/utils/cn";

const steps = [
  {
    id: 1,
    title: "업무 정의",
    description: "현재 수행 중인 업무를 구체적으로 적어 주세요.",
    field: "task" as const,
    label: "어떤 업무를 하고 있나요?",
    placeholder:
      "예: 매주 실적 데이터를 엑셀에 집계한 뒤 동일한 형식의 경영 보고 PPT를 만듭니다.",
  },
  {
    id: 2,
    title: "Pain Point",
    description: "어떤 점이 가장 부담이 되나요?",
    field: "pain" as const,
    label: "어떤 점이 어려운가요?",
    placeholder:
      "예: 복사 실수 검수에 시간이 많이 들고, 마감 직전 수정 시 전체를 다시 만듭니다.",
  },
  {
    id: 3,
    title: "To-Be (목표 상태)",
    description: "바뀐 뒤의 이상적인 모습을 적어 주세요.",
    field: "tobe" as const,
    label: "어떻게 바뀌길 원하나요?",
    placeholder:
      "예: 데이터만 넣으면 템플릿에 맞춰 PPT 초안이 자동 생성되고, 수치 불일치 검증까지 되면 좋겠습니다.",
  },
  {
    id: 4,
    title: "AX 적용 영역",
    description: "해당되는 항목을 모두 선택하세요.",
    field: "areas" as const,
  },
] as const;

export function WorkflowWizard() {
  const [step, setStep] = useState(1);
  const [taskDefinition, setTaskDefinition] = useState("");
  const [painPoint, setPainPoint] = useState("");
  const [toBe, setToBe] = useState("");
  const [areas, setAreas] = useState<Partial<Record<AxAreaId, boolean>>>({});
  const [result, setResult] = useState<WorkflowSubmitResult | null>(null);
  const [isPending, startTransition] = useTransition();

  const current = steps[step - 1];
  const isLast = step === steps.length;

  const stepSummaries = useMemo(
    () => steps.map((s) => ({ id: s.id, title: s.title })),
    []
  );

  const textValue =
    current.field === "task"
      ? taskDefinition
      : current.field === "pain"
        ? painPoint
        : current.field === "tobe"
          ? toBe
          : "";

  const setTextValue = (v: string) => {
    if (current.field === "task") setTaskDefinition(v);
    else if (current.field === "pain") setPainPoint(v);
    else if (current.field === "tobe") setToBe(v);
  };

  const canGoNext =
    current.field === "areas"
      ? true
      : textValue.trim().length > 0;

  const toggleArea = (id: AxAreaId) => {
    setAreas((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const selectedAreaIds = (Object.keys(areas) as AxAreaId[]).filter(
    (id) => areas[id]
  );

  const handleSubmit = () => {
    setResult(null);
    startTransition(async () => {
      const res = await submitWorkflow({
        taskDefinition,
        painPoint,
        toBe,
        axAreas: selectedAreaIds,
      });
      setResult(res);
    });
  };

  return (
    <div className="space-y-8">
      <ol className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-6 dark:border-slate-800">
        {stepSummaries.map((s, i) => (
          <li key={s.id} className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setStep(s.id);
                setResult(null);
              }}
              className={cn(
                "flex items-center gap-2 rounded-full px-2 py-1 text-sm transition-colors",
                step === s.id
                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                  : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
              )}
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-xs font-semibold dark:bg-slate-900/20">
                {s.id}
              </span>
              <span className="hidden pr-1 font-medium sm:inline">{s.title}</span>
            </button>
            {i < stepSummaries.length - 1 && (
              <span className="text-slate-300 dark:text-slate-600">/</span>
            )}
          </li>
        ))}
      </ol>

      <div className="min-h-[320px]">
        {current.field !== "areas" ? (
          <section className="space-y-4" aria-labelledby="wizard-step-title">
            <div>
              <h2
                id="wizard-step-title"
                className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-50"
              >
                Step {current.id}. {current.title}
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {current.description}
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="wizard-field">{current.label}</Label>
              <Textarea
                id="wizard-field"
                value={textValue}
                onChange={(e) => setTextValue(e.target.value)}
                placeholder={current.placeholder}
                className="min-h-[180px]"
              />
            </div>
          </section>
        ) : (
          <section className="space-y-4" aria-labelledby="wizard-step-title">
            <div>
              <h2
                id="wizard-step-title"
                className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-50"
              >
                Step {current.id}. {current.title}
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {current.description}
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {AX_AREA_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => toggleArea(opt.id)}
                  className={cn(
                    "flex gap-3 rounded-2xl border p-4 text-left transition-colors",
                    areas[opt.id]
                      ? "border-slate-900 bg-slate-50 dark:border-white dark:bg-slate-900/80"
                      : "border-slate-200 bg-white hover:border-slate-300 dark:border-slate-700 dark:bg-slate-950 dark:hover:border-slate-600"
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border text-xs font-bold",
                      areas[opt.id]
                        ? "border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900"
                        : "border-slate-300 dark:border-slate-600"
                    )}
                  >
                    {areas[opt.id] ? "✓" : ""}
                  </span>
                  <span>
                    <span className="block font-medium text-slate-900 dark:text-slate-50">
                      {opt.label}
                    </span>
                    <span className="mt-0.5 block text-sm text-slate-600 dark:text-slate-400">
                      {opt.description}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>

      <div className="flex flex-col gap-4 border-t border-slate-200 pt-6 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          제출 시 입력 내용은 데모 목적으로만 처리되며 외부로 전송되지 않습니다.
        </p>
        <div className="flex flex-wrap items-center justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={step <= 1 || isPending}
            onClick={() => {
              setStep((s) => Math.max(1, s - 1));
              setResult(null);
            }}
            className="gap-1"
          >
            <ChevronLeft className="h-4 w-4" />
            이전
          </Button>
          {!isLast ? (
            <Button
              type="button"
              disabled={!canGoNext || isPending}
              onClick={() => {
                setStep((s) => Math.min(steps.length, s + 1));
                setResult(null);
              }}
              className="gap-1"
            >
              다음
              <ChevronRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button
              type="button"
              disabled={selectedAreaIds.length === 0 || isPending}
              onClick={handleSubmit}
              className="min-w-[140px] gap-2"
            >
              {isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  저장 중…
                </>
              ) : (
                "워크플로우 저장"
              )}
            </Button>
          )}
        </div>
      </div>

      {result?.ok === false && (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-200">
          {result.error}
        </p>
      )}
      {result?.ok === true && (
        <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900 dark:border-emerald-900/40 dark:bg-emerald-950/40 dark:text-emerald-100">
          {result.message}
        </p>
      )}
    </div>
  );
}
