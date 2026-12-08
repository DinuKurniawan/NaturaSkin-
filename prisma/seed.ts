import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { hash } from "bcryptjs";
import { PrismaClient } from "../src/generated/prisma/client";

const PASSWORD_MIN_LENGTH = 8;
const PASSWORD_MAX_LENGTH = 72;

const CATEGORIES = ["Pembersih", "Serum", "Pelembap", "Tabir Surya"];
const CONCERNS = ["Acne", "Brightening", "Anti-Aging", "Basic Care"];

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
};

const PRODUCTS: DemoProduct[] = [
  {
    name: "Pembersih Wajah Lembut",
    price: 89000,
    category: "Pembersih",
    imageUrl: "/images/stock/cat-cleanser.jpg",
    description:
      "Gel bening bertekstur ringan yang dibilas dengan air. Botol pump 100 ml.",
    ingredients: ["Aqua", "Glycerin", "Cocamidopropyl Betaine", "Panthenol"],
    howToUse: "Basahi wajah, pijat perlahan, lalu bilas. Pakai pagi dan malam.",
    concerns: ["Basic Care", "Acne"],
  },
  {
    name: "Serum Hidrasi",
    price: 149000,
    category: "Serum",
    imageUrl: "/images/stock/slide-02.jpg",
    description: "Cairan bening dalam botol pipet 30 ml, dipakai sebelum pelembap.",
    ingredients: ["Aqua", "Glycerin", "Sodium Hyaluronate", "Niacinamide", "Panthenol"],
    howToUse: "Teteskan 2–3 tetes ke telapak tangan, lalu tepuk perlahan ke wajah.",
    concerns: ["Basic Care", "Brightening"],
  },
  {
    name: "Pelembap Malam",
    price: 179000,
    category: "Pelembap",
    imageUrl: "/images/stock/cat-moisturizer.jpg",
    description:
      "Krim putih dalam jar 50 g dengan tutup kayu. Teksturnya lebih padat dari pelembap pagi.",
    ingredients: ["Aqua", "Squalane", "Glycerin", "Ceramide NP", "Tocopherol"],
    howToUse: "Oleskan tipis sebagai langkah terakhir sebelum tidur.",
    concerns: ["Basic Care", "Anti-Aging"],
    stock: "SOLD_OUT",
  },
  {
    name: "Tabir Surya SPF 50",
    price: 159000,
    category: "Tabir Surya",
    imageUrl: "/images/stock/cat-suncare.jpg",
    description: "Losion putih dalam tube 40 ml untuk pemakaian harian di luar ruangan.",
    ingredients: ["Aqua", "Zinc Oxide", "Glycerin", "Tocopherol"],
    howToUse: "Oleskan 15 menit sebelum keluar ruangan, ulangi setiap dua jam.",
    concerns: ["Basic Care", "Anti-Aging"],
  },
  {
    name: "Serum Pagi",
    price: 139000,
    category: "Serum",
    imageUrl: "/images/stock/cat-serum.jpg",
    description: "Serum ringan dalam botol pipet 30 ml, dipakai sebelum tabir surya.",
    ingredients: ["Aqua", "Glycerin", "Niacinamide", "Sodium Hyaluronate"],
    howToUse: "Pakai setelah membersihkan wajah, sebelum pelembap dan tabir surya.",
    concerns: ["Brightening", "Basic Care"],
  },
  {
    name: "Susu Pembersih",
    price: 99000,
    category: "Pembersih",
    imageUrl: "/images/stock/slide-01.jpg",
    description:
      "Pembersih berbasis krim dalam botol 200 ml. Bisa diusap dengan kapas atau dibilas.",
    ingredients: ["Aqua", "Glycerin", "Caprylic/Capric Triglyceride"],
    howToUse: "Tuang secukupnya, usap perlahan, lalu bilas atau lanjutkan dengan pembersih gel.",
    concerns: ["Basic Care", "Acne"],
  },
  {
    name: "Pelembap Pagi",
    price: 165000,
    category: "Pelembap",
    imageUrl: "/images/stock/slide-03.jpg",
    description: "Krim ringan dalam jar 50 g yang dipakai sebelum makeup.",
    ingredients: ["Aqua", "Glycerin", "Squalane", "Panthenol"],
    howToUse: "Oleskan setelah serum, tunggu sebentar sebelum tabir surya.",
    concerns: ["Basic Care", "Brightening"],
  },
  {
    name: "Tabir Surya Ringan SPF 35",
    price: 145000,
    category: "Tabir Surya",
    imageUrl: "/images/stock/lifestyle-marble.jpg",
    description: "Losion cair dalam botol pump 50 ml dengan tekstur yang cepat menyerap.",
    ingredients: ["Aqua", "Zinc Oxide", "Glycerin"],
    howToUse: "Oleskan merata ke wajah dan leher sebelum beraktivitas di luar ruangan.",
    concerns: ["Basic Care", "Acne"],
    stock: "SOLD_OUT",
  },
];

const TESTIMONIALS = [
  {
    name: "Rina P.",
    detail: "Kulit kombinasi",
    quote:
      "Teksturnya ringan dan tidak lengket setelah dipakai. Urutan pemakaian di halaman produk gampang diikuti.",
    rating: 5,
  },
  {
    name: "Damar S.",
    detail: "Kulit kering",
    quote:
      "Saya suka kemasannya bisa dipakai ulang. Botol serumnya tidak meninggalkan sisa di meja kamar mandi.",
    rating: 4,
  },
  {
    name: "Nadia K.",
    detail: "Baru mulai rutinitas",
    quote:
      "Halaman produknya jelas: bahan, ukuran, dan cara pakai ada semua. Tidak perlu menebak.",
    rating: 5,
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
  }

  for (const name of CONCERNS) {
    await prisma.skinConcern.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  if ((await prisma.product.count()) === 0) {
    for (const { category, concerns, stock = "READY", ...product } of PRODUCTS) {
      await prisma.product.create({
        data: {
          ...product,
          stock,
          categoryId: categories.get(category)!,
          concerns: { connect: concerns.map((name) => ({ name })) },
        },
      });
    }
  } else {
    // Lengkapi baris demo lama yang belum punya skin concern; jangan sentuh baris lain.
    for (const { name, concerns, stock = "READY" } of PRODUCTS) {
      const demo = await prisma.product.findFirst({
        where: { name, concerns: { none: {} } },
        select: { id: true },
      });
      if (!demo) continue;
      await prisma.product.update({
        where: { id: demo.id },
        data: {
          stock,
          concerns: { connect: concerns.map((concernName) => ({ name: concernName })) },
        },
      });
    }
  }

  if ((await prisma.testimonial.count()) === 0) {
    await prisma.testimonial.createMany({
      data: TESTIMONIALS.map((item) => ({ ...item, published: true })),
    });
  }

  if ((await prisma.mediaMention.count()) === 0) {
    await prisma.mediaMention.createMany({
      data: MEDIA.map((item) => ({ ...item, published: true })),
    });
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

  const [products, testimonials, media] = await Promise.all([
    prisma.product.count(),
    prisma.testimonial.count(),
    prisma.mediaMention.count(),
  ]);
  console.log(`Data demo: ${products} produk, ${testimonials} testimoni, ${media} media.`);

  await prisma.$disconnect();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
