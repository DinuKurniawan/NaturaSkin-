import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col bg-skin-cream font-sans text-skin-ink">
      <SiteHeader />
      <main aria-busy="true" className="flex-1 px-4 py-10 sm:px-6 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <p role="status" className="sr-only">
            Memuat paket bundling
          </p>
          <div className="h-3 w-20 rounded bg-skin-line" />
          <div className="mt-5 h-10 w-72 max-w-full rounded bg-skin-sage" />
          <div className="mt-4 h-4 w-80 max-w-full rounded bg-skin-line" />
          <div className="mt-12">
            <div className="h-4 w-24 rounded bg-skin-line" />
            <div className="mt-4 h-8 w-40 rounded bg-skin-sage" />
            <div className="mt-4 h-4 w-80 max-w-full rounded bg-skin-line" />
            <div
              aria-hidden="true"
              className="mt-10 animate-pulse overflow-hidden rounded-xl border border-skin-line bg-skin-shell motion-reduce:animate-none"
            >
              <div className="grid grid-cols-3 gap-px bg-skin-line">
                {Array.from({ length: 3 }, (_, index) => (
                  <div key={index} className="aspect-[4/5] bg-skin-sage" />
                ))}
              </div>
              <div className="p-6 sm:p-8">
                <div className="h-6 w-48 rounded bg-skin-line" />
                <div className="mt-3 h-4 w-64 max-w-full rounded bg-skin-line" />
                <div className="mt-6 h-24 rounded bg-skin-sand" />
                <div className="mt-5 h-12 rounded-full bg-skin-line" />
              </div>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
