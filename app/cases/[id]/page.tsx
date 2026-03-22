import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { CaseDetailSections } from "@/components/cases/case-detail-sections";
import { ButtonLink } from "@/components/ui/button-link";
import { getAllCaseIds, getCaseById } from "@/lib/data/cases";

type Params = { id: string };

export function generateStaticParams() {
  return getAllCaseIds().map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { id } = await params;
  const c = getCaseById(id);
  if (!c) return { title: "사례를 찾을 수 없습니다" };
  return {
    title: c.title,
    description: `${c.summary.before} → ${c.summary.after}`,
  };
}

export default async function CaseDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { id } = await params;
  const data = getCaseById(id);
  if (!data) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
      <ButtonLink
        href="/cases"
        variant="ghost"
        className="-ml-2 w-fit gap-1 text-sm text-slate-600 dark:text-slate-300"
      >
        <ArrowLeft className="h-4 w-4" />
        사례 목록
      </ButtonLink>

      <header className="mt-6 border-b border-slate-200 pb-10 dark:border-slate-800">
        <div className="flex flex-wrap gap-2">
          {data.tags.map((t) => (
            <span
              key={t}
              className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-800 dark:bg-slate-800 dark:text-slate-200"
            >
              {t}
            </span>
          ))}
        </div>
        <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          {data.title}
        </h1>
        <div className="mt-5 rounded-2xl bg-slate-50 p-5 dark:bg-slate-900/50">
          <p className="text-xs font-medium text-slate-500 line-through dark:text-slate-500">
            Before: {data.summary.before}
          </p>
          <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
            After: {data.summary.after}
          </p>
          <p className="mt-3 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            핵심 성과: {data.impact}
          </p>
        </div>
      </header>

      <div className="py-12">
        <CaseDetailSections data={data} />
      </div>

      <footer className="border-t border-slate-200 pt-8 dark:border-slate-800">
        <p className="text-xs text-slate-600 dark:text-slate-400">
          비슷한 패턴으로 우리 팀 워크플로우를 설계해 보고 싶다면{" "}
          <Link
            href="/workflow"
            className="font-semibold text-slate-900 underline underline-offset-4 dark:text-white"
          >
            워크플로우 만들기
          </Link>
          로 이동하세요.
        </p>
      </footer>
    </article>
  );
}
