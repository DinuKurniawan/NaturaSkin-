import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col bg-skin-cream font-sans text-skin-ink">
      <SiteHeader />
      <main aria-busy="true" className="flex-1 px-4 py-10 sm:px-6 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <p role="status" className="sr-only">
            Memuat katalog
          </p>
          <div className="h-3 w-24 rounded bg-skin-line" />
          <div className="mt-4 h-10 w-64 rounded bg-skin-sage" />
          <div className="mt-8 h-28 rounded-xl border border-skin-line bg-skin-shell" />
          <ul
            aria-hidden="true"
            className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6"
          >
            {Array.from({ length: 6 }, (_, index) => (
              <li key={index}>
                <div className="aspect-[4/5] animate-pulse rounded-xl bg-skin-sage motion-reduce:animate-none" />
                <div className="mt-4 h-3 w-20 rounded bg-skin-line" />
                <div className="mt-2 h-5 w-32 rounded bg-skin-line" />
                <div className="mt-2 h-4 w-24 rounded bg-skin-line" />
              </li>
            ))}
          </ul>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
