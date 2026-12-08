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
  title: "Ringkasan · Dashboard",
};

// ponytail: ringkasan baca sesi + database per request; blocking lebih sederhana daripada Suspense.
export const instant = false;

const card = "rounded-xl border border-dash-border bg-white";

const link =
  "text-xs font-medium text-dash-teal-600 underline underline-offset-4 hover:text-dash-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600";

type Tone = "mint" | "danger" | "teal" | "sky";

const tones: Record<Tone, string> = {
  mint: "bg-dash-success-bg text-dash-teal-700",
  danger: "bg-dash-danger-bg text-dash-danger-text",
  teal: "bg-dash-teal-50 text-dash-teal-600",
  sky: "bg-dash-chip-bg/40 text-dash-chip-text",
};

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
  const maxStoreClicks = Math.max(1, ...storeClickRowsChart.map((row) => row.count));
  const maxProductViews = Math.max(1, ...topViewed.map((row) => row.count));

  const displayName = session.user.name ?? session.user.email ?? "Admin";
  const email = session.user.email ?? "";
  const initial = displayName.charAt(0).toUpperCase();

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
    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-dash-strong">Ringkasan</h1>
          <p className="mt-1 text-sm text-dash-body">
            Pantau kunjungan, minat produk, dan pesan masuk. Angka diambil langsung dari database.
          </p>
        </div>

        <div className="hidden items-center gap-3 sm:flex">
          <div className="text-right">
            <p className="text-sm font-medium text-dash-text">{displayName}</p>
            <p className="text-xs text-dash-muted">{email || "Administrator"}</p>
          </div>
          <span
            aria-hidden="true"
            className="flex size-10 items-center justify-center rounded-full bg-dash-teal-500 text-sm font-semibold text-white"
          >
            {initial}
          </span>
        </div>
      </div>

      {akses === "ditolak" && (
        <p
          role="alert"
          className="mt-4 rounded-lg border border-dash-danger-text/25 bg-dash-danger-bg px-4 py-3 text-sm text-dash-danger-text"
        >
          Peran akun Anda tidak punya akses ke halaman itu.
        </p>
      )}

      <dl className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <div className={`${card} p-4 sm:p-5`}>
          <div className="flex items-start justify-between gap-3">
            <dt className="text-sm text-dash-body">Pengunjung hari ini</dt>
            <span
              aria-hidden="true"
              className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${tones.mint}`}
            >
              <svg
                viewBox="0 0 24 24"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </span>
          </div>
          <dd className="mt-3 text-3xl font-semibold tracking-tight tabular-nums text-dash-strong">
            {formatNumber(todayVisitors.length)}
          </dd>
          <p className="mt-1 text-xs text-dash-muted">Kunjungan unik · sejak 00.00 WIB</p>
        </div>

        <div className={`${card} p-4 sm:p-5`}>
          <div className="flex items-start justify-between gap-3">
            <dt className="text-sm text-dash-body">Pengunjung bulan ini</dt>
            <span
              aria-hidden="true"
              className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${tones.teal}`}
            >
              <svg
                viewBox="0 0 24 24"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="4" y="5" width="16" height="15" rx="2" />
                <path d="M8 3v4M16 3v4M4 10h16" />
              </svg>
            </span>
          </div>
          <dd className="mt-3 text-3xl font-semibold tracking-tight tabular-nums text-dash-strong">
            {formatNumber(monthVisitors.length)}
          </dd>
          <p className="mt-1 text-xs text-dash-muted">Kunjungan unik bulan berjalan</p>
        </div>

        <div className={`${card} p-4 sm:p-5`}>
          <div className="flex items-start justify-between gap-3">
            <dt className="text-sm text-dash-body">Klik pembelian</dt>
            <span
              aria-hidden="true"
              className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${tones.sky}`}
            >
              <svg
                viewBox="0 0 24 24"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 5h2l2.2 10h9.6L20 8H7" />
                <circle cx="9.5" cy="19" r="1.3" />
                <circle cx="17" cy="19" r="1.3" />
              </svg>
            </span>
          </div>
          <dd className="mt-3 text-3xl font-semibold tracking-tight tabular-nums text-dash-strong">
            {formatNumber(storeClickTotal)}
          </dd>
          <p className="mt-1 text-xs text-dash-muted">Bulan ini · Shopee, Tokopedia, TikTok, WA</p>
        </div>

        <div className={`${card} p-4 sm:p-5`}>
          <div className="flex items-start justify-between gap-3">
            <dt className="text-sm text-dash-body">Pesan baru</dt>
            <span
              aria-hidden="true"
              className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${
                unreadMessages > 0 ? tones.danger : tones.mint
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
            </span>
          </div>
          <dd className="mt-3 text-3xl font-semibold tracking-tight tabular-nums text-dash-strong">
            {formatNumber(unreadMessages)}
          </dd>
          <p className="mt-1 text-xs text-dash-muted">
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

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <section className={`${card} p-5 xl:col-span-2`}>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-dash-strong">Produk paling banyak dilihat</h2>
              <p className="mt-0.5 text-xs text-dash-muted">
                {formatNumber(monthlyProductViews)} kali dilihat bulan ini.
              </p>
            </div>
            <Link href="/dashboard/produk" className={link}>
              Kelola produk
            </Link>
          </div>

          {topViewed.length === 0 ? (
            <div className="py-8">
              <p className="text-sm font-medium text-dash-text">Belum ada kunjungan produk</p>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-dash-body">
                Angka muncul setelah halaman produk publik dipasangi pelacakan dan mulai dikunjungi.
              </p>
            </div>
          ) : (
            <ul className="mt-5 space-y-3">
              {topViewed.map((product) => {
                const width = Math.max(4, (product.count / maxProductViews) * 100);
                return (
                  <li key={product.id}>
                    <div className="flex items-baseline justify-between gap-3 text-sm">
                      <Link
                        href={`/dashboard/produk/${product.id}`}
                        className="truncate text-dash-body hover:text-dash-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
                      >
                        {product.name}
                      </Link>
                      <span className="shrink-0 font-medium tabular-nums text-dash-text">
                        {formatNumber(product.count)}
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-dash-teal-50">
                      <div
                        className="h-full rounded-full bg-dash-teal-500"
                        style={{ width: `${width}%` }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section className={`${card} p-5`}>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-dash-strong">Klik menuju toko</h2>
              <p className="mt-0.5 text-xs text-dash-muted">
                {formatNumber(storeClickTotal)} klik bulan ini.
              </p>
            </div>
            <Link href="/dashboard/toko" className={link}>
              Kanal toko
            </Link>
          </div>

          {storeClickTotal === 0 ? (
            <p className="py-8 text-sm leading-relaxed text-dash-body">
              Belum ada klik tombol pembelian. Klik Shopee, Tokopedia, TikTok Shop, dan WhatsApp di
              halaman produk publik akan tercatat di sini.
            </p>
          ) : (
            <ul className="mt-5 space-y-3">
              {storeClickRowsChart.map((row) => {
                const width = row.count === 0 ? 0 : Math.max(4, (row.count / maxStoreClicks) * 100);
                return (
                  <li key={row.platform}>
                    <div className="flex items-baseline justify-between gap-3 text-sm">
                      <span className="text-dash-body">{row.label}</span>
                      <span className="shrink-0 font-medium tabular-nums text-dash-text">
                        {formatNumber(row.count)}
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-dash-subpanel">
                      <div
                        className="h-full rounded-full bg-dash-sky"
                        style={{ width: `${width}%` }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>

      <h2 className="mt-8 text-sm font-semibold text-dash-strong">Katalog &amp; konten</h2>
      <p className="mt-0.5 text-xs text-dash-muted">
        Data master produk, stok, dan bukti sosial.
      </p>

      <dl className="mt-3 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <div className={`${card} p-4 sm:p-5`}>
          <div className="flex items-start justify-between gap-3">
            <dt className="text-sm text-dash-body">Total produk</dt>
            <span
              aria-hidden="true"
              className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${tones.mint}`}
            >
              <svg
                viewBox="0 0 24 24"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 8h14l-1 12H6L5 8Z" />
                <path d="M9 8V6a3 3 0 0 1 6 0v2" />
              </svg>
            </span>
          </div>
          <dd className="mt-3 text-3xl font-semibold tracking-tight tabular-nums text-dash-strong">
            {totalProducts}
          </dd>
          <p className="mt-1 text-xs text-dash-muted">
            {categories.length} kategori
          </p>
        </div>

        <div className={`${card} p-4 sm:p-5`}>
          <div className="flex items-start justify-between gap-3">
            <dt className="text-sm text-dash-body">Stok habis</dt>
            <span
              aria-hidden="true"
              className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${tones.danger}`}
            >
              <svg
                viewBox="0 0 24 24"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 4 3 20h18L12 4Z" />
                <path d="M12 9v5M12 17v.5" />
              </svg>
            </span>
          </div>
          <dd className="mt-3 text-3xl font-semibold tracking-tight tabular-nums text-dash-strong">
            {soldOutCount}
          </dd>
          <p className="mt-1 text-xs text-dash-muted">
            {soldOutCount > 0 ? "Perlu ditambah stoknya" : "Semua stok tersedia"}
          </p>
        </div>

        <div className={`${card} p-4 sm:p-5`}>
          <div className="flex items-start justify-between gap-3">
            <dt className="text-sm text-dash-body">Testimoni tayang</dt>
            <span
              aria-hidden="true"
              className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${tones.teal}`}
            >
              <svg
                viewBox="0 0 24 24"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 5h16v11H9l-5 4V5Z" />
                <path d="M8 9h8M8 12h5" />
              </svg>
            </span>
          </div>
          <dd className="mt-3 text-3xl font-semibold tracking-tight tabular-nums text-dash-strong">
            {publishedTestimonials}
          </dd>
          <p className="mt-1 text-xs text-dash-muted">
            {draftTestimonials} draft menunggu tayang
          </p>
        </div>

        <div className={`${card} p-4 sm:p-5`}>
          <div className="flex items-start justify-between gap-3">
            <dt className="text-sm text-dash-body">Media tayang</dt>
            <span
              aria-hidden="true"
              className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${tones.sky}`}
            >
              <svg
                viewBox="0 0 24 24"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 5h13v14H4zM17 9h3v7a3 3 0 0 1-3 3" />
                <path d="M7 9h7M7 13h7M7 16h4" />
              </svg>
            </span>
          </div>
          <dd className="mt-3 text-3xl font-semibold tracking-tight tabular-nums text-dash-strong">
            {publishedMedia}
          </dd>
          <p className="mt-1 text-xs text-dash-muted">
            {draftMedia} draft menunggu tayang
          </p>
        </div>
      </dl>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <section className={`${card} p-5 xl:col-span-2`}>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-dash-strong">Produk per kategori</h2>
              <p className="mt-0.5 text-xs text-dash-muted">
                {totalProducts} produk dalam {categories.length} kategori.
              </p>
            </div>
            <Link href="/dashboard/kategori" className={link}>
              Kelola kategori
            </Link>
          </div>

          {totalProducts === 0 ? (
            <p className="py-10 text-sm text-dash-body">
              Belum ada produk.{" "}
              <Link href="/dashboard/produk" className={link}>
                Tambah produk
              </Link>{" "}
              untuk melihat sebaran kategori.
            </p>
          ) : (
            <ul className="mt-5 space-y-3">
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
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-dash-teal-50">
                      <div
                        className="h-full rounded-full bg-dash-teal-500"
                        style={{ width: `${width}%` }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section className={`${card} p-5`}>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="text-sm font-semibold text-dash-strong">Stok habis</h2>
            <Link href="/dashboard/produk" className={link}>
              Kelola produk
            </Link>
          </div>

          {soldOutProducts.length === 0 ? (
            <div className="py-8">
              <p className="flex items-center gap-2 text-sm font-medium text-dash-text">
                <span
                  aria-hidden="true"
                  className="flex size-6 items-center justify-center rounded-full bg-dash-success-bg text-dash-teal-700"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="size-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m5 12 4 4L19 6" />
                  </svg>
                </span>
                {totalProducts === 0 ? "Belum ada produk" : "Tidak ada stok habis"}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-dash-body">
                {totalProducts === 0
                  ? "Tambahkan produk pertama supaya stok bisa dipantau."
                  : "Semua produk berstatus ready."}
              </p>
            </div>
          ) : (
            <ul className="mt-3 divide-y divide-dash-border">
              {soldOutProducts.map((product) => (
                <li key={product.id}>
                  <Link
                    href={`/dashboard/produk/${product.id}`}
                    className="flex items-center gap-3 py-3 transition-colors hover:text-dash-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-teal-600"
                  >
                    {product.imageUrl ? (
                      <Image
                        src={product.imageUrl}
                        alt=""
                        width={40}
                        height={40}
                        className="size-10 shrink-0 rounded-md border border-dash-border object-cover"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="flex size-10 shrink-0 items-center justify-center rounded-md bg-dash-teal-50 text-dash-teal-600"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className="size-5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 8h14l-1 12H6L5 8Z" />
                          <path d="M9 8V6a3 3 0 0 1 6 0v2" />
                        </svg>
                      </span>
                    )}
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-dash-text">
                        {product.name}
                      </span>
                      <span className="block truncate text-xs text-dash-muted">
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
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <section className={`${card} p-5 xl:col-span-2`}>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-dash-strong">Produk terbaru</h2>
              <p className="mt-0.5 text-xs text-dash-muted">Tambahan terbaru di katalog.</p>
            </div>
            <Link href="/dashboard/produk" className={link}>
              Lihat semua
            </Link>
          </div>

          {latestProducts.length === 0 ? (
            <p className="py-10 text-sm text-dash-body">
              Belum ada produk.{" "}
              <Link href="/dashboard/produk" className={link}>
                Kelola produk
              </Link>
              .
            </p>
          ) : (
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-dash-border text-xs text-dash-muted">
                    <th scope="col" className="py-2 pr-3 font-medium">
                      Produk
                    </th>
                    <th scope="col" className="hidden py-2 pr-3 font-medium md:table-cell">
                      Kategori
                    </th>
                    <th
                      scope="col"
                      className="hidden py-2 pr-3 text-right font-medium sm:table-cell"
                    >
                      Harga
                    </th>
                    <th scope="col" className="py-2 text-right font-medium">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {latestProducts.map((product) => (
                    <tr key={product.id} className="border-b border-dash-border last:border-0">
                      <td className="py-3 pr-3">
                        <Link
                          href={`/dashboard/produk/${product.id}`}
                          className="group flex items-center gap-3"
                        >
                          {product.imageUrl ? (
                            <Image
                              src={product.imageUrl}
                              alt=""
                              width={36}
                              height={36}
                              className="size-9 shrink-0 rounded-md border border-dash-border object-cover"
                            />
                          ) : (
                            <span
                              aria-hidden="true"
                              className="flex size-9 shrink-0 items-center justify-center rounded-md bg-dash-teal-50 text-dash-teal-600"
                            >
                              <svg
                                viewBox="0 0 24 24"
                                className="size-4"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path d="M5 8h14l-1 12H6L5 8Z" />
                                <path d="M9 8V6a3 3 0 0 1 6 0v2" />
                              </svg>
                            </span>
                          )}
                          <span className="block max-w-[150px] truncate font-medium text-dash-text group-hover:text-dash-teal-700 sm:max-w-[220px]">
                            {product.name}
                          </span>
                        </Link>
                      </td>
                      <td className="hidden truncate py-3 pr-3 text-dash-body md:table-cell">
                        {product.category.name}
                      </td>
                      <td className="hidden whitespace-nowrap py-3 pr-3 text-right tabular-nums text-dash-body sm:table-cell">
                        {formatRupiah(product.price)}
                      </td>
                      <td className="py-3 text-right">
                        <StockBadge stock={product.stock} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className={`${card} p-5`}>
          <h2 className="text-sm font-semibold text-dash-strong">Status bukti sosial</h2>
          <p className="mt-0.5 text-xs text-dash-muted">
            {contentTotal} item di testimoni dan media.
          </p>

          <div className="mt-5 flex flex-col items-center gap-5 sm:flex-row lg:flex-col xl:flex-row">
            <div
              aria-hidden="true"
              className="flex size-36 shrink-0 items-center justify-center rounded-full"
              style={{ background: donutBackground }}
            >
              <div className="flex size-24 flex-col items-center justify-center rounded-full bg-white">
                <span className="text-2xl font-semibold tabular-nums text-dash-strong">
                  {contentTotal}
                </span>
                <span className="text-xs text-dash-muted">item</span>
              </div>
            </div>

            <ul className="w-full space-y-2.5">
              {contentSegments.map((segment) => (
                <li
                  key={segment.label}
                  className="flex items-center justify-between gap-3 text-sm"
                >
                  <span className="flex items-center gap-2 text-dash-body">
                    <span
                      aria-hidden="true"
                      className="size-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: segment.color }}
                    />
                    {segment.label}
                  </span>
                  <span className="font-medium tabular-nums text-dash-text">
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
