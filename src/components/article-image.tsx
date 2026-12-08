import Image from "next/image";

// ponytail: ukuran asli foto contoh dipakai agar gambar tampil utuh dengan rasio aslinya.
// URL lain (unggahan dashboard) memakai bingkai 4:3 dengan object-contain, tetap tanpa potong.
const STOCK_PHOTO_SIZE: Record<string, { width: number; height: number }> = {
  "/images/stock/cat-cleanser.jpg": { width: 1200, height: 800 },
  "/images/stock/cat-moisturizer.jpg": { width: 1200, height: 901 },
  "/images/stock/cat-serum.jpg": { width: 1200, height: 901 },
  "/images/stock/cat-suncare.jpg": { width: 1200, height: 901 },
  "/images/stock/lifestyle-marble.jpg": { width: 1200, height: 1800 },
  "/images/stock/promo-wide.jpg": { width: 1600, height: 1067 },
  "/images/stock/slide-01.jpg": { width: 1200, height: 1800 },
  "/images/stock/slide-02.jpg": { width: 1200, height: 1598 },
  "/images/stock/slide-03.jpg": { width: 1200, height: 1598 },
};

export default function ArticleImage({
  src,
  alt,
  sizes,
  preload = false,
}: {
  src: string;
  alt: string;
  sizes: string;
  preload?: boolean;
}) {
  const size = STOCK_PHOTO_SIZE[src];

  if (!size) {
    return (
      <div className="relative aspect-[4/3] bg-skin-sand">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-contain" />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={size.width}
      height={size.height}
      sizes={sizes}
      preload={preload}
      className="h-auto w-full"
    />
  );
}
