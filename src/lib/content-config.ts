export type ContentRow = {
  section: string;
  position: number;
  label: string;
  title: string;
  body: string;
  href: string;
  action: string;
  imageUrl: string;
  alt: string;
  width: number;
  height: number;
};

export type ContentField =
  | "label"
  | "title"
  | "body"
  | "href"
  | "action"
  | "imageUrl"
  | "alt"
  | "width"
  | "height";

export const CONTENT_FIELD_LABELS: Record<ContentField, string> = {
  label: "Label",
  title: "Judul",
  body: "Isi",
  href: "Tautan",
  action: "Label tombol",
  imageUrl: "URL gambar",
  alt: "Teks alternatif gambar",
  width: "Lebar gambar (px)",
  height: "Tinggi gambar (px)",
};

export type ContentSectionConfig = {
  key: string;
  title: string;
  description: string;
  fields: readonly ContentField[];
  fixed?: boolean;
};

export const CONTENT_SECTIONS: readonly ContentSectionConfig[] = [
  {
    key: "homeHero",
    title: "Hero beranda",
    description: "Slide besar di bagian atas beranda.",
    fields: ["label", "title", "body", "href", "action", "imageUrl", "alt"],
  },
  {
    key: "homeGuide",
    title: "Panduan beranda",
    description: "Empat tautan di bagian transparansi informasi beranda.",
    fields: ["title", "body", "href", "action"],
  },
  {
    key: "promo",
    title: "Promo beranda",
    description: "Kode promo, persentase, dan catatan kecil di beranda.",
    fields: ["label", "title", "body"],
    fixed: true,
  },
  {
    key: "promoPhotos",
    title: "Foto promo beranda",
    description: "Tiga foto di samping kartu promo beranda.",
    fields: ["imageUrl", "alt", "width", "height"],
  },
  {
    key: "nav",
    title: "Navigasi header",
    description: "Tautan menu di header, tampil juga di menu seluler.",
    fields: ["label", "href"],
  },
  {
    key: "footer",
    title: "Navigasi footer",
    description: "Tautan pada kolom Jelajahi di footer.",
    fields: ["label", "href"],
  },
  {
    key: "aboutIndex",
    title: "Tentang: daftar isi",
    description: "Navigasi bagian di halaman tentang.",
    fields: ["label", "href"],
  },
  {
    key: "aboutCopy",
    title: "Tentang: teks halaman",
    description: "Paragraf dan judul di halaman tentang. Label dipakai kode, jangan diubah.",
    fields: ["body"],
    fixed: true,
  },
  {
    key: "aboutValues",
    title: "Tentang: prinsip",
    description: "Daftar prinsip perusahaan.",
    fields: ["title", "body"],
  },
  {
    key: "aboutSteps",
    title: "Tentang: proses",
    description: "Tahapan cara kerja.",
    fields: ["title", "body"],
  },
  {
    key: "aboutMission",
    title: "Tentang: misi",
    description: "Poin-poin misi perusahaan.",
    fields: ["body"],
  },
  {
    key: "aboutTeam",
    title: "Tentang: tim",
    description: "Profil tim contoh.",
    fields: ["title", "label", "body"],
  },
  {
    key: "consultSkinTypes",
    title: "Konsultasi: jenis kulit",
    description: "Pilihan jenis kulit di formulir konsultasi.",
    fields: ["title"],
  },
  {
    key: "consultConcerns",
    title: "Konsultasi: keluhan",
    description: "Pilihan keluhan utama di formulir konsultasi.",
    fields: ["title"],
  },
  {
    key: "consultHelps",
    title: "Konsultasi: hal yang membantu",
    description: "Daftar tips sebelum mengisi formulir konsultasi.",
    fields: ["body"],
  },
  {
    key: "consultLinks",
    title: "Konsultasi: bacaan lanjutan",
    description: "Tautan di bagian bawah halaman konsultasi.",
    fields: ["label", "body", "href"],
  },
  {
    key: "contactTips",
    title: "Kontak: tips pesan",
    description: "Daftar hal yang sebaiknya disebutkan di formulir kontak.",
    fields: ["title", "body"],
  },
  {
    key: "testimonialPhotos",
    title: "Testimoni: foto papan",
    description: "Foto demo yang dipajang di antara ulasan pelanggan.",
    fields: ["imageUrl", "alt", "label", "width", "height"],
  },
  {
    key: "guideSideLinks",
    title: "Panduan: tautan samping",
    description: "Tautan di samping artikel panduan.",
    fields: ["label", "href"],
  },
];

const EMPTY_ROW: Omit<ContentRow, "section" | "position"> = {
  label: "",
  title: "",
  body: "",
  href: "",
  action: "",
  imageUrl: "",
  alt: "",
  width: 0,
  height: 0,
};

function rows(
  section: string,
  items: Partial<Omit<ContentRow, "section" | "position">>[],
): ContentRow[] {
  return items.map((item, position) => ({
    ...EMPTY_ROW,
    ...item,
    section,
    position,
  }));
}

export const CONTENT_DEFAULTS: ContentRow[] = [
  ...rows("homeHero", [
    {
      label: "Rutinitas pagi",
      title: "Kulit tenang, dimulai dari langkah pertama.",
      body: "Tiga langkah dasar: bersihkan, lembapkan, lindungi. Tidak perlu banyak produk untuk mulai.",
      imageUrl: "/images/stock/promo-wide.webp",
      alt: "Empat botol kaca amber NaturaSkin di atas nampan kayu dengan kain linen",
      action: "Lihat katalog",
      href: "/produk",
    },
    {
      label: "Serum",
      title: "Satu tetes, dipakai setiap hari.",
      body: "Tekstur ringan yang cepat meresap. Komposisi lengkap tercantum di setiap halaman produk.",
      imageUrl: "/images/stock/cat-serum.webp",
      alt: "Botol serum pipet NaturaSkin di atas permukaan batu terang",
      action: "Telusuri serum",
      href: "/produk?kategori=Serum",
    },
    {
      label: "Rutinitas malam",
      title: "Malam yang lebih pelan.",
      body: "Bersihkan sisa hari, lalu tutup dengan pelembap. Urutan pemakaian ada di tiap produk.",
      imageUrl: "/images/stock/cat-moisturizer.webp",
      alt: "Jar pelembap NaturaSkin dengan tutup kayu di atas permukaan terang",
      action: "Baca panduan",
      href: "/panduan",
    },
  ]),
  ...rows("homeGuide", [
    {
      title: "Komposisi dan nomor izin",
      body: "Daftar bahan lengkap dan nomor izin tercantum di setiap halaman produk.",
      href: "/produk",
      action: "Cek katalog",
    },
    {
      title: "Panduan urutan pakai",
      body: "Langkah pagi dan malam disusun berdasarkan tekstur paling ringan.",
      href: "/panduan",
      action: "Baca panduan",
    },
    {
      title: "Konsultasi kecocokan bahan",
      body: "Pilih keluhan kulit untuk melihat rekomendasi produk yang relevan.",
      href: "/konsultasi",
      action: "Isi konsultasi",
    },
    {
      title: "Pertanyaan stok dan pesanan",
      body: "Kirim pertanyaan langsung lewat formulir kontak atau WhatsApp.",
      href: "/kontak",
      action: "Kirim pesan",
    },
  ]),
  ...rows("promo", [
    {
      label: "NATURA15",
      title: "15",
      body: "Berlaku untuk paket pilihan selama stok tersedia. Situs demo ini belum memproses pembayaran langsung.",
    },
  ]),
  ...rows("promoPhotos", [
    {
      imageUrl: "/images/stock/cat-cleanser.webp",
      alt: "Botol pembersih wajah NaturaSkin",
      width: 1200,
      height: 800,
    },
    {
      imageUrl: "/images/stock/cat-serum.webp",
      alt: "Botol serum pipet NaturaSkin",
      width: 1200,
      height: 901,
    },
    {
      imageUrl: "/images/stock/cat-moisturizer.webp",
      alt: "Jar pelembap NaturaSkin",
      width: 1200,
      height: 901,
    },
  ]),
  ...rows("nav", [
    { label: "Produk", href: "/produk" },
    { label: "Paket", href: "/paket" },
    { label: "Panduan", href: "/panduan" },
    { label: "Testimoni", href: "/testimoni" },
    { label: "Tentang", href: "/tentang" },
    { label: "Konsultasi", href: "/konsultasi" },
    { label: "Kontak", href: "/kontak" },
  ]),
  ...rows("footer", [
    { label: "Beranda", href: "/#beranda" },
    { label: "Produk", href: "/produk" },
    { label: "Paket", href: "/paket" },
    { label: "Panduan", href: "/panduan" },
    { label: "Testimoni", href: "/testimoni" },
    { label: "Media", href: "/testimoni#media" },
    { label: "Tentang", href: "/tentang" },
    { label: "Konsultasi", href: "/konsultasi" },
    { label: "Kontak", href: "/kontak" },
  ]),
  ...rows("aboutIndex", [
    { label: "Cerita", href: "#cerita" },
    { label: "Prinsip", href: "#prinsip" },
    { label: "Proses", href: "#proses" },
    { label: "Tim", href: "#tim" },
  ]),
  ...rows("aboutCopy", [
    {
      label: "intro",
      title: "Paragraf pembuka",
      body: "NaturaSkin adalah perusahaan profil dan katalog demo. Kami menulis bahan, ukuran, dan cara pakai secara terbuka, lalu membiarkan pembaca memutuskan sendiri produk yang masuk rutinitasnya.",
    },
    {
      label: "storyTitle",
      title: "Judul cerita",
      body: "Bermula dari daftar bahan yang sulit dibaca.",
    },
    {
      label: "storyLead",
      title: "Paragraf cerita pembuka",
      body: "Cerita demo ini dimulai dari satu keluhan sederhana: daftar bahan di kemasan terlalu kecil, terlalu panjang, dan terlalu banyak singkatan. Pembeli akhirnya menebak-nebak sendiri produk mana yang cocok.",
    },
    {
      label: "storyBody1",
      title: "Paragraf cerita 1",
      body: "NaturaSkin mengambil arah sebaliknya. Komposisi ditulis utuh, kadar utama dicantumkan, dan setiap produk punya halaman cara pakai sendiri. Bahasa pemasaran dibuat seminimal mungkin agar informasi yang tersisa bisa diperiksa.",
    },
    {
      label: "storyBody2",
      title: "Paragraf cerita 2",
      body: "Sampai di sini, semuanya masih berupa situs contoh. Tidak ada pabrik, tim, atau produk nyata di balik nama NaturaSkin. Ganti seluruh isi halaman ini dengan profil perusahaan yang sebenarnya sebelum dipakai publik.",
    },
    {
      label: "storyNote",
      title: "Catatan cerita",
      body: "Nama, tokoh, angka, dan foto di halaman ini adalah data contoh untuk memperlihatkan bentuk situs. Tidak ada sertifikasi, izin edar, atau hasil uji nyata di baliknya.",
    },
    {
      label: "valuesTitle",
      title: "Judul prinsip",
      body: "Tiga hal yang tidak kami tawar.",
    },
    {
      label: "valuesLead",
      title: "Pengantar prinsip",
      body: "Prinsip ini yang kami pakai untuk memutuskan produk mana yang dibuat dan kalimat mana yang tidak perlu dimuat.",
    },
    {
      label: "visionTitle",
      title: "Judul visi",
      body: "Perawatan kulit yang bisa dipahami sebelum dibeli.",
    },
    {
      label: "visionBody",
      title: "Isi visi",
      body: "Kami ingin informasi produk yang lengkap menjadi standar, bukan keunggulan. Pembeli tidak perlu menebak isi kemasan atau cara pakai.",
    },
    {
      label: "processTitle",
      title: "Judul proses",
      body: "Dari brief sampai petunjuk pakai.",
    },
    {
      label: "processIntro",
      title: "Pengantar proses",
      body: "Alur di bawah menggambarkan proses yang ingin kami tampilkan. Angka dan tahapan adalah contoh, bukan catatan produksi nyata.",
    },
    {
      label: "teamNote",
      title: "Catatan tim",
      body: "Nama, peran, dan latar belakang di bawah adalah profil contoh. Ganti dengan tim nyata sebelum situs dipakai publik.",
    },
    {
      label: "ctaTitle",
      title: "Judul ajakan",
      body: "Kenali produknya dulu.",
    },
    {
      label: "ctaBody",
      title: "Isi ajakan",
      body: "Baca komposisi dan cara pakai, lalu tulis pertanyaan yang masih tersisa.",
    },
    {
      label: "footnote",
      title: "Catatan kaki",
      body: "Halaman ini bagian dari situs demo NaturaSkin. Profil, cerita, tim, dan klaim di dalamnya adalah data contoh, bukan pernyataan perusahaan nyata.",
    },
  ]),
  ...rows("aboutValues", [
    {
      title: "Komposisi ditulis apa adanya",
      body: "Setiap halaman produk memuat bahan utama, komposisi, dan cara pakai. Tidak ada bahan yang disembunyikan di balik istilah pemasaran.",
    },
    {
      title: "Rutinitas sesederhana mungkin",
      body: "Kami mulai dari pembersih, pelembap, dan tabir surya. Produk tambahan hanya masuk bila ada alasan yang bisa dijelaskan.",
    },
    {
      title: "Kemasan yang tidak dibuang percuma",
      body: "Botol kaca dan wadah isi ulang dipilih agar bisa dipakai lagi. Klaim lingkungan di situs ini masih contoh dan belum diaudit pihak ketiga.",
    },
  ]),
  ...rows("aboutSteps", [
    {
      title: "Mulai dari kebutuhan harian",
      body: "Brief formulasi dibuat dari pertanyaan yang paling sering muncul di formulir kontak: kulit kering, kulit berminyak, dan rutinitas pemula.",
    },
    {
      title: "Pilih bahan yang bisa dijelaskan",
      body: "Setiap bahan punya alasan pemakaian dan kadar yang dicantumkan. Bila alasannya lemah, bahan itu tidak dipakai.",
    },
    {
      title: "Uji tekstur dan cara pakai",
      body: "Uji pemakaian di tim demo menilai tekstur, aroma, dan kemudahan mengikuti urutan pemakaian, bukan janji hasil medis.",
    },
    {
      title: "Tulis petunjuk yang bisa diikuti",
      body: "Label dan halaman produk memakai kalimat sederhana: berapa banyak, kapan, dan setelah produk apa.",
    },
  ]),
  ...rows("aboutMission", [
    { body: "Menulis komposisi dan kadar bahan utama di setiap halaman produk." },
    { body: "Menyusun urutan pemakaian yang bisa diikuti pemula tanpa istilah rumit." },
    {
      body: "Membuka jalur tanya lewat formulir konsultasi umum, dengan batas yang jelas.",
    },
    { body: "Memakai kemasan yang bisa dipakai ulang selama biayanya masuk akal." },
  ]),
  ...rows("aboutTeam", [
    {
      title: "Alya Prameswari",
      label: "Pendiri dan penulis formulasi",
      body: "Latar contoh: kimia kosmetik dan penulisan komposisi. Menulis setiap daftar bahan yang tayang di katalog demo.",
    },
    {
      title: "Bimo Hartono",
      label: "Kepala produksi",
      body: "Latar contoh: produksi kosmetik skala kecil. Mengurus batch, kemasan isi ulang, dan catatan produksi.",
    },
    {
      title: "Citra Larasati",
      label: "Edukasi pelanggan",
      body: "Latar contoh: apoteker dan edukasi perawatan kulit. Menyusun panduan pemakaian dan jawaban konsultasi umum.",
    },
  ]),
  ...rows("consultSkinTypes", [
    { title: "Kering" },
    { title: "Berminyak" },
    { title: "Kombinasi" },
    { title: "Normal" },
    { title: "Sensitif" },
    { title: "Belum yakin" },
  ]),
  ...rows("consultConcerns", [
    { title: "Jerawat" },
    { title: "Kusam" },
    { title: "Flek dan bekas jerawat" },
    { title: "Kekeringan" },
    { title: "Kemerahan" },
    { title: "Rutinitas pemula" },
    { title: "Lainnya" },
  ]),
  ...rows("consultHelps", [
    { body: "Jenis kulit saat ini dan perubahannya akhir-akhir ini." },
    { body: "Keluhan utama: jerawat, kusam, kekeringan, atau kemerahan." },
    { body: "Produk yang sudah dipakai, dari pembersih sampai tabir surya." },
    { body: "Reaksi yang pernah muncul setelah memakai produk tertentu." },
  ]),
  ...rows("consultLinks", [
    {
      label: "Lihat semua produk",
      body: "Bahan, nomor izin, cara pakai",
      href: "/produk",
    },
    {
      label: "Baca panduan pagi dan malam",
      body: "Urutan produk dari tekstur paling ringan",
      href: "/panduan",
    },
    {
      label: "Kirim pertanyaan lain",
      body: "Stok, pesanan, atau kerja sama",
      href: "/kontak",
    },
  ]),
  ...rows("contactTips", [
    { title: "Nama produk", body: "Sebutkan varian atau ukuran yang dimaksud." },
    { title: "Nomor pesanan", body: "Kalau ada, sertakan tanggal pemesanan." },
    {
      title: "Pertanyaan spesifik",
      body: "Stok, bahan, pengiriman, atau kerja sama.",
    },
  ]),
  ...rows("testimonialPhotos", [
    {
      imageUrl: "/images/stock/lifestyle-marble.webp",
      width: 1200,
      height: 1800,
      alt: "Dua botol serum dan spatula di atas meja marmer",
      label: "Meja rias, pagi",
    },
    {
      imageUrl: "/images/stock/cat-serum.webp",
      width: 1200,
      height: 901,
      alt: "Botol serum dan jar krim di atas kain linen",
      label: "Kemasan yang dipajang",
    },
    {
      imageUrl: "/images/stock/slide-02.webp",
      width: 1200,
      height: 1598,
      alt: "Botol serum dengan pipet di atas meja putih",
      label: "Rutinitas malam",
    },
    {
      imageUrl: "/images/stock/promo-wide.webp",
      width: 1600,
      height: 1067,
      alt: "Botol kemasan amber di atas nampan kayu",
      label: "Detail bahan",
    },
  ]),
  ...rows("guideSideLinks", [
    { label: "Lihat katalog produk", href: "/produk" },
    { label: "Mulai dari paket", href: "/paket" },
    { label: "Tanya lewat kontak", href: "/kontak" },
  ]),
];

export function contentSectionConfig(section: string): ContentSectionConfig | undefined {
  return CONTENT_SECTIONS.find((item) => item.key === section);
}
