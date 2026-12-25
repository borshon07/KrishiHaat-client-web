export default function PageHeader({ title, note, children }: {
  title: string; note?: string; children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3 border-b pb-4">
      <div>
        <h1 className="font-display text-3xl text-foreground">{title}</h1>
        {note && <p className="mt-1 text-sm text-muted-foreground">{note}</p>}
      </div>
      {children}
    </div>
  );
}