export function NotificationPreferencesSkeleton() {
  return (
    <div className="space-y-3" aria-hidden>
      {[0, 1, 2].map((index) => (
        <div
          key={index}
          className="flex items-center justify-between rounded-xl border border-primary/10 px-4 py-3 dark:border-primary-bright/15"
        >
          <div className="space-y-2">
            <div className="h-4 w-40 animate-pulse rounded bg-muted" />
            <div className="h-3 w-56 animate-pulse rounded bg-muted/70" />
          </div>
          <div className="h-6 w-11 animate-pulse rounded-full bg-muted" />
        </div>
      ))}
      <div className="h-10 w-40 animate-pulse rounded-lg bg-muted" />
    </div>
  );
}
