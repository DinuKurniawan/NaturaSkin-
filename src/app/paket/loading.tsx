import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col bg-skin-cream font-sans text-skin-ink">
      <SiteHeader />
      <main aria-busy="true" className="flex-1">
        <p role="status" className="sr-only">
          Memuat paket bundling
        </p>

        <div className="mx-auto max-w-7xl px-4 pt-6 pb-14 sm:px-6 lg:pb-20">
          <div className="h-3 w-24 rounded bg-skin-line" />
          <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12 md:items-start md:gap-10 lg:gap-16">
            <div className="md:col-span-7">
              <div className="h-16 w-4/5 rounded bg-skin-sage sm:h-24" />
              <div className="mt-2 h-16 w-3/5 rounded bg-skin-sage sm:h-24" />
              <div className="mt-8 h-4 w-full max-w-md rounded bg-skin-line" />
              <div className="mt-2 h-4 w-2/3 max-w-sm rounded bg-skin-line" />
              <div className="mt-6 h-4 w-48 max-w-full rounded bg-skin-line" />
            </div>
            <div className="animate-pulse motion-reduce:animate-none md:col-span-5 md:col-start-8 md:mt-10 lg:col-span-4 lg:col-start-9 lg:mt-24">
              <div className="border border-skin-line bg-skin-sand p-2 sm:p-3">
                <div className="aspect-[3/4] w-full bg-skin-sand" />
              </div>
              <div className="mt-3 h-4 w-2/3 rounded bg-skin-line" />
            </div>
          </div>
        </div>

        <div className="bg-skin-olive px-4 py-14 sm:px-6 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="h-10 w-56 rounded bg-skin-cream/20" />
            <div className="mt-10 border-t border-skin-cream/20">
              {Array.from({ length: 3 }, (_, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 border-b border-skin-cream/20 py-5"
                >
                  <div className="h-3 w-6 rounded bg-skin-cream/15" />
                  <div className="h-7 w-48 max-w-full rounded bg-skin-cream/15" />
                  <div className="ml-auto h-4 w-20 rounded bg-skin-cream/15" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="animate-pulse py-14 motion-reduce:animate-none lg:py-24">
            <div className="grid gap-10 md:grid-cols-12 md:gap-10 lg:gap-16">
              <div className="grid grid-cols-2 items-start gap-3 sm:gap-4 md:col-span-5">
                <div className="col-span-2 aspect-[4/3] border border-skin-line bg-skin-sand" />
                <div className="aspect-[3/4] border border-skin-line bg-skin-sand" />
                <div className="aspect-[3/4] border border-skin-line bg-skin-sand" />
              </div>
              <div className="md:col-span-7 md:col-start-6 lg:col-span-6 lg:col-start-7">
                <div className="h-4 w-32 rounded bg-skin-line" />
                <div className="mt-3 h-12 w-3/4 rounded bg-skin-sage" />
                <div className="mt-6 h-16 w-full rounded bg-skin-line/70" />
                <div className="mt-8 h-40 w-full rounded bg-skin-sand" />
                <div className="mt-6 h-12 w-44 rounded-full bg-skin-line" />
              </div>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
