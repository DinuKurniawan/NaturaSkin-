export default function PublishBadge({ published }: { published: boolean }) {
  const base =
    "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium";

  if (published) {
    return (
      <span className={`${base} bg-dash-success-bg text-dash-teal-700`}>
        <span aria-hidden="true" className="size-1.5 rounded-full bg-dash-success" />
        Tayang
      </span>
    );
  }

  return <span className={`${base} bg-dash-teal-50 text-dash-body`}>Draft</span>;
}
