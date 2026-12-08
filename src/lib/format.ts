const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export const formatRupiah = (value: number) => rupiah.format(value);

const number = new Intl.NumberFormat("id-ID");

export const formatNumber = (value: number) => number.format(value);

const dateTime = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
  timeStyle: "short",
});

export const formatDateTime = (value: Date) => dateTime.format(value);

const dateOnly = new Intl.DateTimeFormat("id-ID", { dateStyle: "long" });

export const formatDate = (value: Date) => dateOnly.format(value);
