import Image from "next/image";
import Link from "next/link";
import type { CatalogProduct } from "@/lib/catalog";
import { formatRupiah } from "@/lib/format";

export default function ProductCard({
  product,
  priority = false,
}: {
  product: CatalogProduct;
  priority?: boolean;
}) {
  const ready = product.stock === "READY";

  return (
    <Link
      href={`/produk/${product.id}`}
      className="group flex flex-col rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-skin-olive"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-skin-sand">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={`${product.name}, foto contoh`}
            fill
            preload={priority}
            sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
            className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
          />
        ) : (
          <div className="size-full bg-skin-mist" />
        )}
      </div>

      <div className="flex flex-1 flex-col px-1 pt-4">
        <p className="text-[10px] uppercase tracking-[0.18em] text-skin-muted">
          {product.category}
        </p>
        <h3 className="mt-1.5 font-display text-xl leading-snug text-skin-ink">{product.name}</h3>
        <p className="mt-1 text-sm font-medium text-skin-olive">{formatRupiah(product.price)}</p>
        <p className="mt-2 flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em]">
          <span
            aria-hidden="true"
            className={`size-1.5 rounded-full ${ready ? "bg-skin-olive" : "bg-skin-danger"}`}
          />
          <span className={ready ? "text-skin-body" : "text-skin-danger"}>
            {ready ? "Ready" : "Sold Out"}
          </span>
        </p>
      </div>
    </Link>
  );
}
