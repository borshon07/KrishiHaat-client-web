export default function FilterTabs({ options, value, onChange }: {
  options: string[]; value: string; onChange: (v: string) => void;
}) {
  return (
    <div className="flex max-w-full gap-1 overflow-x-auto rounded-xl bg-muted p-1">
      {options.map((o) => (
        <button key={o} type="button" aria-pressed={value === o} onClick={() => onChange(o)}
          className={`rounded-lg px-3 py-1.5 text-sm capitalize whitespace-nowrap ${
            value === o ? "bg-card font-semibold text-primary shadow-soft" : "text-muted-foreground"
          }`}>
          {o.toLowerCase()}
        </button>
      ))}
    </div>
  );
}