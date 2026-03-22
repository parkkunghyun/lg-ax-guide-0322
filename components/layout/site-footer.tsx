export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200/80 bg-slate-50/80 py-12 dark:border-slate-800 dark:bg-slate-950/50">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            AX 기반 업무 리디자인 플랫폼
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            사내 교육·PoC 참고용 데모입니다. 실제 도입 시 보안·개인정보 정책을
            반드시 검토하세요.
          </p>
        </div>
        <p className="text-xs text-slate-400 dark:text-slate-500">
          © {new Date().getFullYear()} AX Guide. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
