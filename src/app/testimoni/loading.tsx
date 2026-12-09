import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col bg-skin-cream font-sans text-skin-ink">
      <SiteHeader />
      <main aria-busy="true" className="flex-1">
        <p role="status" className="sr-only">
          Memuat testimoni
        </p>

        <div className="animate-pulse motion-reduce:animate-none">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="h-11" />
            <div className="grid gap-10 pb-14 pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] lg:items-end lg:gap-16 lg:pb-20 lg:pt-12">
              <div>
                <div className="h-4 w-44 rounded bg-skin-line" />
                <div className="mt-5 h-24 w-[min(90%,32rem)] rounded bg-skin-sage sm:h-28" />
                <div className="mt-6 h-4 w-full max-w-md rounded bg-skin-line" />
                <div className="mt-3 h-4 w-4/5 max-w-sm rounded bg-skin-line" />
              </div>
              <div className="flex gap-6">
                <div className="h-20 w-20 rounded-full border border-dashed border-skin-line bg-skin-sage/60" />
                <div className="space-y-3 pt-2">
                  <div className="h-3 w-24 rounded bg-skin-line" />
                  <div className="h-3 w-20 rounded bg-skin-line" />
                  <div className="h-3 w-28 rounded bg-skin-line" />
                </div>
              </div>
            </div>
          </div>

          <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
            <div className="columns-1 gap-5 sm:columns-2 xl:columns-3">
              {Array.from({ length: 6 }, (_, index) => (
                <div
                  key={index}
                  className="mb-5 break-inside-avoid rounded-[26px] border border-skin-line bg-skin-shell p-6"
                >
                  <div className="h-4 w-40 rounded bg-skin-sage" />
                  <div className="mt-4 h-3 w-full rounded bg-skin-line" />
                  <div className="mt-2 h-3 w-11/12 rounded bg-skin-line" />
                  <div className="mt-2 h-3 w-3/4 rounded bg-skin-line" />
                  <div className="mt-6 flex items-center gap-3">
                    <div className="size-9 rounded-full bg-skin-sage" />
                    <div className="h-3 w-28 rounded bg-skin-line" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
