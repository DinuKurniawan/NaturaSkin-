export default function Loading() {
  return (
    <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10">
      <p role="status" className="sr-only">
        Memuat ringkasan
      </p>
      <div
        aria-hidden="true"
        className="h-3 w-44 animate-pulse bg-dash-border motion-reduce:animate-none"
      />
      <div
        aria-hidden="true"
        className="mt-4 h-14 w-[min(28rem,90%)] animate-pulse bg-dash-border motion-reduce:animate-none"
      />
      <div
        aria-hidden="true"
        className="mt-4 h-4 w-96 max-w-full animate-pulse bg-dash-border motion-reduce:animate-none"
      />
      <div
        aria-hidden="true"
        className="mt-9 grid grid-cols-2 gap-y-7 border-y border-dash-border py-6 sm:grid-cols-4 sm:gap-y-0 sm:divide-x sm:divide-dash-border"
      >
        {[0, 1, 2, 3].map((item) => (
          <div key={item} className="sm:px-6 sm:first:pl-0 sm:last:pr-0">
            <div className="h-3 w-24 animate-pulse bg-dash-border motion-reduce:animate-none" />
            <div className="mt-3 h-10 w-16 animate-pulse bg-dash-border motion-reduce:animate-none" />
            <div className="mt-3 h-3 w-32 animate-pulse bg-dash-border motion-reduce:animate-none" />
          </div>
        ))}
      </div>
      <div className="mt-12 grid gap-10 xl:grid-cols-[minmax(0,1.85fr)_minmax(0,1fr)] xl:gap-12">
        <div className="columns-2 gap-3 lg:columns-3">
          {[0, 1, 2, 3].map((item) => (
            <div
              key={item}
              aria-hidden="true"
              className="mb-3 h-64 break-inside-avoid animate-pulse border border-dash-border bg-dash-paper motion-reduce:animate-none"
            />
          ))}
        </div>
        <div className="space-y-8">
          <div
            aria-hidden="true"
            className="h-56 animate-pulse border-t border-dash-border bg-dash-paper motion-reduce:animate-none"
          />
          <div
            aria-hidden="true"
            className="h-44 animate-pulse border-t border-dash-border bg-dash-paper motion-reduce:animate-none"
          />
        </div>
      </div>
    </main>
  );
}
