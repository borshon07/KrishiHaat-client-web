const good = "bg-primary/12 text-primary";
const wait = "bg-accent text-accent-foreground";
const bad = "bg-destructive/12 text-destructive";

const colors: Record<string, string> = {
  open: good, confirmed: good, paid: good, valid: good, active: good, delivered: good,
  dispatched: wait, pending: wait, refund_pending: wait,
  cancelled: bad, failed: bad,
};

export default function StatusBadge({ status }: { status: string }) {
  const s = status.toLowerCase();
  return (
    <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium capitalize whitespace-nowrap ${colors[s] ?? "bg-muted text-muted-foreground"}`}>
      {s.replace("_", " ")}
    </span>
  );
}