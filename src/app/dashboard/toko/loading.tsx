export default function Loading() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <p role="status" className="sr-only">
        Memuat kanal pembelian
      </p>
      <div
        aria-hidden="true"
        className="h-8 w-56 animate-pulse rounded-md bg-dash-border motion-reduce:animate-none"
      />
      <div
        aria-hidden="true"
        className="mt-3 h-4 w-72 animate-pulse rounded bg-dash-border motion-reduce:animate-none"
      />
      <div
        aria-hidden="true"
        className="mt-6 h-80 animate-pulse rounded-lg border border-dash-border bg-white motion-reduce:animate-none"
      />
    </main>
  );
}
