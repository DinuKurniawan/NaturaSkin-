export default function Loading() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:py-12">
      <p role="status" className="sr-only">
        Memuat kanal toko
      </p>
      <div
        aria-hidden="true"
        className="h-16 w-64 animate-pulse rounded bg-dash-border motion-reduce:animate-none"
      />
      <div
        aria-hidden="true"
        className="mt-4 h-4 w-80 max-w-full animate-pulse rounded bg-dash-border motion-reduce:animate-none"
      />
      <div aria-hidden="true" className="mt-6 flex gap-2">
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className="h-7 w-24 animate-pulse rounded-full bg-dash-border motion-reduce:animate-none"
          />
        ))}
      </div>
      <div
        aria-hidden="true"
        className="mt-10 h-4 w-40 animate-pulse rounded bg-dash-border motion-reduce:animate-none"
      />
      <div aria-hidden="true" className="mt-5 columns-1 gap-5 sm:columns-2 xl:columns-3">
        {[0, 1, 2, 3].map((item) => (
          <div
            key={item}
            className="mb-5 h-72 break-inside-avoid animate-pulse rounded-[26px] border border-dash-border bg-dash-paper motion-reduce:animate-none"
          />
        ))}
      </div>
    </main>
  );
}
