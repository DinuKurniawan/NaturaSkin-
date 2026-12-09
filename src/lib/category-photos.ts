import { STOCK_PHOTO_SIZE } from "@/lib/stock-photo-size";

/**
 * Foto stok per nama kategori. Dimensi diambil dari berkas aslinya supaya foto
 * dirender dengan rasio natural dan tidak ada bagian yang terpotong.
 */
export const CATEGORY_PHOTOS: Record<
  string,
  { src: string; alt: string; width: number; height: number }
> = {
  Pembersih: {
    src: "/images/stock/cat-cleanser.jpg",
    alt: "Botol pembersih wajah NaturaSkin",
    ...STOCK_PHOTO_SIZE["/images/stock/cat-cleanser.jpg"],
  },
  Serum: {
    src: "/images/stock/cat-serum.jpg",
    alt: "Botol serum pipet NaturaSkin",
    ...STOCK_PHOTO_SIZE["/images/stock/cat-serum.jpg"],
  },
  Pelembap: {
    src: "/images/stock/cat-moisturizer.jpg",
    alt: "Jar pelembap NaturaSkin dengan tutup kayu",
    ...STOCK_PHOTO_SIZE["/images/stock/cat-moisturizer.jpg"],
  },
  "Tabir Surya": {
    src: "/images/stock/cat-suncare.jpg",
    alt: "Tube tabir surya SPF 50 NaturaSkin",
    ...STOCK_PHOTO_SIZE["/images/stock/cat-suncare.jpg"],
  },
};
