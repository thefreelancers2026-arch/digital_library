export function BookMeta({
  isbn,
  publisher,
  year,
  genre,
}: {
  isbn: string;
  publisher: string;
  year: number;
  genre: string;
}) {
  const items = [
    { label: "ISBN", value: isbn, mono: true },
    { label: "Publisher", value: publisher, mono: false },
    { label: "Year", value: String(year), mono: true },
    { label: "Genre", value: genre, mono: false },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-xl border border-border bg-surface p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]"
        >
          <h4 className="text-[11px] font-medium text-text-muted uppercase tracking-wider mb-1.5">
            {item.label}
          </h4>
          <p
            className={`text-sm font-medium text-foreground ${item.mono ? "font-mono tabular-nums" : ""}`}
          >
            {item.value}
          </p>
        </div>
      ))}
    </div>
  );
}
