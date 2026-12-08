// Waktu Indonesia Barat (UTC+7, tanpa DST) dipakai sebagai batas hari dan bulan.
const JAKARTA_OFFSET_MS = 7 * 60 * 60 * 1000;

function shift(date: Date) {
  return new Date(date.getTime() + JAKARTA_OFFSET_MS);
}

export function jakartaDayStart(now = new Date()): Date {
  const local = shift(now);
  return new Date(
    Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate()) -
      JAKARTA_OFFSET_MS,
  );
}

export function jakartaMonthStart(now = new Date()): Date {
  const local = shift(now);
  return new Date(
    Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), 1) - JAKARTA_OFFSET_MS,
  );
}
