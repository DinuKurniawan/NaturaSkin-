export default function StockBadge({ stock }: { stock: "READY" | "SOLD_OUT" }) {
  const base =
    "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium";

  if (stock === "READY") {
    return (
      <span className={`${base} bg-dash-success-bg text-dash-teal-700`}>
        <span aria-hidden="true" className="size-1.5 rounded-full bg-dash-success" />
        Ready
      </span>
    );
  }

  return <span className={`${base} bg-dash-danger-bg text-dash-danger-text`}>Sold out</span>;
}
