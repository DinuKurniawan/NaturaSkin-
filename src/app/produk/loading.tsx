import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col bg-skin-cream font-sans text-skin-ink">
      <SiteHeader />
      <main aria-busy="true" className="flex-1">
        <p role="status" className="sr-only">
          Memuat katalog
        </p>
        <div className="border-b border-skin-line">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex min-h-11 items-center">
              <div className="h-2.5 w-32 rounded bg-skin-line" />
            </div>
            <div className="grid gap-9 pb-10 sm:pb-12 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-end lg:gap-16 lg:pb-16 xl:grid-cols-[minmax(0,1fr)_420px]">
              <div>
                <div className="h-2.5 w-16 rounded bg-skin-line" />
                <div className="mt-5 h-24 w-72 max-w-full rounded bg-skin-sage" />
                <div className="mt-2 h-24 w-56 max-w-full rounded bg-skin-sage" />
                <div className="mt-8 h-4 w-full max-w-sm rounded bg-skin-line" />
              </div>
              <div className="aspect-[16/10] rounded-2xl bg-skin-sage sm:aspect-[16/9] lg:aspect-[5/4]" />
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
          <div className="grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
            <aside aria-hidden="true" className="hidden lg:block">
              <div className="h-8 w-24 rounded bg-skin-sage" />
              <div className="mt-4 h-3 w-full rounded bg-skin-line" />
              <div className="mt-2 h-3 w-4/5 rounded bg-skin-line" />
              <div className="mt-8 space-y-5 border-t border-skin-line pt-7">
                {Array.from({ length: 3 }, (_, index) => (
                  <div key={index}>
                    <div className="h-2.5 w-20 rounded bg-skin-line" />
                    <div className="mt-3 space-y-2">
                      <div className="h-8 rounded bg-skin-sand" />
                      <div className="h-8 rounded bg-skin-sand" />
                      <div className="h-8 rounded bg-skin-sand" />
                    </div>
                  </div>
                ))}
              </div>
            </aside>

            <div>
              <div className="flex items-center justify-between border-b border-skin-line pb-4">
                <div className="h-2.5 w-24 rounded bg-skin-line" />
                <div className="h-2.5 w-32 rounded bg-skin-line" />
              </div>
              <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 md:gap-x-5 lg:gap-x-6">
                {Array.from({ length: 6 }, (_, index) => (
                  <li
                    key={index}
                    className={index % 3 === 1 ? "md:mt-12 lg:mt-16" : undefined}
                  >
                    <div className="aspect-[4/5] animate-pulse rounded-2xl bg-skin-sage motion-reduce:animate-none" />
                    <div className="mt-4 h-5 w-32 rounded bg-skin-line" />
                    <div className="mt-2.5 h-3 w-20 rounded bg-skin-line" />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
