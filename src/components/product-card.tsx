import Image from "next/image";
import Link from "next/link";
import type { CatalogProduct } from "@/lib/catalog";
import { formatRupiah } from "@/lib/format";

export default function ProductCard({ product }: { product: CatalogProduct }) {
  return (
    <Link
      href={`/produk/${product.id}`}
      className="group flex flex-col rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-skin-olive"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-skin-sand">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={`${product.name} — foto contoh`}
            fill
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
          />
        ) : (
          <div className="size-full bg-skin-mist" />
        )}
        {product.stock === "SOLD_OUT" && (
          <span className="absolute top-3 left-3 rounded-full bg-skin-cream px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-skin-danger">
            Habis
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-1 pt-4">
        <p className="text-[10px] uppercase tracking-[0.18em] text-skin-muted">
          {product.category}
        </p>
        <h3 className="mt-1.5 font-display text-xl leading-snug text-skin-ink">{product.name}</h3>
        <p className="mt-1 text-sm font-medium text-skin-olive">{formatRupiah(product.price)}</p>
      </div>
    </Link>
  );
}
