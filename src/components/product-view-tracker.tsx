"use client";

import { useEffect } from "react";

export default function ProductViewTracker({ productId }: { productId: string }) {
  useEffect(() => {
    const key = `naturaskin.view.${productId}`;
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    } catch {
      // Tanpa sessionStorage tetap kirim sekali per mount.
    }

    void fetch("/api/track", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ type: "product_view", productId }),
      keepalive: true,
    }).catch(() => {});
  }, [productId]);

  return null;
}
