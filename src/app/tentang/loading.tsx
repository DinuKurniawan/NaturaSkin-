import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col bg-skin-cream font-sans text-skin-ink">
      <SiteHeader />
      <main aria-busy="true" className="flex-1">
        <p role="status" className="sr-only">
          Memuat profil perusahaan
        </p>

        <div className="animate-pulse motion-reduce:animate-none">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
            <div className="flex h-[76px] items-center justify-between border-b border-skin-line">
              <div className="h-3 w-32 rounded bg-skin-line" />
              <div className="h-3 w-40 rounded bg-skin-line" />
            </div>

            <div className="grid gap-12 pt-10 pb-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-16 lg:pt-14 lg:pb-24">
              <div>
                <div className="h-20 w-[min(90%,28rem)] rounded bg-skin-sage sm:h-24" />
                <div className="mt-4 h-20 w-[min(70%,18rem)] rounded bg-skin-sage sm:h-24" />
                <div className="mt-9 border-l-2 border-skin-line pl-5">
                  <div className="h-4 w-full max-w-xl rounded bg-skin-line" />
                  <div className="mt-3 h-4 w-11/12 max-w-lg rounded bg-skin-line" />
                  <div className="mt-3 h-4 w-4/5 max-w-md rounded bg-skin-line" />
                </div>
                <div className="mt-10 flex gap-4">
                  <div className="h-11 w-36 rounded-full bg-skin-sage" />
                  <div className="h-11 w-36 rounded-full border border-skin-line" />
                </div>
              </div>
              <div>
                <div className="aspect-[2/3] w-full max-w-sm rounded bg-skin-sand" />
                <div className="mt-3 flex justify-between border-t border-skin-line pt-3">
                  <div className="h-3 w-28 rounded bg-skin-line" />
                  <div className="h-3 w-20 rounded bg-skin-line" />
                </div>
              </div>
            </div>
          </div>

          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
            <div className="h-3 w-32 rounded bg-skin-line" />
            <div className="mt-6 space-y-4">
              {Array.from({ length: 5 }, (_, index) => (
                <div
                  key={index}
                  className="h-4 w-full rounded bg-skin-line"
                  style={{ maxWidth: `${92 - index * 7}%` }}
                />
              ))}
            </div>
            <div className="mt-14 grid gap-10 lg:grid-cols-3">
              {Array.from({ length: 3 }, (_, index) => (
                <div key={index}>
                  <div className="h-10 w-32 rounded bg-skin-sage" />
                  <div className="mt-4 h-3 w-full rounded bg-skin-line" />
                  <div className="mt-2 h-3 w-10/12 rounded bg-skin-line" />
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
