# DESIGN-V2.md

Versi 2 dari dokumen desain. Perbedaan utama dari V1: **seluruh color palette kini diambil langsung dari piksel gambar referensi**, bukan estimasi visual.

| Area | Referensi | Karakter warna |
| --- | --- | --- |
| **Dashboard** | Gambar 1: "Classes" LMS | Teal gelap + biru langit, aksen hijau mint, latar pastel |
| **Publik** | Gambar 2: Real Estate Platform | Satu warna indigo, latar lavender muda, aksen merah untuk harga |

## Cara Palette Diambil

- Gambar 1 (1200×900): sampling median piksel pada titik tertentu (sidebar, tombol, kartu, progress bar, dot status, thumbnail kelas, border bingkai) dan nilai paling dominan di area komponen.
- Gambar 2 (1197×4980): nilai paling dominan di tiap area komponen (tombol, kartu statistik, kartu layanan, footer, filter chip) serta piksel tergelap untuk warna teks.
- Kolom **Sumber** menunjukkan bagian gambar tempat warna diambil.
- Label **Turunan** berarti warna tidak ada di gambar, tetapi dibuat dari warna hasil sampling (tint/shade) agar sistemnya lengkap.
- Hasil gambar JPG sedikit terkompresi, jadi selisih ±2–4 pada nilai RGB wajar.

---

## 0. Palette Publik Terbaru (NaturaSkin)

Halaman publik (`/`, `/produk/[id]`, `/kontak`) kini memakai palette yang diambil dari `publik.jpg` (referensi Purelis). Nilai di Bagian 2 (indigo/lavender) tidak dipakai lagi oleh halaman publik. Token dashboard tidak berubah.

| Token | Hex | Pemakaian |
| --- | --- | --- |
| `--color-skin-cream` | `#FAFAF5` | Latar halaman |
| `--color-skin-shell` | `#FFFFFF` | Header, kartu, trust strip |
| `--color-skin-sand` | `#F2F3EA` | Footer, alas kartu produk |
| `--color-skin-sage` | `#E2E6D4` | Hero |
| `--color-skin-mist` | `#E8ECDE` | Banner promo |
| `--color-skin-olive` | `#24430F` | CTA, judul, bar bawah footer |
| `--color-skin-olive-deep` | `#1A3804` | Announcement bar |
| `--color-skin-ink` | `#202A18` | Teks utama |
| `--color-skin-body` | `#4C5244` | Teks sekunder |
| `--color-skin-muted` | `#666B5E` | Meta dan breadcrumb |
| `--color-skin-line` | `#E4E5DA` | Garis tepi |
| `--color-skin-danger` | `#9A3B2F` | Pesan kesalahan |

Kontras terukur: ink/cream 14.27:1; body/sage 6.35:1; muted/sand 4.90:1 (terendah); olive/cream 10.64:1; cream/olive 10.64:1; danger/cream 6.60:1.

Alasan: putih hangat dan sage menahan kesan tenang untuk perawatan kulit, zaitun gelap menjadi satu-satunya aksen kuat, dan Cormorant Garamond dipakai untuk judul karena karakter serifnya cocok dengan referensi.

---

## 1. Palette Dashboard

### 1.1 Warna Merek

| Token | Hex | Sumber | Pemakaian |
| --- | --- | --- | --- |
| `--d-sidebar` | `#144454` | Badan sidebar | Latar sidebar |
| `--d-sidebar-deep` | `#0A2B30` | Bagian bawah sidebar & bingkai bawah | Ujung gradien sidebar, bayangan dalam |
| `--d-primary` | `#0C5464` | Tombol "Create Class", kotak ikon sidebar | Tombol utama, kotak ikon nav |
| `--d-primary-hover` | `#0A4755` | Turunan (shade 15%) | Hover tombol utama |
| `--d-on-primary-icon` | `#0B2B36` | Ikon pada item nav aktif | Ikon di atas kotak putih |
| `--d-sky` | `#27A2CB` | Bingkai atas/kanan | Aksen terang, fokus, link |
| `--d-sky-light` | `#94DAEC` | Highlight bingkai | Highlight gradien bingkai |
| `--d-frame-dark` | `#1E4D5D` | Bingkai kiri | Ujung gelap bingkai |

**Bingkai luar** adalah gradien dari teal gelap (kiri/bawah) ke biru langit (atas/kanan):

```css
border: 4px solid transparent;
background:
  linear-gradient(var(--d-bg-solid), var(--d-bg-solid)) padding-box,
  linear-gradient(135deg, #1E4D5D 0%, #0A5163 40%, #24B0D4 75%, #27A2CB 100%) border-box;
```

### 1.2 Latar & Permukaan

| Token | Hex | Sumber | Pemakaian |
| --- | --- | --- | --- |
| `--d-bg-tl` | `#ECECEC` | Pojok kiri atas | Awal gradien latar |
| `--d-bg-top` | `#DBE8F0` | Tengah atas | Biru pucat |
| `--d-bg-tr` | `#D4DCEC` | Pojok kanan atas | Biru-lavender pucat |
| `--d-bg-br` | `#DCE4EC` | Pojok kanan bawah | Akhir gradien |
| `--d-bg-bl` | `#ECE4DC` | Pojok kiri bawah | Semburat peach |
| `--d-glass` | `rgba(255,255,255,.55)` | Panel utama (turunan, di atas gradien) | Panel frosted glass |
| `--d-card` | `#FFFFFF` | Kartu kelas kecil | Kartu standar |
| `--d-card-featured` | `#F4F6F5` | Kartu unggulan | Kartu besar semi-transparan |
| `--d-subpanel` | `#F4F8FB` | Area "Class Progress / Trainees" | Sub-panel dalam kartu |
| `--d-border` | `#E2EBF2` | Tepi kartu | Border 1px kartu |
| `--d-iconbtn` | `#BED1DF` | Tombol ikon topbar | Search, notifikasi, pengaturan |
| `--d-pill` | `#B2CBDB` | Profile pill | Latar profil pengguna |
| `--d-toggle-off` | `#D8E6EF` | Toggle grid/list non-aktif | Latar kontrol non-aktif |

```css
body {
  background:
    radial-gradient(60% 50% at 100% 0%,  #D4DCEC 0%, transparent 70%),
    radial-gradient(60% 50% at 0% 100%,  #ECE4DC 0%, transparent 70%),
    linear-gradient(160deg, #ECECEC 0%, #DBE8F0 55%, #DCE4EC 100%);
}
```

### 1.3 Status & Progres

| Token | Hex | Sumber | Pemakaian |
| --- | --- | --- | --- |
| `--d-success` | `#44B795` | Segmen progres hijau, dot aktif (`#46B896`) | Selesai / aktif |
| `--d-warning` | `#F5D487` | Segmen progres kuning | Sedang berjalan |
| `--d-neutral` | `#C3C8CB` | Segmen progres abu | Belum dimulai |
| `--d-danger` | `#E36567` | Dot status merah, border kartu bermasalah | Nonaktif / bermasalah |
| `--d-danger-bg` | `#FFF2F0` | Bagian dalam kartu bermasalah | Latar tipis opsional |

### 1.4 Chip & Avatar

| Token | Hex | Sumber | Pemakaian |
| --- | --- | --- | --- |
| `--d-chip-bg` | `#C4F4FC` | Chip `+119` / `+115` | Latar chip jumlah sisa |
| `--d-chip-text` | `#0E6C8F` | Turunan, kontras 4.97:1 | Teks chip |
| `--d-avatar-green-bg` | `#C4ECE4` | Avatar J, G, T | Latar avatar hijau |
| `--d-avatar-green-line` | `#44B795` | Border avatar hijau | Garis tepi |
| `--d-avatar-amber-bg` | `#FCECCC` | Avatar M | Latar avatar kuning |
| `--d-avatar-amber-line` | `#D7B37B` | Border avatar kuning | Garis tepi |
| `--d-avatar-gray-bg` | `#E4ECEC` | Avatar S | Latar avatar netral |

### 1.5 Teks

| Token | Hex | Sumber | Catatan kontras di atas putih |
| --- | --- | --- | --- |
| `--d-text` | `#121619` | Judul kartu | 18.2:1 (AAA) |
| `--d-text-strong` | `#090D0C` | Judul halaman "Classes" | Hampir hitam |
| `--d-text-body` | `#52575B` | Deskripsi kartu | 7.3:1 (AAA) |
| `--d-text-muted` | `#828280` | Meta "120 Trainees \| 15 Materials", label | **3.85:1, gagal AA untuk teks kecil** |
| `--d-text-muted-aa` | `#6B7782` | Turunan, pengganti muted | 4.58:1 (AA) |
| `--d-text-on-dark` | `#FFFFFF` | Label sidebar, teks tombol | 8.5:1 di atas `#0C5464` |

> Gunakan `--d-text-muted-aa` di implementasi nyata. Nilai asli `#828280` hanya dipertahankan sebagai referensi gambar.

### 1.6 Warna Ikon Kelas

Setiap thumbnail kelas adalah kotak bergradien dua tone (muda di kiri atas, jenuh di kanan bawah) dengan garis lengkung putih tipis. Nilai "Jenuh" diambil dari bagian bawah ikon; nilai "Muda" turunan (campuran 55% putih).

| Nama | Muda (turunan) | Jenuh (sumber) | Dipakai oleh |
| --- | --- | --- | --- |
| Pink | `#F6C3DF` | `#ED90C8` (+ tepi gelap `#C2137E`) | JavaScript Essentials (unggulan) |
| Emerald | `#9AE5D9` | `#20C5A4` | Kelas unggulan ke-2 |
| Coral | `#F9C2B6` | `#F59982` | JavaScript Essentials |
| Amber | `#FAE0BF` | `#F7CA91` | Problem Solving |
| Sky | `#A7E0F7` | `#5CC9F1` | Front End Fundamentals |
| Teal | `#9CEBDB` | `#2EDCBB` | JavaScript |
| Violet | `#D1C3FD` | `#A98DFD` | PHP 101 |
| Lemon | `#FFEEB0` | `#FFE172` | Intro to JS |
| Cyan | `#A9EEF2` | `#5DE0E9` | SQL Essentials |

---

## 2. Palette Publik

> Bagian ini adalah catatan historis dari referensi real estate. Halaman publik sekarang memakai palette di Bagian 0.

### 2.1 Warna Merek

| Token | Hex | Sumber | Pemakaian |
| --- | --- | --- | --- |
| `--p-primary` | `#2E3292` | Tombol telepon navbar, kartu layanan aktif, tombol "Explore", filter chip aktif | Warna merek utama |
| `--p-primary-deep` | `#23258D` | Teks judul aksen ("About", "Property"), ikon layanan | Teks/ikon indigo |
| `--p-primary-hover` | `#272A7C` | Turunan (shade 15%) | Hover tombol |
| `--p-primary-light` | `#5A5EAA` | Ikon panah di tombol, elemen sekunder | Aksen lebih lembut |
| `--p-primary-soft` | `#EAEAF6` | Kartu statistik, kartu layanan non-aktif, footer | Permukaan lavender |

### 2.2 Latar & Permukaan

| Token | Hex | Sumber | Pemakaian |
| --- | --- | --- | --- |
| `--p-bg` | `#FEFEFE` | Latar halaman | Putih halaman |
| `--p-surface` | `#FAFAFA` | Kartu testimoni, latar section | Permukaan netral |
| `--p-surface-lavender` | `#EAEAF6` | Footer, kartu | Latar section selang-seling |
| `--p-border` | `#E4E5EA` | Border kartu testimoni | Garis tepi 1px |
| `--p-border-soft` | `#EBECEF` | Tepi luar kartu | Garis tepi lebih halus |
| `--p-hero-tint` | `#96A2BA` → `#AAAEBE` | Foto hero (tint biru-abu) | Overlay hero |

### 2.3 Teks

| Token | Hex | Sumber | Kontras di atas putih |
| --- | --- | --- | --- |
| `--p-text` | `#151615` | Judul section ("Our Services") | ±18:1 |
| `--p-text-strong` | `#1C1D1B` | Angka statistik (30+, 5k+) | Hampir hitam |
| `--p-text-body` | `#797A79` | Paragraf deskripsi | **4.31:1, tipis di bawah AA** |
| `--p-text-body-aa` | `#6B6F80` | Turunan, pengganti body | 4.99:1 (AA) |
| `--p-text-on-primary` | `#FFFFFF` | Teks di tombol/kartu indigo | 10.6:1 |
| `--p-text-on-lavender` | `#2E3292` | Teks indigo di atas lavender | 8.85:1 |
| `--p-footer-text` | `#4F536B` | Turunan untuk footer | 6.33:1 di atas `#EAEAF6` |

### 2.4 Aksen

| Token | Hex | Sumber | Pemakaian |
| --- | --- | --- | --- |
| `--p-price` | `#F93E3C` | Harga pada kartu properti | Teks harga di atas foto (3.63:1, cukup untuk teks besar tebal; gunakan latar gelap overlay) |
| `--p-price-aa` | `#C4393B` | Turunan | Harga di atas putih (5.26:1) |
| `--p-overlay` | `linear-gradient(180deg, rgba(10,10,40,0) 40%, rgba(10,10,40,.75) 100%)` | Turunan | Overlay foto agar teks putih terbaca |

---

## 3. Skala Warna Turunan

Dibuat dari warna hasil sampling sebagai dasar (500). Tint dicampur putih, shade dicampur hitam.

| Langkah | Teal dashboard (`#0C5464`) | Indigo publik (`#2E3292`) | Hijau status (`#44B795`) |
| --- | --- | --- | --- |
| 50 | `#ECF1F3` | `#EEEFF6` | `#F0F9F7` |
| 100 | `#D3E0E3` | `#D9DAEB` | `#DDF2EC` |
| 200 | `#AAC3C9` | `#B6B7D9` | `#BEE6DA` |
| 300 | `#79A1AA` | `#8C8EC3` | `#98D7C5` |
| 400 | `#417A86` | `#5C5FAA` | `#6DC7AC` |
| **500** | **`#0C5464`** | **`#2E3292`** | **`#44B795`** |
| 600 | `#0A4755` | `#272A7C` | `#3A9C7F` |
| 700 | `#083944` | `#1F2263` | `#2E7C65` |
| 800 | `#062A32` | `#171949` | `#225C4A` |
| 900 | `#041B20` | `#0F102F` | `#163B30` |

Catatan: hijau `#44B795` hanya 2.48:1 di atas putih. Pakai untuk bentuk (bar, dot) dan latar, **bukan teks**. Untuk teks hijau gunakan 700 (`#2E7C65`) atau `#1E7F66` (4.9:1).

---

## 4. File Token Siap Pakai

### 4.1 CSS Variables

```css
:root {
  /* ===== DASHBOARD ===== */
  --d-sidebar: #144454;
  --d-sidebar-deep: #0A2B30;
  --d-primary: #0C5464;
  --d-primary-hover: #0A4755;
  --d-on-primary-icon: #0B2B36;
  --d-sky: #27A2CB;
  --d-sky-light: #94DAEC;
  --d-frame-dark: #1E4D5D;

  --d-bg-tl: #ECECEC;
  --d-bg-top: #DBE8F0;
  --d-bg-tr: #D4DCEC;
  --d-bg-br: #DCE4EC;
  --d-bg-bl: #ECE4DC;
  --d-glass: rgba(255,255,255,.55);
  --d-card: #FFFFFF;
  --d-card-featured: #F4F6F5;
  --d-subpanel: #F4F8FB;
  --d-border: #E2EBF2;
  --d-iconbtn: #BED1DF;
  --d-pill: #B2CBDB;
  --d-toggle-off: #D8E6EF;

  --d-success: #44B795;
  --d-warning: #F5D487;
  --d-neutral: #C3C8CB;
  --d-danger: #E36567;
  --d-danger-bg: #FFF2F0;

  --d-chip-bg: #C4F4FC;
  --d-chip-text: #0E6C8F;
  --d-avatar-green-bg: #C4ECE4;
  --d-avatar-green-line: #44B795;
  --d-avatar-amber-bg: #FCECCC;
  --d-avatar-amber-line: #D7B37B;
  --d-avatar-gray-bg: #E4ECEC;

  --d-text: #121619;
  --d-text-strong: #090D0C;
  --d-text-body: #52575B;
  --d-text-muted: #6B7782;      /* versi AA dari #828280 */
  --d-text-on-dark: #FFFFFF;

  /* ===== PUBLIK ===== */
  --p-primary: #2E3292;
  --p-primary-deep: #23258D;
  --p-primary-hover: #272A7C;
  --p-primary-light: #5A5EAA;
  --p-primary-soft: #EAEAF6;

  --p-bg: #FEFEFE;
  --p-surface: #FAFAFA;
  --p-border: #E4E5EA;
  --p-border-soft: #EBECEF;

  --p-text: #151615;
  --p-text-strong: #1C1D1B;
  --p-text-body: #6B6F80;       /* versi AA dari #797A79 */
  --p-text-on-primary: #FFFFFF;
  --p-footer-text: #4F536B;

  --p-price: #F93E3C;
  --p-price-aa: #C4393B;
}
```

### 4.2 Tailwind (`tailwind.config.js`)

```js
module.exports = {
  theme: {
    extend: {
      colors: {
        dash: {
          sidebar: '#144454',
          deep: '#0A2B30',
          sky: '#27A2CB',
          teal: {
            50: '#ECF1F3', 100: '#D3E0E3', 200: '#AAC3C9', 300: '#79A1AA',
            400: '#417A86', 500: '#0C5464', 600: '#0A4755', 700: '#083944',
            800: '#062A32', 900: '#041B20',
          },
          success: '#44B795',
          warning: '#F5D487',
          neutral: '#C3C8CB',
          danger: '#E36567',
          subpanel: '#F4F8FB',
          chip: '#C4F4FC',
        },
        pub: {
          indigo: {
            50: '#EEEFF6', 100: '#D9DAEB', 200: '#B6B7D9', 300: '#8C8EC3',
            400: '#5C5FAA', 500: '#2E3292', 600: '#272A7C', 700: '#1F2263',
            800: '#171949', 900: '#0F102F',
          },
          lavender: '#EAEAF6',
          price: '#F93E3C',
        },
      },
    },
  },
};
```

---

## 5. Aturan Pemakaian Warna

### Dashboard

1. **Teal untuk struktur, hijau untuk status.** Teal (`#0C5464`) hanya untuk sidebar, tombol, dan ikon nav; hijau (`#44B795`) hanya untuk status positif dan progres.
2. **Satu kartu = satu warna ikon.** Pilih satu gradien dari palette ikon kelas per kelas; jangan campur dua gradien dalam satu thumbnail.
3. **Merah hanya untuk masalah.** Border merah + dot merah selalu berpasangan pada kartu bermasalah.
4. **Segmen progres berurutan:** hijau (selesai) → kuning (berjalan) → abu (belum). Urutan tidak boleh diubah.
5. **Teks selalu di atas permukaan putih/terang**, bukan langsung di atas latar gradien.

### Publik

1. **Indigo hanya satu.** Gunakan `#2E3292` untuk semua elemen interaktif dan sorot. Jangan menambah biru lain.
2. **Satu sorot per grup.** Dalam grid statistik atau layanan, hanya satu kartu berlatar indigo; sisanya lavender `#EAEAF6`.
3. **Lavender untuk jeda visual**, bukan untuk teks. Latar putih dan lavender dipakai selang-seling antar section.
4. **Merah `#F93E3C` khusus harga.** Di atas putih gunakan `#C4393B`.
5. **Teks putih di atas foto wajib pakai overlay** (`--p-overlay`).

### Jangan Dicampur

- Teal dashboard tidak dipakai di situs publik, dan indigo publik tidak dipakai di dashboard.
- Aksen sky `#27A2CB` hanya untuk bingkai/fokus dashboard, bukan tombol.

---

## 6. Ringkasan Kontras

| Pasangan | Rasio | Hasil |
| --- | --- | --- |
| Putih di atas `#0C5464` (tombol dashboard) | 8.51:1 | AAA |
| Putih di atas `#2E3292` (tombol publik) | 10.57:1 | AAA |
| `#2E3292` di atas `#EAEAF6` | 8.85:1 | AAA |
| `#121619` di atas putih | 18.19:1 | AAA |
| `#52575B` di atas putih | 7.31:1 | AAA |
| `#0E6C8F` di atas `#C4F4FC` (chip) | 4.97:1 | AA |
| `#6B7782` di atas putih (muted AA) | 4.58:1 | AA |
| `#6B6F80` di atas putih (body publik AA) | 4.99:1 | AA |
| `#C4393B` di atas putih (harga) | 5.26:1 | AA |
| `#828280` di atas putih (muted asli) | 3.85:1 | Gagal AA kecil |
| `#797A79` di atas putih (body asli) | 4.31:1 | Hampir AA |
| `#44B795` di atas putih (hijau) | 2.48:1 | Hanya untuk non-teks |
| `#E36567` di atas putih (dot/border) | 3.32:1 | Hanya untuk non-teks (tambahkan teks/ikon) |

---

## 7. Bagian Lain dari V1

Tipografi, spacing, radius, layout, komponen, responsif, aksesibilitas, dan checklist tetap mengacu ke `DESIGN.md` (V1). Satu-satunya perubahan di V2 adalah seluruh nilai warna di V1 digantikan oleh token pada dokumen ini. Jika ada selisih nilai antara V1 dan V2, **V2 yang berlaku**.
