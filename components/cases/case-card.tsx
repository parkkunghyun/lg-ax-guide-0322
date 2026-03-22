import { ArrowRight } from "lucide-react";
import type { CaseStudy } from "@/lib/types/case";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button-link";

type CaseCardProps = {
  item: CaseStudy;
};

export function CaseCard({ item }: CaseCardProps) {
  return (
    <Card className="group flex h-full flex-col transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-md dark:hover:border-slate-600">
      <CardHeader className="gap-3">
        <div className="flex flex-wrap gap-2">
          {item.tags.slice(0, 3).map((t) => (
            <span
              key={t}
              className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              {t}
            </span>
          ))}
        </div>
        <CardTitle className="text-xl leading-snug">{item.title}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-4 pt-2">
        <div className="rounded-xl bg-slate-50/80 p-4 text-sm dark:bg-slate-900/50">
          <p className="text-slate-500 line-through dark:text-slate-500">
            Before: {item.summary.before}
          </p>
          <p className="mt-2 font-medium text-slate-800 dark:text-slate-100">
            After: {item.summary.after}
          </p>
        </div>
        <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
          성과: {item.impact}
        </p>
      </CardContent>
      <CardFooter className="mt-auto">
        <ButtonLink
          href={`/cases/${item.id}`}
          variant="secondary"
          className="w-full justify-center py-3 group-hover:gap-3"
        >
          자세히 보기
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </ButtonLink>
      </CardFooter>
    </Card>
  );
}
