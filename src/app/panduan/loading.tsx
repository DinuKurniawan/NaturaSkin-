import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col bg-skin-cream font-sans text-skin-ink">
      <SiteHeader />
      <main aria-busy="true" className="flex-1">
        <p role="status" className="sr-only">
          Memuat panduan perawatan kulit
        </p>

        <div className="animate-pulse motion-reduce:animate-none">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="h-11" />
            <div className="grid gap-12 pt-8 pb-14 md:grid-cols-12 md:gap-8 md:pt-12 md:pb-20">
              <div className="md:col-span-8">
                <div className="h-4 w-44 rounded bg-skin-line" />
                <div className="mt-6 h-24 w-[min(90%,34rem)] rounded bg-skin-sage" />
                <div className="mt-4 h-12 w-[min(70%,24rem)] rounded bg-skin-sage" />
                <div className="mt-8 h-4 w-full max-w-md rounded bg-skin-line" />
              </div>
              <div className="space-y-3 md:col-span-3 md:col-start-10 md:self-end">
                <div className="h-9 rounded border-b border-skin-line bg-skin-line/50" />
                <div className="h-9 rounded border-b border-skin-line bg-skin-line/50" />
                <div className="h-9 rounded border-b border-skin-line bg-skin-line/50" />
              </div>
            </div>
          </div>

          <div className="bg-skin-olive py-14 md:py-20">
            <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-12 md:items-end">
              <div className="space-y-4 md:col-span-7">
                <div className="h-3 w-28 rounded bg-skin-cream/20" />
                <div className="h-16 w-[min(90%,34rem)] rounded bg-skin-cream/15" />
                <div className="h-16 w-[min(70%,26rem)] rounded bg-skin-cream/15" />
                <div className="mt-6 h-4 w-full max-w-md rounded bg-skin-cream/15" />
              </div>
              <div className="md:col-span-5 md:col-start-9">
                <div className="aspect-[2/3] w-full bg-skin-cream/10" />
              </div>
            </div>
          </div>

          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
            <div className="h-14 w-[min(70%,20rem)] rounded bg-skin-sage" />
            <div className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-12">
              <div className="md:col-span-5">
                <div className="aspect-[2/3] bg-skin-sand" />
                <div className="mt-5 h-4 w-28 rounded bg-skin-line" />
                <div className="mt-3 h-7 w-full rounded bg-skin-sage" />
              </div>
              <div className="md:col-span-6 md:col-start-7 md:mt-24">
                <div className="aspect-[4/3] bg-skin-sand" />
                <div className="mt-5 h-4 w-28 rounded bg-skin-line" />
                <div className="mt-3 h-7 w-full rounded bg-skin-sage" />
              </div>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
