export default function Loading() {
  return (
    <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10">
      <p role="status" className="sr-only">
        Memuat pesan masuk
      </p>
      <div aria-hidden="true" className="motion-reduce:animate-none">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <div className="h-3 w-44 animate-pulse rounded bg-dash-border motion-reduce:animate-none" />
            <div className="mt-4 h-14 w-[min(22rem,70vw)] animate-pulse rounded bg-dash-border motion-reduce:animate-none" />
            <div className="mt-4 h-4 w-[min(26rem,80vw)] animate-pulse rounded bg-dash-border motion-reduce:animate-none" />
          </div>
          <div className="size-24 animate-pulse rounded-full border border-dashed border-dash-border bg-dash-mint/50 motion-reduce:animate-none sm:size-28" />
        </div>

        <div className="mt-7 flex gap-7 border-b border-dash-border pb-4">
          <div className="h-5 w-20 animate-pulse rounded bg-dash-border motion-reduce:animate-none" />
          <div className="h-5 w-28 animate-pulse rounded bg-dash-border motion-reduce:animate-none" />
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((item) => (
            <div
              key={item}
              className="h-56 animate-pulse border border-dash-border bg-dash-paper motion-reduce:animate-none"
            />
          ))}
        </div>
      </div>
    </main>
  );
}
