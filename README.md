# NaturaSkin

Situs profil perusahaan dan katalog skincare untuk NaturaSkin. Dibangun dengan Next.js App Router, Prisma, dan PostgreSQL, lengkap dengan panel admin untuk mengelola produk, paket bundling, skin guide, ulasan, media, pesan, konsultasi, dan pengaturan situs. Dashboard disusun sebagai papan kerja: daftar konten tampil sebagai pin pada kolom masonry, bukan tabel.

> **Situs demo.** Produk, harga, foto, ulasan, liputan media, nomor BPOM, nomor halal, dan artikel di repositori ini adalah data contoh. Tidak ada izin edar atau sertifikasi halal yang nyata, dan tautan toko bukan penawaran aktif. Ganti seluruh data sebelum dipakai publik.

## Fitur

### Halaman publik

- Beranda: pengantar, bahan, cara pakai, testimoni terbit, dan liputan media.
- `/produk`: katalog dengan filter kategori, skin concern, dan rentang harga, chip filter aktif, serta paginasi bernomor 6 produk per halaman.
- `/produk/[id]`: galeri foto dan tekstur, harga, stok, bahan utama, komposisi, cara pakai, nomor BPOM dan halal contoh, ulasan terkait, serta tombol WhatsApp dan toko.
- `/paket`: daftar paket hemat dan starter kit, isi paket, harga satuan, harga paket, dan selisih hemat.
- `/panduan`: daftar panduan dan artikel edukasi, dipisah menurut jenis tulisan.
- `/panduan/[slug]`: isi artikel, tanggal, estimasi waktu baca, tautan terkait, dan structured data `Article`.
- `/testimoni`: ulasan terbit, galeri foto sebelum dan sesudah (bila diunggah), ulasan beauty creator, dan liputan media.
- `/tentang`: profil perusahaan demo, cerita merek, visi dan misi, alur formulasi, serta profil tim contoh.
- `/konsultasi`: formulir konsultasi kulit yang masuk ke Inbox Konsultasi di dashboard. Isinya edukasi umum, bukan diagnosis.
- `/kontak`: formulir pesan yang masuk ke dashboard.
- Header punya tombol Official Store yang membuka tautan Shopee, Tokopedia, TikTok Shop, dan WhatsApp dari dashboard.
- `/login`: masuk admin dengan email dan kata sandi.

Tidak ada checkout. Pembelian diarahkan ke tautan toko atau WhatsApp yang diatur di dashboard.

SEO: setiap halaman publik punya metadata sendiri, `/sitemap.xml` memuat halaman statis, produk, dan artikel, `/robots.txt` menutup dashboard dan API. Rute produk, detail panduan, testimoni, tentang, dan konsultasi menampilkan skeleton saat data dimuat.

### Dashboard

- Ringkasan kunjungan halaman, tampilan produk, klik toko per platform, pesan belum dibaca, stok habis, dan jumlah konten.
- Setiap menu punya skeleton pemuatan dan batas galat dengan tombol Coba lagi.
- Produk: tambah, ubah, hapus, stok, kategori, skin concern, bahan, cara pakai, nomor BPOM dan halal, serta tekstur.
- Kategori, testimoni (terbit dan terhubung ke produk), media, paket bundling (`HEMAT` atau `STARTER_KIT`), dan skin guide.
- Konten: hero beranda, navigasi header dan footer, promo, teks halaman tentang, foto kategori, foto testimoni, serta opsi konsultasi. Semua tersimpan di database dan langsung dipakai halaman publik.
- Media: logo opsional bisa diganti atau dihapus.
- Skin guide: tulis panduan atau artikel, atur slug, unggah gambar sampul, simpan sebagai draft, lalu terbitkan. Daftar tulisan dipaginasi 6 per halaman.
- Toko: tautan Shopee, Tokopedia, TikTok Shop, dan WhatsApp, global atau per produk, dengan foto sampul opsional per tautan.
- Pesan masuk dari formulir kontak.
- Inbox Konsultasi: daftar, detail, tandai dibaca, balas lewat email, dan hapus kiriman formulir konsultasi.
- Pengaturan kontak dengan pratinjau langsung isian footer, SEO, ID analytics, dan akun admin.

Peran yang tersedia:

| Peran | Akses |
| --- | --- |
| `super_admin` | Semua menu, termasuk pengaturan dan akun admin |
| `admin_katalog` | Produk, kategori, paket bundling, tautan toko, pesan, dan konsultasi |
| `content_writer` | Testimoni, media, skin guide, dan konten halaman publik |

## Stack

- Next.js 16.5.1 (App Router, Cache Components, Partial Prefetching)
- React 19.3.1
- Tailwind CSS 4.3.3
- Prisma 7.10.1 dengan PostgreSQL
- NextAuth 5 beta, kredensial email dan kata sandi, sesi JWT
- bcryptjs untuk hash kata sandi
- TypeScript 5

## Menjalankan proyek

Prasyarat:

- Node.js 22.12+ (LTS) atau Node.js 24+. Prisma 7 mensyaratkan minimal 20.19.
- PostgreSQL yang bisa diakses dari mesin pengembangan.
- npm.

Langkah:

```bash
npm install
```

Buat `.env` di akar proyek:

```dotenv
DATABASE_URL="postgresql://pengguna:kata-sandi@host:5432/nama_database?schema=public"
AUTH_SECRET="string-acak-panjang"
ADMIN_EMAIL="admin@contoh.test"
ADMIN_PASSWORD="kata-sandi-minimal-8-karakter"
NEXT_PUBLIC_SITE_URL="https://contoh.test"
```

- `DATABASE_URL`: koneksi PostgreSQL.
- `AUTH_SECRET`: kunci NextAuth. Pakai nilai acak yang kuat dan jangan diubah setelah dipakai produksi.
- `ADMIN_EMAIL` dan `ADMIN_PASSWORD`: akun admin yang dibuat atau diperbarui oleh seed. Kata sandi 8 sampai 72 karakter.
- `NEXT_PUBLIC_SITE_URL`: URL publik tanpa garis miring di akhir. Dipakai untuk metadata, sitemap, robots, dan URL kanonis. Bila kosong, dipakai `http://localhost:3000`.

`.env` sudah diabaikan Git. Jangan commit nilainya.

Siapkan skema dan data contoh:

```bash
npm run db:push
npm run db:seed
```

Jalankan server pengembangan:

```bash
npm run dev
```

Buka `http://localhost:3000`. Masuk ke `http://localhost:3000/dashboard` memakai akun dari variabel admin di atas.

Catatan seed:

- Akun admin di-`upsert`, jadi menjalankan seed lagi akan mengembalikan kata sandinya ke nilai `ADMIN_PASSWORD`.
- Data demo hanya dibuat saat tabelnya masih kosong. Seed tidak menimpa produk, ulasan, atau tautan toko yang sudah diisi pengguna. Entri media contoh yang belum ada akan ditambahkan tanpa menghapus entri lain. Tautan toko contoh diberi foto sampul stok; ganti lewat menu Toko sebelum produksi.
- Nomor BPOM dan halal pada seed sengaja memakai format contoh.
- Artikel seed adalah materi edukasi umum. Tidak ada klaim medis atau hasil uji. Ganti sebelum dipakai publik.
- Konsultasi yang dikirim lewat formulir publik hanya tersimpan di database demo. Tidak ada notifikasi email dan tidak ada janji waktu balasan.
- Format isi artikel di dashboard: `## ` untuk subjudul, `- ` untuk daftar butir, `1. ` untuk daftar bernomor, dan baris kosong sebagai pemisah paragraf.

## Skrip

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Server pengembangan |
| `npm run build` | Build produksi |
| `npm start` | Menjalankan hasil build |
| `npm run lint` | ESLint |
| `npm run db:generate` | Generate Prisma Client ke `src/generated/prisma` |
| `npm run db:push` | Sinkronkan schema ke database tanpa migrasi |
| `npm run db:migrate` | Buat migrasi Prisma, jika nanti memakai folder migrasi |
| `npm run db:seed` | Buat akun admin dan data demo |

`postinstall` menjalankan `prisma generate`. Jika instalasi dijalankan sebelum `.env` ada, isi `.env` lalu jalankan `npm run db:generate`.

Proyek ini memakai `prisma db push`, belum memakai folder `prisma/migrations`.

## Alur aplikasi

```mermaid
flowchart TD
  subgraph Publik["Pengunjung publik"]
    A["Halaman publik<br/>beranda, produk, paket,<br/>panduan, testimoni, tentang"]
    B["Formulir kontak<br/>/kontak"]
    C["Formulir konsultasi<br/>/konsultasi"]
  end

  subgraph Tracking["Pelacakan /api/track"]
    D["PageView"]
    E["ProductEvent<br/>VIEW / STORE_CLICK"]
  end

  subgraph Auth["Autentikasi"]
    F["/login"]
    G["NextAuth credentials<br/>JWT session"]
    H{"Peran diizinkan?"}
  end

  subgraph Dash["Dashboard /dashboard"]
    I["Produk, kategori,<br/>paket, testimoni, media"]
    J["Panduan dan artikel"]
    K["Pesan dan Inbox Konsultasi"]
    L["Toko, pengaturan,<br/>akun admin"]
  end

  DB[("PostgreSQL<br/>via Prisma")]
  U["Penyimpanan gambar<br/>public/uploads"]

  A -->|"page view"| D
  A -->|"product view /<br/>store click"| E
  B -->|"server action"| K
  C -->|"server action"| K
  A -->|"tombol toko"| X["Shopee, Tokopedia,<br/>TikTok Shop, WhatsApp"]
  F --> G --> H
  H -->|"ya"| Dash
  H -->|"tidak"| F
  I --> U
  J --> U
  I --> DB
  J --> DB
  K --> DB
  L --> DB
  D --> DB
  E --> DB
```

Alur singkat:

1. Pengunjung membuka halaman publik. `page-view-tracker` mengirim `page_view` ke `/api/track`, `product-view-tracker` mengirim `product_view`, dan `store-buttons` mengirim `store_click`.
2. Formulir kontak dan konsultasi dikirim lewat server action, lalu muncul di menu Pesan dan Inbox Konsultasi.
3. Admin masuk di `/login`. NextAuth memeriksa email dan kata sandi dengan bcrypt, lalu membuat sesi JWT berisi peran.
4. `dashboard/layout.tsx` menolak sesi tanpa peran yang sah. Setiap aksi dashboard memeriksa peran lagi lewat `src/lib/auth-guard.ts`.
5. Semua data dibaca dan ditulis lewat Prisma ke PostgreSQL. Gambar yang diunggah disimpan di `public/uploads`.

## Struktur

```text
prisma/
  schema.prisma          Model, enum, dan relasi
  seed.ts                Akun admin dan data demo
src/
  app/
    page.tsx             Beranda
    produk/ paket/       Katalog, detail produk, paket bundling
    panduan/ testimoni/  Skin guide, artikel, ulasan
    tentang/ konsultasi/ Profil, formulir konsultasi
    kontak/ login/       Formulir kontak, masuk admin
    dashboard/           Panel admin: produk, kategori, bundling, panduan,
                         testimoni, media, toko, pesan, konsultasi,
                         pengaturan, akun admin, plus loading/error per menu
    api/auth/            Handler NextAuth
    api/track/           Pelacakan kunjungan dan klik toko
    sitemap.ts           Sitemap dinamis
    robots.ts            Aturan crawler
  components/            Komponen publik dan dashboard
  lib/                   Prisma, auth, peran, katalog, paginasi, format, upload
  generated/prisma/      Prisma Client hasil generate, ikut di repositori
public/
  assets/                Aset desain: layout, moments, motion, ui,
                         home.css, system.css, system.js
  images/stock/          Foto stok pengganti, bukan foto produk asli
  uploads/               Gambar unggahan dashboard: produk, testimoni, media,
                         artikel, dan toko. Tidak di-commit.
DESIGN.md                Arah visual dan alasan token desain
```

Rute utama:

| Rute | Keterangan |
| --- | --- |
| `/` | Beranda |
| `/produk`, `/produk/[id]` | Katalog 6 produk per halaman dan detail produk |
| `/paket` | Paket hemat dan starter kit |
| `/panduan`, `/panduan/[slug]` | Skin guide dan isi artikel |
| `/testimoni` | Ulasan, galeri sebelum-sesudah, beauty creator, dan media |
| `/konsultasi` | Formulir konsultasi kulit |
| `/tentang` | Profil perusahaan demo |
| `/kontak` | Formulir kontak |
| `/login` | Masuk admin |
| `/dashboard/*` | Panel admin, wajib masuk |
| `/sitemap.xml`, `/robots.txt` | Sitemap dan aturan crawler |
| `/api/track` | Pelacakan `page_view`, `product_view`, `store_click` |
| `/api/auth/[...nextauth]` | Handler NextAuth |

## Model data (ERD)

```mermaid
erDiagram
  CATEGORY ||--o{ PRODUCT : "memiliki"
  PRODUCT }o--o{ SKINCONCERN : "concerns"
  BUNDLE }o--o{ PRODUCT : "isi paket"
  PRODUCT ||--o{ STORELINK : "tautan toko"
  PRODUCT ||--o{ PRODUCTEVENT : "event"
  PRODUCT ||--o{ TESTIMONIAL : "ulasan"

  CATEGORY {
    string id PK
    string name UK
    datetime createdAt
  }

  SKINCONCERN {
    string id PK
    string name UK
    datetime createdAt
  }

  PRODUCT {
    string id PK
    string name
    string description
    int price
    enum stock "READY, SOLD_OUT"
    string imageUrl
    string categoryId FK
    string bpomNumber
    string halalNumber
    string howToUse
    string ingredients "array"
    string textureUrls "array"
    datetime createdAt
    datetime updatedAt
  }

  BUNDLE {
    string id PK
    string name
    string description
    enum kind "HEMAT, STARTER_KIT"
    int price
    datetime createdAt
    datetime updatedAt
  }

  STORELINK {
    string id PK
    enum platform "SHOPEE, TOKOPEDIA, TIKTOK_SHOP, WHATSAPP"
    string label
    string url
    string imageUrl "opsional"
    string productId FK
    datetime createdAt
    datetime updatedAt
  }

  PRODUCTEVENT {
    string id PK
    string productId FK
    enum kind "VIEW, STORE_CLICK"
    enum platform "SHOPEE, TOKOPEDIA, TIKTOK_SHOP, WHATSAPP"
    datetime createdAt
  }

  TESTIMONIAL {
    string id PK
    string name
    string detail
    string quote
    int rating
    string beforeUrl
    string afterUrl
    boolean published
    string productId FK
    datetime createdAt
    datetime updatedAt
  }

  ARTICLE {
    string id PK
    string slug UK
    string title
    string excerpt
    string content
    enum kind "PANDUAN, ARTIKEL"
    string imageUrl
    boolean published
    datetime createdAt
    datetime updatedAt
  }

  MEDIAMENTION {
    string id PK
    string title
    string outlet
    enum kind "MEDIA, AWARD, INFLUENCER"
    int year
    string url
    string logoUrl
    boolean published
    datetime createdAt
    datetime updatedAt
  }

  CONTACTMESSAGE {
    string id PK
    string name
    string email
    string phone
    string message
    boolean read
    datetime createdAt
  }

  CONSULTATION {
    string id PK
    string name
    string email
    string phone
    string skinType
    string concern
    string message
    boolean read
    datetime createdAt
  }

  PAGEVIEW {
    string id PK
    string path
    string visitorId
    datetime createdAt
  }

  USER {
    string id PK
    string email UK
    string name
    string passwordHash
    string role
    datetime createdAt
    datetime updatedAt
  }

  SETTING {
    string key PK
    string value
    datetime updatedAt
  }
```

Catatan:

- `Product` dan `Bundle`, serta `Product` dan `SkinConcern`, memakai relasi banyak ke banyak implisit Prisma. Tabel penghubungnya `_BundleToProduct` dan `_ProductToSkinConcern`, tidak ditulis di `schema.prisma`.
- `User`, `Setting`, `Article`, `MediaMention`, `ContactMessage`, `Consultation`, dan `PageView` tidak punya relasi ke model lain.
- Semua `id` memakai `cuid()`. Hapus `Product` ikut menghapus `StoreLink` dan `ProductEvent` (`onDelete: Cascade`); `Testimonial.productId` menjadi `NULL` (`onDelete: SetNull`).
- Indeks tambahan: `Product.categoryId`, `StoreLink.productId`, `Testimonial.productId`, `ContactMessage(read, createdAt)`, `Consultation(read, createdAt)`, `PageView(createdAt)` dan `PageView(visitorId, createdAt)`, `ProductEvent(productId, kind, createdAt)` dan `ProductEvent(kind, createdAt)`, `Article(published, kind)`.

## Data dan privasi

- Foto di `public/images/stock/` adalah foto stok pengganti, termasuk foto sampul tautan toko contoh. Ganti dengan foto produk sendiri sebelum produksi.
- Ulasan, media, dan angka pada data demo tidak boleh dipakai sebagai bukti sosial nyata.
- Artikel contoh bukan nasihat medis. Jangan terbitkan klaim kesehatan tanpa sumber dan peninjauan yang jelas.
- Kiriman formulir konsultasi adalah pertanyaan umum, bukan rekam medis. Jangan meminta atau menyimpan diagnosis, resep, atau foto kondisi kulit sensitif.
- Galeri sebelum-sesudah hanya boleh memuat foto yang sudah mendapat izin. Hasil per orang berbeda dan bukan jaminan.
- Gambar artikel memakai foto stok. Ganti dengan aset sendiri sebelum produksi.
- Tautan toko contoh mengarah ke beranda platform, bukan halaman produk. Isi tautan produk lewat dashboard.
- `/api/track` menyimpan `visitorId` berupa UUID acak dari `localStorage`, bukan identitas orang. Tidak ada cookie pelacakan.
- Endpoint `/api/track` belum memiliki rate limit. Tambahkan pembatas di depan endpoint jika situs sudah publik.

## Deploy

1. Siapkan PostgreSQL produksi. Isi `DATABASE_URL`, `AUTH_SECRET`, dan `NEXT_PUBLIC_SITE_URL` sebagai variabel runtime, plus `ADMIN_EMAIL` dan `ADMIN_PASSWORD` untuk seed pertama.
2. Jalankan `npm ci`, lalu `npm run build`.
3. Jalankan `npm run db:push` sebagai langkah rilis saat schema berubah.
4. Jalankan `npm run db:seed` sekali untuk membuat akun admin pertama. Setelah itu kelola akun lewat dashboard.
5. Jalankan `npm start` di belakang HTTPS.

Gunakan `AUTH_SECRET` yang sama di semua instance. Jangan menjalankan seed otomatis setiap deploy karena kata sandi admin akan kembali ke nilai `ADMIN_PASSWORD`.

## Verifikasi

```bash
npx tsc --noEmit
npm run lint
npm run build
npx tsx --test src/lib/pagination.test.ts
```

`src/lib/pagination.test.ts` menguji jendela paginasi bernomor: daftar penuh sampai tujuh halaman, pengisian celah satu halaman, elipsis di kedua sisi, dan halaman terakhir. Pemeriksaan lain dilakukan lewat typecheck, lint, build, dan pengujian manual di browser pada 1440, 1024, 390, dan 320 piksel.
