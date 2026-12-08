# NaturaSkin

Situs profil perusahaan dan katalog skincare untuk NaturaSkin. Dibangun dengan Next.js App Router, Prisma, dan PostgreSQL, lengkap dengan panel admin untuk mengelola produk, paket bundling, ulasan, media, pesan, dan pengaturan situs.

> **Situs demo.** Produk, harga, foto, ulasan, liputan media, nomor BPOM, dan nomor halal di repositori ini adalah data contoh. Tidak ada izin edar atau sertifikasi halal yang nyata, dan tautan toko bukan penawaran aktif. Ganti seluruh data sebelum dipakai publik.

## Fitur

### Halaman publik

- Beranda: pengantar, bahan, cara pakai, testimoni terbit, dan liputan media.
- `/produk`: katalog dengan filter kategori, skin concern, dan rentang harga, plus paginasi.
- `/produk/[id]`: galeri foto dan tekstur, harga, stok, bahan utama, komposisi, cara pakai, nomor BPOM dan halal contoh, ulasan terkait, serta tombol WhatsApp dan toko.
- `/paket`: daftar paket hemat dan starter kit, isi paket, harga satuan, harga paket, dan selisih hemat.
- `/kontak`: formulir pesan yang masuk ke dashboard.
- `/login`: masuk admin dengan email dan kata sandi.

Tidak ada checkout. Pembelian diarahkan ke tautan toko atau WhatsApp yang diatur di dashboard.

### Dashboard

- Ringkasan kunjungan halaman, tampilan produk, klik toko per platform, pesan belum dibaca, stok habis, dan jumlah konten.
- Produk: tambah, ubah, hapus, stok, kategori, skin concern, bahan, cara pakai, nomor BPOM dan halal, serta tekstur.
- Kategori, testimoni (terbit dan terhubung ke produk), media, dan paket bundling (`HEMAT` atau `STARTER_KIT`).
- Toko: tautan Shopee, Tokopedia, TikTok Shop, dan WhatsApp, global atau per produk.
- Pesan masuk dari formulir kontak.
- Pengaturan kontak, SEO, ID analytics, dan akun admin.

Peran yang tersedia:

| Peran | Akses |
| --- | --- |
| `super_admin` | Semua menu, termasuk pengaturan dan akun admin |
| `admin_katalog` | Produk, kategori, paket bundling, dan tautan toko |
| `content_writer` | Testimoni dan media |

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
```

- `DATABASE_URL`: koneksi PostgreSQL.
- `AUTH_SECRET`: kunci NextAuth. Pakai nilai acak yang kuat dan jangan diubah setelah dipakai produksi.
- `ADMIN_EMAIL` dan `ADMIN_PASSWORD`: akun admin yang dibuat atau diperbarui oleh seed. Kata sandi 8 sampai 72 karakter.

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
- Data demo hanya dibuat saat tabelnya masih kosong. Seed tidak menimpa produk, ulasan, atau tautan toko yang sudah diisi pengguna.
- Nomor BPOM dan halal pada seed sengaja memakai format contoh.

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

## Struktur

```text
prisma/
  schema.prisma        Model dan enum
  seed.ts              Akun admin dan data demo
src/
  app/                 Rute publik, dashboard, dan API
  components/          Komponen publik dan dashboard
  lib/                 Akses data, pengaturan, auth, format, peran
  generated/prisma/    Prisma Client hasil generate, ikut di repositori
public/images/stock/   Foto stok pengganti, bukan foto produk asli
DESIGN.md              Arah visual dan alasan token desain
```

Rute utama:

| Rute | Keterangan |
| --- | --- |
| `/` | Beranda |
| `/produk`, `/produk/[id]` | Katalog dan detail produk |
| `/paket` | Paket hemat dan starter kit |
| `/kontak` | Formulir kontak |
| `/login` | Masuk admin |
| `/dashboard/*` | Panel admin, wajib masuk |
| `/api/track` | Pelacakan `page_view`, `product_view`, `store_click` |
| `/api/auth/[...nextauth]` | Handler NextAuth |

## Data dan privasi

- Foto di `public/images/stock/` adalah foto stok pengganti. Ganti dengan foto produk sendiri sebelum produksi.
- Ulasan, media, dan angka pada data demo tidak boleh dipakai sebagai bukti sosial nyata.
- Tautan toko contoh mengarah ke beranda platform, bukan halaman produk. Isi tautan produk lewat dashboard.
- `/api/track` menyimpan `visitorId` berupa UUID acak dari `localStorage`, bukan identitas orang. Tidak ada cookie pelacakan.
- Endpoint `/api/track` belum memiliki rate limit. Tambahkan pembatas di depan endpoint jika situs sudah publik.

## Deploy

1. Siapkan PostgreSQL produksi. Isi `DATABASE_URL` dan `AUTH_SECRET` sebagai variabel runtime, plus `ADMIN_EMAIL` dan `ADMIN_PASSWORD` untuk seed pertama.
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
```

Belum ada test suite otomatis. Pemeriksaan dilakukan lewat typecheck, lint, build, dan pengujian manual di browser pada 1440, 1024, 390, dan 320 piksel.
