export function BoardLoading({ label }: { label: string }) {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:py-12">
      <p role="status" className="sr-only">
        {label}
      </p>
      <div className="border-b border-dash-border pb-7 sm:pb-8">
        <div
          aria-hidden="true"
          className="h-16 w-64 animate-pulse rounded bg-dash-border motion-reduce:animate-none"
        />
        <div
          aria-hidden="true"
          className="mt-4 h-4 w-80 max-w-full animate-pulse rounded bg-dash-border motion-reduce:animate-none"
        />
      </div>
      <div aria-hidden="true" className="mt-6 flex gap-2">
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className="h-7 w-24 animate-pulse rounded-full bg-dash-border motion-reduce:animate-none"
          />
        ))}
      </div>
      <div aria-hidden="true" className="mt-10 columns-1 gap-5 sm:columns-2 xl:columns-3">
        {[0, 1, 2, 3, 4, 5].map((item) => (
          <div
            key={item}
            className="mb-5 h-72 break-inside-avoid animate-pulse rounded-[26px] border border-dash-border bg-dash-paper motion-reduce:animate-none"
          />
        ))}
      </div>
    </main>
  );
}

export function SettingsLoading({ label }: { label: string }) {
  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10 lg:py-12">
      <p role="status" className="sr-only">
        {label}
      </p>
      <div
        aria-hidden="true"
        className="h-3 w-44 animate-pulse rounded bg-dash-border motion-reduce:animate-none"
      />
      <div
        aria-hidden="true"
        className="mt-4 h-14 w-[min(24rem,80vw)] animate-pulse rounded bg-dash-border motion-reduce:animate-none"
      />
      <div aria-hidden="true" className="mt-6 flex gap-2">
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className="h-11 w-36 animate-pulse rounded-full bg-dash-border motion-reduce:animate-none"
          />
        ))}
      </div>
      <div
        aria-hidden="true"
        className="mt-8 h-80 animate-pulse rounded-[26px] border border-dash-border bg-dash-paper motion-reduce:animate-none"
      />
    </main>
  );
}
