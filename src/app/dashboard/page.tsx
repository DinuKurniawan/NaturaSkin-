import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import StockBadge from "@/components/stock-badge";
import { auth } from "@/auth";
import { jakartaDayStart, jakartaMonthStart } from "@/lib/analytics";
import { formatNumber, formatRupiah } from "@/lib/format";
import { getPrisma } from "@/lib/prisma";
import { PLATFORM_LABELS, STORE_PLATFORMS } from "@/lib/store-platforms";

export const metadata: Metadata = {
  title: "Ringkasan studio · Dashboard",
};

// ponytail: ringkasan baca sesi + database per request; blocking lebih sederhana daripada Suspense.
export const instant = false;

const link =
  "text-xs font-medium text-dash-teal-700 underline decoration-dash-teal-700/35 underline-offset-4 transition-colors hover:decoration-dash-teal-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dash-teal-600";

const storePalette = ["#24430f", "#6f8a4e", "#b07a5a", "#c3c8ab"];

const pinFrames = [
  "aspect-[4/3]",
  "aspect-[4/5]",
  "aspect-square",
  "aspect-[4/5]",
  "aspect-[4/3]",
];

function BottleMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 8h14l-1 12H6L5 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ akses?: string }>;
}) {
  const session = await auth();
  if (!session?.user) redirect("/login");
  const { akses } = await searchParams;

  const prisma = getPrisma();
  const todayStart = jakartaDayStart();
  const monthStart = jakartaMonthStart();
  const [
    todayVisitors,
    monthVisitors,
    monthlyProductViews,
    topViewRows,
    storeClickRows,
    unreadMessages,
    totalProducts,
    soldOutCount,
    categories,
    latestProducts,
    soldOutProducts,
    publishedTestimonials,
    draftTestimonials,
    publishedMedia,
    draftMedia,
  ] = await Promise.all([
    prisma.pageView.groupBy({
      by: ["visitorId"],
      where: { createdAt: { gte: todayStart } },
    }),
    prisma.pageView.groupBy({
      by: ["visitorId"],
      where: { createdAt: { gte: monthStart } },
    }),
    prisma.productEvent.count({
      where: { kind: "VIEW", createdAt: { gte: monthStart } },
    }),
    prisma.productEvent.groupBy({
      by: ["productId"],
      where: { kind: "VIEW", createdAt: { gte: monthStart } },
      _count: { _all: true },
      orderBy: { _count: { productId: "desc" } },
      take: 5,
    }),
    prisma.productEvent.groupBy({
      by: ["platform"],
      where: { kind: "STORE_CLICK", createdAt: { gte: monthStart } },
      _count: { _all: true },
    }),
    prisma.contactMessage.count({ where: { read: false } }),
    prisma.product.count(),
    prisma.product.count({ where: { stock: "SOLD_OUT" } }),
    prisma.category.findMany({
      orderBy: { name: "asc" },
      select: { id: true, name: true, _count: { select: { products: true } } },
    }),
    prisma.product.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      select: {
        id: true,
        name: true,
        price: true,
        stock: true,
        imageUrl: true,
        category: { select: { name: true } },
      },
    }),
    prisma.product.findMany({
      where: { stock: "SOLD_OUT" },
      orderBy: { updatedAt: "desc" },
      take: 4,
      select: {
        id: true,
        name: true,
        imageUrl: true,
        category: { select: { name: true } },
      },
    }),
    prisma.testimonial.count({ where: { published: true } }),
    prisma.testimonial.count({ where: { published: false } }),
    prisma.mediaMention.count({ where: { published: true } }),
    prisma.mediaMention.count({ where: { published: false } }),
  ]);

  const viewedProductNames = await prisma.product.findMany({
    where: { id: { in: topViewRows.map((row) => row.productId) } },
    select: { id: true, name: true },
  });
  const nameById = new Map(viewedProductNames.map((item) => [item.id, item.name]));
  const topViewed = topViewRows.map((row) => ({
    id: row.productId,
    name: nameById.get(row.productId) ?? "Produk dihapus",
    count: row._count._all,
  }));

  const clicksByPlatform = new Map(
    storeClickRows.map((row) => [row.platform, row._count._all]),
  );
  const storeClickRowsChart = STORE_PLATFORMS.map((platform) => ({
    platform,
    label: PLATFORM_LABELS[platform],
    count: clicksByPlatform.get(platform) ?? 0,
  }));
  const storeClickTotal = storeClickRowsChart.reduce((sum, row) => sum + row.count, 0);
  const storeSegments = storeClickRowsChart.map((row, index) => ({
    ...row,
    color: storePalette[index] ?? storePalette[storePalette.length - 1],
    width: storeClickTotal > 0 ? (row.count / storeClickTotal) * 100 : 0,
  }));
  const maxProductViews = Math.max(1, ...topViewed.map((row) => row.count));

  const displayName = session.user.name ?? session.user.email ?? "Admin";
  const email = session.user.email ?? "";
  const initial = displayName.charAt(0).toUpperCase();

  const todayLabel = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(new Date());

  const categoryChart = [...categories].sort(
    (a, b) => b._count.products - a._count.products || a.name.localeCompare(b.name),
  );
  const maxProducts = Math.max(1, ...categoryChart.map((item) => item._count.products));

  const contentTotal =
    publishedTestimonials + publishedMedia + draftTestimonials + draftMedia;
  const contentSegments = [
    {
      label: "Testimoni tayang",
      count: publishedTestimonials,
      color: "var(--color-dash-teal-500)",
    },
    {
      label: "Media tayang",
      count: publishedMedia,
      color: "var(--color-dash-success)",
    },
    {
      label: "Draft",
      count: draftTestimonials + draftMedia,
      color: "var(--color-dash-neutral)",
    },
  ];

  const stops: string[] = [];
  let cursor = 0;
  for (const segment of contentSegments) {
    if (segment.count === 0) continue;
    const start = (cursor / contentTotal) * 100;
    cursor += segment.count;
    const end = (cursor / contentTotal) * 100;
    stops.push(`${segment.color} ${start}% ${end}%`);
  }
  const donutBackground =
    contentTotal > 0
      ? `conic-gradient(${stops.join(", ")})`
      : "conic-gradient(var(--color-dash-border) 0% 100%)";

  return (
    <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10">
      <div className="skin-fade">
        <header className="flex flex-wrap items-start justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs text-dash-muted">{todayLabel}</p>
            <h1 className="mt-3 font-display text-[clamp(2.6rem,5vw,3.9rem)] leading-[0.92] tracking-tight text-dash-strong">
              Ringkasan studio.
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-dash-body">
              Kunjungan, minat produk, dan pesan masuk. Angka diambil langsung dari database.
            </p>
          </div>

          <div className="flex items-center gap-3 sm:pt-1">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium text-dash-text">{displayName}</p>
              <p className="text-xs text-dash-muted">{email || "Administrator"}</p>
            </div>
            <span
              aria-hidden="true"
              className="flex size-10 shrink-0 items-center justify-center rounded-full border border-dash-teal-600/20 bg-dash-mint text-sm font-semibold text-dash-teal-700"
            >
              {initial}
            </span>
          </div>
        </header>

        {akses === "ditolak" && (
          <p
            role="alert"
            className="mt-6 border-l-2 border-dash-danger-text bg-dash-danger-bg/70 px-4 py-3 text-sm text-dash-danger-text"
          >
            Peran akun Anda tidak punya akses ke halaman itu.
          </p>
        )}

        <dl
          aria-label="Angka utama bulan ini"
          className="mt-9 grid grid-cols-2 gap-y-7 border-y border-dash-border py-6 sm:grid-cols-4 sm:gap-y-0 sm:divide-x sm:divide-dash-border"
        >
          <div className="sm:px-6 sm:first:pl-0 sm:last:pr-0">
            <dt className="text-xs text-dash-muted">Pengunjung hari ini</dt>
            <dd className="mt-2 font-sans text-[2.5rem] font-light leading-none tabular-nums tracking-[-0.03em] text-dash-strong">
              {formatNumber(todayVisitors.length)}
            </dd>
            <p className="mt-2 text-[11px] text-dash-muted">Kunjungan unik sejak 00.00 WIB</p>
          </div>

          <div className="sm:px-6 sm:first:pl-0 sm:last:pr-0">
            <dt className="text-xs text-dash-muted">Pengunjung bulan ini</dt>
            <dd className="mt-2 font-sans text-[2.5rem] font-light leading-none tabular-nums tracking-[-0.03em] text-dash-strong">
              {formatNumber(monthVisitors.length)}
            </dd>
            <p className="mt-2 text-[11px] text-dash-muted">Kunjungan unik bulan berjalan</p>
          </div>

          <div className="sm:px-6 sm:first:pl-0 sm:last:pr-0">
            <dt className="text-xs text-dash-muted">Klik pembelian</dt>
            <dd className="mt-2 font-sans text-[2.5rem] font-light leading-none tabular-nums tracking-[-0.03em] text-dash-strong">
              {formatNumber(storeClickTotal)}
            </dd>
            <p className="mt-2 text-[11px] text-dash-muted">Shopee, Tokopedia, TikTok, WhatsApp</p>
          </div>

          <div className="sm:px-6 sm:first:pl-0 sm:last:pr-0">
            <dt className="text-xs text-dash-muted">Pesan baru</dt>
            <dd className="mt-2 font-sans text-[2.5rem] font-light leading-none tabular-nums tracking-[-0.03em] text-dash-strong">
              {formatNumber(unreadMessages)}
            </dd>
            <p className="mt-2 text-[11px] text-dash-muted">
              {unreadMessages > 0 ? (
                <Link href="/dashboard/pesan?status=unread" className={link}>
                  Buka pesan belum dibaca
                </Link>
              ) : (
                "Semua pesan sudah dibaca"
              )}
            </p>
          </div>
        </dl>
      </div>

      <div className="mt-12 grid gap-10 xl:grid-cols-[minmax(0,1.85fr)_minmax(0,1fr)] xl:gap-12">
        <section aria-labelledby="papan-studio">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-dash-border pb-4">
            <div>
              <h2
                id="papan-studio"
                className="font-display text-3xl leading-none tracking-tight text-dash-strong"
              >
                Papan studio
              </h2>
              <p className="mt-2 text-xs text-dash-muted">
                Produk terbaru dan arsip meja kerja NaturaSkin.
              </p>
            </div>
            <Link href="/dashboard/produk" className={link}>
              Semua produk
            </Link>
          </div>

          <div className="mt-4 columns-2 gap-3 lg:columns-3">
            <figure className="mb-3 break-inside-avoid border border-dash-border bg-dash-paper p-2">
              <Image
                src="/images/stock/lifestyle-marble.webp"
                width={1200}
                height={1800}
                sizes="(min-width: 1280px) 22vw, 44vw"
                alt="Susunan produk NaturaSkin di atas meja marmer terang"
                className="h-auto w-full"
              />
              <figcaption className="px-1.5 pb-1 pt-2.5 text-[11px] text-dash-muted">
                Arsip studio · meja rias, pagi ini
              </figcaption>
            </figure>

            {latestProducts.map((product, index) => (
              <figure
                key={product.id}
                className="mb-3 break-inside-avoid border border-dash-border bg-dash-paper transition-colors hover:border-dash-teal-600/45"
              >
                <Link
                  href={`/dashboard/produk/${product.id}`}
                  className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dash-teal-600"
                >
                  <div
                    className={`relative ${pinFrames[index % pinFrames.length]} bg-dash-mint/55`}
                  >
                    {product.imageUrl ? (
                      <Image
                        src={product.imageUrl}
                        alt=""
                        fill
                        sizes="(min-width: 1280px) 22vw, 44vw"
                        className="object-contain p-3"
                      />
                    ) : (
                      <span className="flex h-full items-center justify-center text-dash-teal-600">
                        <BottleMark />
                      </span>
                    )}
                  </div>
                  <figcaption className="border-t border-dash-border px-3 py-3">
                    <p className="font-display text-xl leading-tight text-dash-strong">
                      {product.name}
                    </p>
                    <div className="mt-1.5 flex items-baseline justify-between gap-2 text-[11px] text-dash-muted">
                      <span className="truncate">{product.category.name}</span>
                      <span className="shrink-0 tabular-nums">{formatRupiah(product.price)}</span>
                    </div>
                    <div className="mt-2.5">
                      <StockBadge stock={product.stock} />
                    </div>
                  </figcaption>
                </Link>
              </figure>
            ))}

            <figure className="mb-3 break-inside-avoid border border-dash-border bg-dash-sage p-5">
              <blockquote className="font-display text-2xl italic leading-[1.2] text-dash-teal-700">
                “Kulit yang tenang datang dari ritual yang diulang.”
              </blockquote>
              <figcaption className="mt-4 text-[11px] text-dash-body">Tim NaturaSkin</figcaption>
            </figure>
          </div>

          {latestProducts.length === 0 && (
            <p className="mt-5 text-sm leading-relaxed text-dash-body">
              Belum ada produk.{" "}
              <Link href="/dashboard/produk" className={link}>
                Tambah produk pertama
              </Link>{" "}
              untuk mulai mengisi papan.
            </p>
          )}
        </section>

        <aside className="border-t border-dash-border pt-7 xl:border-l xl:border-t-0 xl:pl-9 xl:pt-0">
          <section aria-labelledby="paling-dilihat">
            <div className="flex items-baseline justify-between gap-3">
              <h2
                id="paling-dilihat"
                className="font-display text-2xl leading-none tracking-tight text-dash-strong"
              >
                Paling dilihat
              </h2>
              <Link href="/dashboard/produk" className={link}>
                Kelola produk
              </Link>
            </div>
            <p className="mt-2 text-xs text-dash-muted">
              {formatNumber(monthlyProductViews)} kali dilihat bulan ini.
            </p>

            {topViewed.length === 0 ? (
              <p className="mt-5 text-sm leading-relaxed text-dash-body">
                Belum ada kunjungan produk bulan ini.
              </p>
            ) : (
              <ol className="mt-5 space-y-4">
                {topViewed.map((product, index) => {
                  const width = Math.max(4, (product.count / maxProductViews) * 100);
                  return (
                    <li key={product.id}>
                      <div className="flex items-baseline gap-3">
                        <span
                          aria-hidden="true"
                          className="text-xs font-medium leading-none tabular-nums text-dash-muted"
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <Link
                          href={`/dashboard/produk/${product.id}`}
                          className="min-w-0 flex-1 truncate text-sm text-dash-body transition-colors hover:text-dash-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
                        >
                          {product.name}
                        </Link>
                        <span className="shrink-0 text-sm font-medium tabular-nums text-dash-text">
                          {formatNumber(product.count)}
                        </span>
                      </div>
                      <div className="ml-8 mt-2 h-[3px] bg-dash-teal-50">
                        <div
                          className="h-full bg-dash-teal-600"
                          style={{ width: `${width}%` }}
                        />
                      </div>
                    </li>
                  );
                })}
              </ol>
            )}
          </section>

          <section aria-labelledby="klik-toko" className="mt-9 border-t border-dash-border pt-7">
            <div className="flex items-baseline justify-between gap-3">
              <h2
                id="klik-toko"
                className="font-display text-2xl leading-none tracking-tight text-dash-strong"
              >
                Klik menuju toko
              </h2>
              <Link href="/dashboard/toko" className={link}>
                Kanal toko
              </Link>
            </div>
            <p className="mt-2 text-xs text-dash-muted">
              {formatNumber(storeClickTotal)} klik bulan ini.
            </p>

            {storeClickTotal === 0 ? (
              <p className="mt-5 text-sm leading-relaxed text-dash-body">
                Belum ada klik tombol pembelian. Klik Shopee, Tokopedia, TikTok Shop, dan WhatsApp
                di halaman produk publik akan tercatat di sini.
              </p>
            ) : (
              <>
                <div
                  aria-hidden="true"
                  className="mt-5 flex h-2.5 overflow-hidden bg-dash-teal-50"
                >
                  {storeSegments.map((segment) =>
                    segment.count > 0 ? (
                      <span
                        key={segment.platform}
                        style={{
                          width: `${segment.width}%`,
                          backgroundColor: segment.color,
                        }}
                      />
                    ) : null,
                  )}
                </div>
                <ul className="mt-4 grid grid-cols-2 gap-x-5 gap-y-3">
                  {storeSegments.map((segment) => (
                    <li
                      key={segment.platform}
                      className="flex items-center justify-between gap-2 text-xs"
                    >
                      <span className="flex min-w-0 items-center gap-2 text-dash-body">
                        <span
                          aria-hidden="true"
                          className="size-2 shrink-0 rounded-full"
                          style={{ backgroundColor: segment.color }}
                        />
                        <span className="truncate">{segment.label}</span>
                      </span>
                      <span className="shrink-0 font-medium tabular-nums text-dash-text">
                        {formatNumber(segment.count)}
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>

          <section
            aria-labelledby="stok-habis-ringkas"
            className="mt-9 border-t border-dash-border pt-7"
          >
            <div className="flex items-baseline justify-between gap-3">
              <h2
                id="stok-habis-ringkas"
                className="font-display text-2xl leading-none tracking-tight text-dash-strong"
              >
                Perlu restock
              </h2>
              <Link href="/dashboard/produk" className={link}>
                Lihat
              </Link>
            </div>
            <p className="mt-2 text-xs text-dash-muted">
              {soldOutCount > 0
                ? `${soldOutCount} produk berstatus sold out.`
                : "Semua stok tersedia."}
            </p>

            {soldOutProducts.length > 0 && (
              <ul className="mt-4 divide-y divide-dash-border border-b border-dash-border">
                {soldOutProducts.map((product) => (
                  <li key={product.id}>
                    <Link
                      href={`/dashboard/produk/${product.id}`}
                      className="flex items-center gap-3 py-3 transition-colors hover:text-dash-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
                    >
                      <span className="relative size-11 shrink-0 border border-dash-border bg-dash-mint/55">
                        {product.imageUrl ? (
                          <Image
                            src={product.imageUrl}
                            alt=""
                            fill
                            sizes="44px"
                            className="object-contain p-1"
                          />
                        ) : (
                          <span className="flex h-full items-center justify-center text-dash-teal-600">
                            <BottleMark />
                          </span>
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium text-dash-text">
                          {product.name}
                        </span>
                        <span className="block truncate text-[11px] text-dash-muted">
                          {product.category.name}
                        </span>
                      </span>
                      <StockBadge stock="SOLD_OUT" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </aside>
      </div>

      <div className="mt-12 grid gap-x-10 gap-y-10 lg:grid-cols-5">
        <section
          aria-labelledby="kategori"
          className="border-t border-dash-border pt-5 lg:col-span-3"
        >
          <div className="flex items-baseline justify-between gap-3">
            <h2
              id="kategori"
              className="font-display text-2xl leading-none tracking-tight text-dash-strong"
            >
              Produk per kategori
            </h2>
            <Link href="/dashboard/kategori" className={link}>
              Kelola
            </Link>
          </div>
          <p className="mt-2 text-xs text-dash-muted">
            {totalProducts} produk dalam {categories.length} kategori.
          </p>

          {totalProducts === 0 ? (
            <p className="mt-5 text-sm leading-relaxed text-dash-body">
              Belum ada produk.{" "}
              <Link href="/dashboard/produk" className={link}>
                Tambah produk
              </Link>{" "}
              untuk melihat sebaran kategori.
            </p>
          ) : (
            <ul className="mt-4 space-y-3.5">
              {categoryChart.map((category) => {
                const count = category._count.products;
                const width = count === 0 ? 0 : Math.max(4, (count / maxProducts) * 100);
                return (
                  <li key={category.id}>
                    <div className="flex items-baseline justify-between gap-3 text-sm">
                      <span className="truncate text-dash-body">{category.name}</span>
                      <span className="shrink-0 font-medium tabular-nums text-dash-text">
                        {count}
                      </span>
                    </div>
                    <div className="mt-1.5 h-[3px] bg-dash-teal-50">
                      <div
                        className="h-full bg-dash-teal-600"
                        style={{ width: `${width}%` }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section aria-labelledby="bukti-sosial" className="border-t border-dash-border pt-5 lg:col-span-2">
          <div className="flex items-baseline justify-between gap-3">
            <h2
              id="bukti-sosial"
              className="font-display text-2xl leading-none tracking-tight text-dash-strong"
            >
              Bukti sosial
            </h2>
            <Link href="/dashboard/testimoni" className={link}>
              Kelola
            </Link>
          </div>
          <p className="mt-2 text-xs text-dash-muted">
            {contentTotal} item di testimoni dan media.
          </p>

          <div className="mt-5 flex items-center gap-5">
            <div
              aria-hidden="true"
              className="size-28 shrink-0 rounded-full p-3.5"
              style={{ background: donutBackground }}
            >
              <div className="flex size-full flex-col items-center justify-center rounded-full bg-dash-canvas">
                <span className="font-sans text-xl font-medium leading-none tabular-nums text-dash-strong">
                  {contentTotal}
                </span>
                <span className="mt-0.5 text-[10px] text-dash-muted">item</span>
              </div>
            </div>

            <ul className="min-w-0 flex-1 space-y-2.5">
              {contentSegments.map((segment) => (
                <li key={segment.label} className="flex items-center justify-between gap-3 text-xs">
                  <span className="flex min-w-0 items-center gap-2 text-dash-body">
                    <span
                      aria-hidden="true"
                      className="size-2 shrink-0 rounded-full"
                      style={{ backgroundColor: segment.color }}
                    />
                    <span className="truncate">{segment.label}</span>
                  </span>
                  <span className="shrink-0 font-medium tabular-nums text-dash-text">
                    {segment.count}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-dash-border pt-4">
            <Link href="/dashboard/testimoni" className={link}>
              Testimoni
            </Link>
            <Link href="/dashboard/media" className={link}>
              Media &amp; awards
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
