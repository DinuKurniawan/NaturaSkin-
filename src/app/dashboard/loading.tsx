export default function Loading() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <p role="status" className="sr-only">
        Memuat ringkasan
      </p>
      <div
        aria-hidden="true"
        className="h-8 w-40 animate-pulse rounded-md bg-dash-border motion-reduce:animate-none"
      />
      <div
        aria-hidden="true"
        className="mt-3 h-4 w-80 max-w-full animate-pulse rounded bg-dash-border motion-reduce:animate-none"
      />
      <div aria-hidden="true" className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {[0, 1, 2, 3].map((item) => (
          <div
            key={item}
            className="h-28 animate-pulse rounded-xl border border-dash-border bg-white motion-reduce:animate-none"
          />
        ))}
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <div
          aria-hidden="true"
          className="h-56 animate-pulse rounded-xl border border-dash-border bg-white motion-reduce:animate-none xl:col-span-2"
        />
        <div
          aria-hidden="true"
          className="h-56 animate-pulse rounded-xl border border-dash-border bg-white motion-reduce:animate-none"
        />
      </div>
    </main>
  );
}
