import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col bg-skin-cream font-sans text-skin-ink">
      <SiteHeader />
      <main aria-busy="true" className="flex-1">
        <p role="status" className="sr-only">
          Memuat panduan
        </p>

        <div className="animate-pulse motion-reduce:animate-none">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex h-[76px] items-center justify-between border-b border-skin-line">
              <div className="h-3 w-40 rounded bg-skin-line" />
              <div className="h-4 w-28 rounded bg-skin-line" />
            </div>
          </div>

          <article className="mx-auto max-w-7xl px-4 sm:px-6">
            <header className="grid gap-10 pt-10 pb-12 md:grid-cols-12 md:gap-8 md:pt-14 md:pb-16">
              <div className="md:col-span-7">
                <div className="h-4 w-40 rounded bg-skin-line" />
                <div className="mt-5 h-16 w-full rounded bg-skin-sage" />
                <div className="mt-3 h-16 w-4/5 rounded bg-skin-sage" />
                <div className="mt-7 border-t border-skin-line pt-5">
                  <div className="h-4 w-full max-w-xl rounded bg-skin-line" />
                  <div className="mt-3 h-4 w-4/5 max-w-lg rounded bg-skin-line" />
                </div>
                <div className="mt-6 h-3 w-56 rounded bg-skin-line" />
              </div>
              <div className="md:col-span-4 md:col-start-9 md:self-end">
                <div className="border border-skin-line bg-skin-shell p-2">
                  <div className="aspect-[4/5] w-full bg-skin-sand" />
                </div>
                <div className="mt-3 flex justify-between">
                  <div className="h-3 w-24 rounded bg-skin-line" />
                  <div className="h-3 w-20 rounded bg-skin-line" />
                </div>
              </div>
            </header>

            <div className="grid gap-10 border-t border-skin-line pt-10 pb-14 lg:grid-cols-12 lg:gap-8 lg:pt-14 lg:pb-20">
              <div className="space-y-4 lg:col-span-6 lg:col-start-3">
                {Array.from({ length: 10 }, (_, index) => (
                  <div
                    key={index}
                    className="h-4 w-full rounded bg-skin-line"
                    style={{ maxWidth: `${98 - (index % 4) * 6}%` }}
                  />
                ))}
                <div className="mt-10 border-t border-skin-line pt-5">
                  <div className="h-3 w-3/4 rounded bg-skin-line" />
                </div>
              </div>

              <aside className="lg:col-span-3 lg:col-start-10">
                <div className="border-t border-skin-olive/30 pt-4">
                  <div className="h-6 w-40 rounded bg-skin-sage" />
                  <div className="mt-4 h-3 w-full rounded bg-skin-line" />
                  <div className="mt-2 h-3 w-10/12 rounded bg-skin-line" />
                  <div className="mt-2 h-3 w-9/12 rounded bg-skin-line" />
                </div>
              </aside>
            </div>
          </article>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
