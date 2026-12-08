"use client";

import Image from "next/image";
import { useState } from "react";

export type GalleryImage = {
  src: string;
  alt: string;
};

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-olive";

export default function ProductGallery({ images }: { images: GalleryImage[] }) {
  const [active, setActive] = useState(0);
  const current = images[Math.min(active, images.length - 1)];

  return (
    <div>
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-skin-sand">
        <Image
          key={current.src}
          src={current.src}
          alt={current.alt}
          fill
          preload
          sizes="(min-width: 1024px) 46vw, 100vw"
          className="object-cover"
        />
      </div>

      {images.length > 1 && (
        <ul aria-label="Galeri foto dan tekstur" className="mt-4 flex flex-wrap gap-3">
          {images.map((image, index) => (
            <li key={image.src}>
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-pressed={index === active}
                aria-label={`Tampilkan ${image.alt}`}
                className={`relative block size-20 overflow-hidden rounded-lg border transition-colors ${focus} ${
                  index === active
                    ? "border-skin-olive"
                    : "border-skin-line hover:border-skin-olive/50"
                }`}
              >
                <Image
                  src={image.src}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-4 text-xs leading-relaxed text-skin-muted">
        Gambar stok contoh, bukan foto produk ini.
      </p>
    </div>
  );
}
