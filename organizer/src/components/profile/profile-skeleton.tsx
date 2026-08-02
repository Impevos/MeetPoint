export function ProfileSkeleton() {
  return (
    <div className="content-fade-in mx-auto w-full max-w-3xl animate-pulse space-y-5">
      <div className="h-20 rounded-xl border border-slate-200 bg-card dark:border-white/10" />
      <div className="h-11 rounded-lg border border-slate-200 bg-muted dark:border-white/10" />
      <div className="space-y-4 rounded-xl border border-slate-200 bg-card p-6 dark:border-white/10">
        <div className="h-5 w-40 rounded bg-muted" />
        <div className="h-4 w-64 rounded bg-muted" />
        <div className="grid gap-4 sm:grid-cols-[7.5rem_1fr]">
          <div className="h-28 rounded-xl bg-muted" />
          <div className="h-28 rounded-xl bg-muted" />
        </div>
        <div className="h-10 rounded-lg bg-muted" />
        <div className="h-10 rounded-lg bg-muted" />
      </div>
    </div>
  );
}
