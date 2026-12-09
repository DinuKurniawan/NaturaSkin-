import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col bg-cat-paper font-sans text-cat-ink">
      <SiteHeader />
      <p role="status" className="sr-only">
        Memuat katalog
      </p>

      <div aria-busy="true" className="flex-1">
        <section className="bg-cat-ink">
          <div className="mx-auto max-w-7xl px-4 pt-5 sm:px-6">
            <div className="h-2.5 w-24 bg-white/15" />
            <div className="mt-10 grid gap-8 pb-10 sm:mt-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16 lg:pb-14">
              <div>
                <div className="h-24 w-4/5 max-w-xl bg-white/10 sm:h-32 lg:h-40" />
                <div className="mt-6 h-3 w-full max-w-md bg-white/10" />
              </div>
              <div className="border-t border-white/15 pt-4 lg:border-0 lg:pt-0 lg:text-right">
                <div className="h-16 w-28 bg-white/10 lg:ml-auto" />
                <div className="mt-2 h-2.5 w-20 bg-white/10 lg:ml-auto" />
              </div>
            </div>
          </div>
        </section>

        <main className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12 xl:gap-16">
            <aside aria-hidden="true" className="hidden lg:block lg:pt-10">
              <div className="flex items-baseline justify-between border-b border-cat-line pb-3">
                <div className="h-3.5 w-12 bg-cat-line" />
              </div>
              <div className="mt-6 space-y-7">
                {Array.from({ length: 3 }, (_, group) => (
                  <div key={group}>
                    <div className="h-3 w-24 bg-cat-line" />
                    <div className="mt-3 space-y-3">
                      {Array.from({ length: 4 }, (_, row) => (
                        <div key={row} className="h-3 w-36 bg-cat-line/70" />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </aside>

            <div className="py-6 lg:py-10">
              <div className="flex items-center justify-between border-b border-cat-line pb-4">
                <div className="h-3 w-40 bg-cat-line" />
                <div className="h-3 w-16 bg-cat-line" />
              </div>
              <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3">
                {Array.from({ length: 6 }, (_, index) => (
                  <li key={index}>
                    <div className="aspect-[4/5] animate-pulse bg-cat-fog motion-reduce:animate-none" />
                    <div className="mt-3 border-b border-cat-line pb-3">
                      <div className="h-4 w-32 bg-cat-line" />
                      <div className="mt-2 h-3 w-20 bg-cat-line/70" />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </main>
      </div>

      <SiteFooter />
    </div>
  );
}
