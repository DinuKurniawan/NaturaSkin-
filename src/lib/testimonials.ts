import type { MediaKind } from "@/generated/prisma/client";
import { getPrisma } from "@/lib/prisma";

export type PublicTestimonial = {
  id: string;
  name: string;
  detail: string | null;
  quote: string;
  rating: number | null;
  beforeUrl: string | null;
  afterUrl: string | null;
  createdAt: Date;
};

export type PublicMediaMention = {
  id: string;
  outlet: string;
  title: string;
  kind: MediaKind;
  year: number | null;
  url: string | null;
};

const EMPTY = {
  testimonials: [] as PublicTestimonial[],
  media: [] as PublicMediaMention[],
  failed: false,
};

export async function getTestimonialShowcase() {
  try {
    const [testimonials, media] = await Promise.all([
      getPrisma().testimonial.findMany({
        where: { published: true },
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          name: true,
          detail: true,
          quote: true,
          rating: true,
          beforeUrl: true,
          afterUrl: true,
          createdAt: true,
        },
      }),
      getPrisma().mediaMention.findMany({
        where: { published: true },
        orderBy: [{ year: { sort: "desc", nulls: "last" } }, { createdAt: "desc" }],
        select: {
          id: true,
          outlet: true,
          title: true,
          kind: true,
          year: true,
          url: true,
        },
      }),
    ]);

    return { testimonials, media, failed: false };
  } catch {
    return { ...EMPTY, failed: true };
  }
}
