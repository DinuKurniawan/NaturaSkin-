import type { ProductEventKind, StorePlatform } from "@/generated/prisma/client";
import { getPrisma } from "@/lib/prisma";
import { STORE_PLATFORMS } from "@/lib/store-platforms";

// ponytail: tanpa rate limit / cookie; tambahkan saat endpoint ini mulai dibanjiri bot.
const VISITOR_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const MAX_PATH = 300;
const MAX_ID = 64;

function noContent() {
  return new Response(null, { status: 204 });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return new Response(null, { status: 400 });
  }
  if (!isRecord(body)) return new Response(null, { status: 400 });

  const prisma = getPrisma();

  if (body.type === "page_view") {
    const path = typeof body.path === "string" ? body.path.slice(0, MAX_PATH) : "";
    const visitorId = typeof body.visitorId === "string" ? body.visitorId : "";
    if (!path.startsWith("/") || path.startsWith("//")) {
      return new Response(null, { status: 400 });
    }
    if (!VISITOR_ID.test(visitorId)) return new Response(null, { status: 400 });

    await prisma.pageView.create({ data: { path, visitorId } });
    return noContent();
  }

  if (body.type === "product_view" || body.type === "store_click") {
    const productId = typeof body.productId === "string" ? body.productId : "";
    if (!productId || productId.length > MAX_ID) {
      return new Response(null, { status: 400 });
    }

    const kind: ProductEventKind = body.type === "product_view" ? "VIEW" : "STORE_CLICK";
    let platform: StorePlatform | null = null;
    if (kind === "STORE_CLICK") {
      platform = STORE_PLATFORMS.find((value) => value === body.platform) ?? null;
      if (!platform) return new Response(null, { status: 400 });
    }

    try {
      await prisma.productEvent.create({ data: { productId, kind, platform } });
    } catch {
      // Produk sudah dihapus atau id tidak dikenal: abaikan, pelacakan bersifat fire-and-forget.
      return noContent();
    }
    return noContent();
  }

  return new Response(null, { status: 400 });
}
