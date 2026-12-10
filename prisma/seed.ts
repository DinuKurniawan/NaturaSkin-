import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { hash } from "bcryptjs";
import { PrismaClient } from "../src/generated/prisma/client";
import { CONTENT_DEFAULTS } from "../src/lib/content-config";

const PASSWORD_MIN_LENGTH = 8;
const PASSWORD_MAX_LENGTH = 72;

const CATEGORIES = ["Pembersih", "Serum", "Pelembap", "Tabir Surya"];
const CONCERNS = ["Acne", "Brightening", "Anti-Aging", "Basic Care"];

const CATEGORY_IMAGES: Record<string, string> = {
  Pembersih: "/images/stock/cat-cleanser.webp",
  Serum: "/images/stock/cat-serum.webp",
  Pelembap: "/images/stock/cat-moisturizer.webp",
  "Tabir Surya": "/images/stock/cat-suncare.webp",
};

type DemoProduct = {
  name: string;
  price: number;
  category: string;
  imageUrl: string;
  description: string;
  ingredients: string[];
  howToUse: string;
  concerns: string[];
  stock?: "READY" | "SOLD_OUT";
  bpomNumber: string;
  halalNumber: string;
  textureUrls: string[];
};

const PRODUCTS: DemoProduct[] = [
  {
    name: "Pembersih Wajah Lembut",
    price: 89000,
    category: "Pembersih",
    imageUrl: "/images/stock/cat-cleanser.webp",
    description:
      "Gel bening bertekstur ringan yang dibilas dengan air. Botol pump 100 ml.",
    ingredients: ["Aqua", "Glycerin", "Cocamidopropyl Betaine", "Panthenol"],
    howToUse: "Basahi wajah, pijat perlahan, lalu bilas. Pakai pagi dan malam.",
    concerns: ["Basic Care", "Acne"],
    bpomNumber: "NA00000000001",
    halalNumber: "ID000000000001",
    textureUrls: ["/images/stock/slide-01.webp", "/images/stock/promo-wide.webp"],
  },
  {
    name: "Serum Hidrasi",
    price: 149000,
    category: "Serum",
    imageUrl: "/images/stock/slide-02.webp",
    description: "Cairan bening dalam botol pipet 30 ml, dipakai sebelum pelembap.",
    ingredients: ["Aqua", "Glycerin", "Sodium Hyaluronate", "Niacinamide", "Panthenol"],
    howToUse: "Teteskan 2–3 tetes ke telapak tangan, lalu tepuk perlahan ke wajah.",
    concerns: ["Basic Care", "Brightening"],
    bpomNumber: "NA00000000002",
    halalNumber: "ID000000000002",
    textureUrls: ["/images/stock/cat-serum.webp", "/images/stock/lifestyle-marble.webp"],
  },
  {
    name: "Pelembap Malam",
    price: 179000,
    category: "Pelembap",
    imageUrl: "/images/stock/cat-moisturizer.webp",
    description:
      "Krim putih dalam jar 50 g dengan tutup kayu. Teksturnya lebih padat dari pelembap pagi.",
    ingredients: ["Aqua", "Squalane", "Glycerin", "Ceramide NP", "Tocopherol"],
    howToUse: "Oleskan tipis sebagai langkah terakhir sebelum tidur.",
    concerns: ["Basic Care", "Anti-Aging"],
    stock: "SOLD_OUT",
    bpomNumber: "NA00000000003",
    halalNumber: "ID000000000003",
    textureUrls: ["/images/stock/slide-03.webp", "/images/stock/promo-wide.webp"],
  },
  {
    name: "Tabir Surya SPF 50",
    price: 159000,
    category: "Tabir Surya",
    imageUrl: "/images/stock/cat-suncare.webp",
    description: "Losion putih dalam tube 40 ml untuk pemakaian harian di luar ruangan.",
    ingredients: ["Aqua", "Zinc Oxide", "Glycerin", "Tocopherol"],
    howToUse: "Oleskan 15 menit sebelum keluar ruangan, ulangi setiap dua jam.",
    concerns: ["Basic Care", "Anti-Aging"],
    bpomNumber: "NA00000000004",
    halalNumber: "ID000000000004",
    textureUrls: ["/images/stock/lifestyle-marble.webp", "/images/stock/slide-02.webp"],
  },
  {
    name: "Serum Pagi",
    price: 139000,
    category: "Serum",
    imageUrl: "/images/stock/cat-serum.webp",
    description: "Serum ringan dalam botol pipet 30 ml, dipakai sebelum tabir surya.",
    ingredients: ["Aqua", "Glycerin", "Niacinamide", "Sodium Hyaluronate"],
    howToUse: "Pakai setelah membersihkan wajah, sebelum pelembap dan tabir surya.",
    concerns: ["Brightening", "Basic Care"],
    bpomNumber: "NA00000000005",
    halalNumber: "ID000000000005",
    textureUrls: ["/images/stock/slide-02.webp", "/images/stock/promo-wide.webp"],
  },
  {
    name: "Susu Pembersih",
    price: 99000,
    category: "Pembersih",
    imageUrl: "/images/stock/slide-01.webp",
    description:
      "Pembersih berbasis krim dalam botol 200 ml. Bisa diusap dengan kapas atau dibilas.",
    ingredients: ["Aqua", "Glycerin", "Caprylic/Capric Triglyceride"],
    howToUse: "Tuang secukupnya, usap perlahan, lalu bilas atau lanjutkan dengan pembersih gel.",
    concerns: ["Basic Care", "Acne"],
    bpomNumber: "NA00000000006",
    halalNumber: "ID000000000006",
    textureUrls: ["/images/stock/cat-cleanser.webp", "/images/stock/lifestyle-marble.webp"],
  },
  {
    name: "Pelembap Pagi",
    price: 165000,
    category: "Pelembap",
    imageUrl: "/images/stock/slide-03.webp",
    description: "Krim ringan dalam jar 50 g yang dipakai sebelum makeup.",
    ingredients: ["Aqua", "Glycerin", "Squalane", "Panthenol"],
    howToUse: "Oleskan setelah serum, tunggu sebentar sebelum tabir surya.",
    concerns: ["Basic Care", "Brightening"],
    bpomNumber: "NA00000000007",
    halalNumber: "ID000000000007",
    textureUrls: ["/images/stock/cat-moisturizer.webp", "/images/stock/promo-wide.webp"],
  },
  {
    name: "Tabir Surya Ringan SPF 35",
    price: 145000,
    category: "Tabir Surya",
    imageUrl: "/images/stock/lifestyle-marble.webp",
    description: "Losion cair dalam botol pump 50 ml dengan tekstur yang cepat menyerap.",
    ingredients: ["Aqua", "Zinc Oxide", "Glycerin"],
    howToUse: "Oleskan merata ke wajah dan leher sebelum beraktivitas di luar ruangan.",
    concerns: ["Basic Care", "Acne"],
    stock: "SOLD_OUT",
    bpomNumber: "NA00000000008",
    halalNumber: "ID000000000008",
    textureUrls: ["/images/stock/cat-suncare.webp", "/images/stock/slide-01.webp"],
  },
];

const TESTIMONIALS = [
  {
    name: "Rina P.",
    detail: "Kulit kombinasi",
    quote:
      "Teksturnya ringan dan tidak lengket setelah dipakai. Urutan pemakaian di halaman produk gampang diikuti.",
    rating: 5,
    product: "Serum Hidrasi",
  },
  {
    name: "Damar S.",
    detail: "Kulit kering",
    quote:
      "Saya suka kemasannya bisa dipakai ulang. Botol serumnya tidak meninggalkan sisa di meja kamar mandi.",
    rating: 4,
    product: "Pelembap Malam",
  },
  {
    name: "Nadia K.",
    detail: "Baru mulai rutinitas",
    quote:
      "Halaman produknya jelas: bahan, ukuran, dan cara pakai ada semua. Tidak perlu menebak.",
    rating: 5,
    product: "Pembersih Wajah Lembut",
  },
];

const STORE_LINKS = [
  {
    platform: "SHOPEE" as const,
    url: "https://shopee.co.id/",
    imageUrl: "/images/stock/promo-wide.webp",
  },
  {
    platform: "TOKOPEDIA" as const,
    url: "https://www.tokopedia.com/",
    imageUrl: "/images/stock/lifestyle-marble.webp",
  },
  {
    platform: "TIKTOK_SHOP" as const,
    url: "https://www.tiktok.com/shop",
    imageUrl: "/images/stock/slide-01.webp",
  },
];

const BUNDLES = [
  {
    name: "Starter Kit Pemula",
    kind: "STARTER_KIT" as const,
    description:
      "Rangkaian pembersih, serum, dan pelembap untuk memulai rutinitas pagi.",
    price: 359000,
    products: ["Pembersih Wajah Lembut", "Serum Hidrasi", "Pelembap Pagi"],
  },
  {
    name: "Paket Hemat Pagi",
    kind: "HEMAT" as const,
    description: "Tiga langkah pagi: pembersih, serum, lalu tabir surya.",
    price: 349000,
    products: ["Susu Pembersih", "Serum Pagi", "Tabir Surya SPF 50"],
  },
  {
    name: "Paket Hemat Malam",
    kind: "HEMAT" as const,
    description: "Pembersih, serum, dan pelembap malam untuk rutinitas sebelum tidur.",
    price: 369000,
    products: ["Pembersih Wajah Lembut", "Serum Hidrasi", "Pelembap Malam"],
  },
];

const ARTICLES = [
  {
    slug: "urutan-skincare-pagi-malam",
    title: "Urutan skincare pagi dan malam untuk pemula",
    kind: "PANDUAN" as const,
    excerpt:
      "Empat langkah pagi dan tiga langkah malam yang cukup untuk memulai, tanpa menumpuk produk.",
    imageUrl: "/images/stock/slide-01.webp",
    createdAt: new Date("2026-12-06T09:00:00Z"),
    content: `Rutinitas yang konsisten lebih berguna daripada banyak produk yang dipakai bergantian. Untuk memulai, cukup empat langkah pagi dan tiga langkah malam.

## Pagi

1. Pembersih wajah. Bilas dengan air hangat, gunakan pembersih lembut, lalu keringkan dengan handuk bersih.
2. Serum. Tekan perlahan ke kulit, jangan digosok.
3. Pelembap. Tunggu sekitar satu menit sebelum langkah berikutnya.
4. Tabir surya. Ini langkah terakhir, bukan opsional saat cuaca mendung.

## Malam

1. Pembersih. Bila memakai tabir surya atau makeup, bersihkan dua tahap.
2. Perawatan tambahan. Satu produk saja, misalnya serum atau pelembap malam.
3. Pelembap malam. Oleskan tipis dan ratakan sampai batas leher.

## Tiga aturan yang jarang ditulis di kemasan

- Tambahkan satu produk baru setiap dua sampai empat minggu, supaya jelas produk mana yang cocok.
- Hentikan produk yang membuat kulit perih, gatal, atau memerah, lalu konsultasikan.
- Simpan produk di tempat sejuk dan jauh dari sinar matahari langsung.

Urutan di atas adalah panduan umum, bukan resep medis. Kulit setiap orang berbeda. Bila punya kondisi kulit tertentu atau sedang memakai obat, tanyakan ke dokter kulit.`,
  },
  {
    slug: "membaca-daftar-bahan",
    title: "Cara membaca daftar bahan tanpa bingung",
    kind: "ARTIKEL" as const,
    excerpt:
      "Nama INCI, urutan bahan, dan klaim kemasan: apa yang benar-benar bisa dibaca dari daftar komposisi.",
    imageUrl: "/images/stock/lifestyle-marble.webp",
    createdAt: new Date("2026-12-02T09:00:00Z"),
    content: `Daftar bahan pada kemasan disusun dari konsentrasi tertinggi ke terendah. Nama yang sulit dibaca bukan tanda bahaya; banyak bahan memakai nama INCI, sebutan resmi yang dipakai lintas negara.

## Mulai dari lima bahan pertama

- Air (aqua) biasanya ada di urutan awal pada produk berbasis air.
- Humektan seperti glycerin dan sodium hyaluronate membantu menjaga kelembapan.
- Emolien seperti squalane dan caprylic/capric triglyceride membuat tekstur terasa lembut.
- Surfaktan seperti cocamidopropyl betaine membantu pembersih mengangkat minyak.
- Pengawet seperti phenoxyethanol menjaga produk tetap aman dipakai.

## Yang perlu dicatat

- Urutan bukan ukuran mutlak. Bahan di bawah 1 persen boleh ditulis tanpa urutan tertentu.
- Wangi dan pewarna biasanya ada di akhir daftar, bukan berarti tidak berpotensi mengiritasi.
- "Fragrance free" dan "unscented" tidak selalu sama. Baca komposisi, bukan hanya klaim depan kemasan.
- Jika kulit sensitif, catat bahan yang pernah memicu reaksi dan bandingkan sebelum membeli.

## Cara memakai daftar ini

Cocokkan bahan dengan kebutuhan, bukan dengan tren. Produk dengan banyak bahan aktif belum tentu lebih baik. Mulailah dari satu produk baru, pakai dua sampai empat minggu, lalu nilai hasilnya.

Daftar bahan adalah alat bantu, bukan diagnosis. Bila reaksi kulit menetap, hentikan produk dan konsultasikan.`,
  },
  {
    slug: "kapan-tabir-surya-diulang",
    title: "Kapan tabir surya perlu diulang?",
    kind: "ARTIKEL" as const,
    excerpt:
      "SPF bukan lama waktu perlindungan. Ini tanda tabir surya perlu diaplikasikan ulang dan jumlah yang sering kurang.",
    imageUrl: "/images/stock/cat-suncare.webp",
    createdAt: new Date("2026-11-26T09:00:00Z"),
    content: `Tabir surya bekerja selama lapisan di kulit masih cukup. Angka SPF menunjukkan perlindungan terhadap sinar UVB, bukan lama waktu yang bisa dijanjikan.

## Kapan diulang

- Setiap dua jam saat berada di luar ruangan, terlebih bila berkeringat atau berenang.
- Setelah membasuh wajah, berolahraga berat, atau menyeka wajah dengan handuk.
- Pagi hari sebelum keluar, sekitar 15 menit setelah pelembap.

## Jumlah yang sering kurang

Untuk wajah dan leher, sekitar dua ruas jari produk cair. Sedikit demi sedikit, ratakan sampai batas telinga dan leher. Bila memakai makeup di atasnya, ulangi dengan produk tabir surya berbentuk cair atau semprot.

## Di dalam ruangan

Paparan tetap ada dari jendela, meskipun tidak setara sinar matahari langsung. Bila sering duduk dekat jendela, tabir surya pagi tetap berguna. Tidak perlu panik mengulang setiap dua jam bila tidak terpapar langsung.

SPF tinggi bukan izin untuk lebih lama di bawah matahari. Lindungi juga dengan topi, pakaian tertutup, dan waktu di tempat teduh.`,
  },
  {
    slug: "rutinitas-malam-kulit-kering",
    title: "Rutinitas malam untuk kulit kering",
    kind: "PANDUAN" as const,
    excerpt:
      "Tiga langkah malam yang singkat, plus kebiasaan yang sebaiknya dihindari saat kulit terasa ketat.",
    imageUrl: "/images/stock/cat-moisturizer.webp",
    createdAt: new Date("2026-11-18T09:00:00Z"),
    content: `Kulit kering di malam hari bisa terasa lebih ketat setelah mencuci wajah. Rutinitas malam yang singkat dan pelembap yang cukup sering lebih membantu daripada banyak produk yang saling menumpuk.

## Tiga langkah

1. Bersihkan dengan pembersih lembut. Hindari air terlalu panas dan gosokan kuat.
2. Oleskan pelembap saat kulit masih sedikit lembap, lalu ratakan sampai leher.
3. Tambahkan satu perawatan bila perlu, misalnya pelembap yang lebih padat di area kering.

## Yang perlu dihindari

- Menggosok wajah dengan handuk sampai perih.
- Memakai produk eksfoliasi setiap hari saat kulit sedang kering atau mengelupas.
- Menumpuk beberapa produk aktif dalam satu malam.

## Pagi tetap perlu perlindungan

Kulit kering tetap butuh tabir surya. Pilih tekstur yang nyaman, lalu aplikasikan ulang bila berada lama di luar ruangan.

Bila kulit kering disertai gatal hebat, kemerahan, atau mengelupas, hentikan produk baru dan konsultasikan ke dokter kulit.`,
  },
];

const MEDIA = [
  {
    outlet: "Jurnal Kulit",
    title: "Rutinitas tiga langkah untuk pemula",
    kind: "MEDIA" as const,
    year: 2026,
  },
  {
    outlet: "Ragam Rupa",
    title: "Kemasan yang ingin dipajang, bukan disembunyikan",
    kind: "MEDIA" as const,
    year: 2026,
  },
  {
    outlet: "Pekan Gaya",
    title: "Merek lokal yang kami pantau tahun ini",
    kind: "MEDIA" as const,
    year: 2025,
  },
  {
    outlet: "Anugerah Kemasan Nusantara",
    title: "Finalis kategori kemasan daur ulang",
    kind: "AWARD" as const,
    year: 2025,
  },
  {
    outlet: "Kanal Cantik",
    title: "Wawancara: menulis komposisi tanpa disamarkan",
    kind: "MEDIA" as const,
    year: 2025,
  },
  {
    outlet: "Rani Rahmadani",
    title: "Ulasan jujur: tiga produk untuk rutinitas pagi",
    kind: "INFLUENCER" as const,
    year: 2026,
  },
  {
    outlet: "Bagas Prasetya",
    title: "Mencoba pelembap malam selama dua minggu",
    kind: "INFLUENCER" as const,
    year: 2025,
  },
];

async function seedDemo(prisma: PrismaClient) {
  const categories = new Map<string, string>();
  for (const name of CATEGORIES) {
    const category = await prisma.category.upsert({
      where: { name },
      update: {},
      create: { name },
    });
    categories.set(name, category.id);
    const imageUrl = CATEGORY_IMAGES[name];
    if (imageUrl) {
      await prisma.category.updateMany({
        where: { name, imageUrl: null },
        data: { imageUrl },
      });
    }
  }

  for (const name of CONCERNS) {
    await prisma.skinConcern.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  const productIds = new Map<string, string>();

  if ((await prisma.product.count()) === 0) {
    for (const { category, concerns, stock = "READY", ...product } of PRODUCTS) {
      const created = await prisma.product.create({
        data: {
          ...product,
          stock,
          categoryId: categories.get(category)!,
          concerns: { connect: concerns.map((name) => ({ name })) },
        },
        select: { id: true },
      });
      productIds.set(product.name, created.id);
    }
  } else {
    // Lengkapi baris demo lama yang belum punya skin concern; jangan sentuh baris lain.
    for (const { name, concerns, stock = "READY", bpomNumber, halalNumber, textureUrls } of PRODUCTS) {
      const demo = await prisma.product.findFirst({
        where: { name },
        select: { id: true, concerns: { select: { id: true } } },
      });
      if (!demo) continue;
      productIds.set(name, demo.id);

      if (demo.concerns.length === 0) {
        await prisma.product.update({
          where: { id: demo.id },
          data: {
            stock,
            concerns: { connect: concerns.map((concernName) => ({ name: concernName })) },
          },
        });
      }

      // Hanya isi dokumen yang masih kosong; jangan menimpa isian pengguna.
      await prisma.product.updateMany({
        where: { id: demo.id, bpomNumber: null, halalNumber: null },
        data: { bpomNumber, halalNumber, textureUrls },
      });
    }
  }

  if ((await prisma.testimonial.count()) === 0) {
    await prisma.testimonial.createMany({
      data: TESTIMONIALS.map(({ product, ...item }) => ({
        ...item,
        published: true,
        productId: productIds.get(product) ?? null,
      })),
    });
  } else {
    for (const { name, product } of TESTIMONIALS) {
      const productId = productIds.get(product);
      if (!productId) continue;
      await prisma.testimonial.updateMany({
        where: { name, productId: null },
        data: { productId },
      });
    }
  }

  if ((await prisma.storeLink.count()) === 0) {
    await prisma.storeLink.createMany({ data: STORE_LINKS });
  }

  if ((await prisma.bundle.count()) === 0) {
    for (const { products, ...bundle } of BUNDLES) {
      const ids = products
        .map((name) => productIds.get(name))
        .filter((id): id is string => Boolean(id));
      if (ids.length < 2) continue;
      await prisma.bundle.create({
        data: { ...bundle, products: { connect: ids.map((id) => ({ id })) } },
      });
    }
  }

  for (const item of MEDIA) {
    const exists = await prisma.mediaMention.findFirst({
      where: { outlet: item.outlet, title: item.title },
      select: { id: true },
    });
    if (!exists) {
      await prisma.mediaMention.create({ data: { ...item, published: true } });
    }
  }

  if ((await prisma.article.count()) === 0) {
    await prisma.article.createMany({
      data: ARTICLES.map((item) => ({ ...item, published: true })),
    });
  }

  if ((await prisma.contentEntry.count()) === 0) {
    await prisma.contentEntry.createMany({ data: CONTENT_DEFAULTS });
  }
}

async function main() {
  const databaseUrl = process.env.DATABASE_URL;
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD ?? "";

  if (!databaseUrl) {
    console.error("DATABASE_URL kosong. Isi di .env.");
    process.exit(1);
  }
  if (!email || !email.includes("@")) {
    console.error("ADMIN_EMAIL kosong atau tidak valid. Isi di .env.");
    process.exit(1);
  }
  if (password.length < PASSWORD_MIN_LENGTH || password.length > PASSWORD_MAX_LENGTH) {
    console.error(`ADMIN_PASSWORD harus ${PASSWORD_MIN_LENGTH}-${PASSWORD_MAX_LENGTH} karakter.`);
    process.exit(1);
  }

  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString: databaseUrl }),
  });

  const passwordHash = await hash(password, 12);

  await prisma.user.upsert({
    where: { email },
    update: { passwordHash, role: "admin" },
    create: { email, name: "Admin", passwordHash, role: "admin" },
  });

  console.log(`Akun admin siap: ${email}`);

  await seedDemo(prisma);

  const [products, testimonials, media, articles] = await Promise.all([
    prisma.product.count(),
    prisma.testimonial.count(),
    prisma.mediaMention.count(),
    prisma.article.count(),
  ]);
  console.log(
    `Data demo: ${products} produk, ${testimonials} testimoni, ${media} media, ${articles} artikel.`,
  );

  await prisma.$disconnect();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
