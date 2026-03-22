import type { Metadata } from "next";
import { CaseCard } from "@/components/cases/case-card";
import { caseStudies } from "@/lib/data/cases";

export const metadata: Metadata = {
  title: "AX 사례 목록",
  description: "실제 업무 자동화·분석 사례를 카드 형태로 확인합니다.",
};

export default function CasesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          AX 업무 자동화 사례
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-slate-600 dark:text-slate-400">
          사내에서 자주 사용하는 패턴을 네 가지 사례로 정리했습니다. 실제 도입
          시 보안·개인정보 정책에 맞게 조정하세요.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {caseStudies.map((item) => (
          <CaseCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
