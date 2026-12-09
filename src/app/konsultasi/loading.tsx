import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col bg-skin-cream font-sans text-skin-ink">
      <SiteHeader />
      <main aria-busy="true" className="flex-1">
        <p role="status" className="sr-only">
          Memuat formulir konsultasi
        </p>

        <div className="animate-pulse motion-reduce:animate-none">
          <section className="bg-skin-olive">
            <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:gap-16 lg:py-20">
              <div>
                <div className="h-3 w-28 rounded bg-skin-cream/25" />
                <div className="mt-6 h-16 w-[min(90%,30rem)] rounded bg-skin-cream/15" />
                <div className="mt-4 h-16 w-[min(70%,22rem)] rounded bg-skin-cream/15" />
                <div className="mt-8 h-4 w-full max-w-md rounded bg-skin-cream/15" />
                <div className="mt-3 h-4 w-4/5 max-w-sm rounded bg-skin-cream/15" />
                <div className="mt-9 h-32 w-full max-w-sm rounded bg-skin-cream/10" />
              </div>
              <div className="grid grid-cols-2 items-start gap-4 sm:gap-6">
                <div className="mt-8 aspect-[3/4] w-full rounded bg-skin-cream/10" />
                <div className="aspect-[2/3] w-full rounded bg-skin-cream/10" />
              </div>
            </div>
          </section>

          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
              <div>
                <div className="h-10 w-[min(90%,20rem)] rounded bg-skin-sage" />
                <div className="mt-6 space-y-3">
                  {Array.from({ length: 4 }, (_, index) => (
                    <div key={index} className="h-3 w-full max-w-xs rounded bg-skin-line" />
                  ))}
                </div>
              </div>
              <div className="rounded border border-skin-line bg-skin-shell p-6 sm:p-9">
                <div className="h-10 w-56 rounded bg-skin-sage" />
                <div className="mt-4 h-3 w-72 max-w-full rounded bg-skin-line" />
                <div className="mt-7 space-y-5">
                  {Array.from({ length: 3 }, (_, index) => (
                    <div key={index}>
                      <div className="h-3 w-24 rounded bg-skin-line" />
                      <div className="mt-2 h-12 w-full rounded border border-skin-line bg-skin-cream/60" />
                    </div>
                  ))}
                  <div className="h-32 w-full rounded border border-skin-line bg-skin-cream/60" />
                  <div className="h-12 w-40 rounded-full bg-skin-sage" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
