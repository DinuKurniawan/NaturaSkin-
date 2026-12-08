import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col bg-skin-cream font-sans text-skin-ink">
      <SiteHeader />
      <main aria-busy="true" className="flex-1 px-4 py-10 sm:px-6 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <p role="status" className="sr-only">
            Memuat panduan perawatan kulit
          </p>
          <div className="h-3 w-20 rounded bg-skin-line" />
          <div className="mt-5 h-10 w-80 max-w-full rounded bg-skin-sage" />
          <div className="mt-4 h-4 w-96 max-w-full rounded bg-skin-line" />
          <div className="mt-12 animate-pulse motion-reduce:animate-none">
            <div className="overflow-hidden rounded-xl border border-skin-line bg-skin-shell lg:grid lg:grid-cols-2">
              <div className="aspect-[16/10] bg-skin-sage" />
              <div className="p-6 sm:p-8 lg:p-10">
                <div className="h-3 w-32 rounded bg-skin-line" />
                <div className="mt-4 h-8 w-64 max-w-full rounded bg-skin-sage" />
                <div className="mt-4 h-4 w-full rounded bg-skin-line" />
                <div className="mt-2 h-4 w-3/4 rounded bg-skin-line" />
              </div>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 3 }, (_, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-xl border border-skin-line bg-skin-shell"
                >
                  <div className="aspect-[16/10] bg-skin-sage" />
                  <div className="p-6">
                    <div className="h-3 w-28 rounded bg-skin-line" />
                    <div className="mt-4 h-6 w-48 max-w-full rounded bg-skin-sage" />
                    <div className="mt-3 h-4 w-full rounded bg-skin-line" />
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
