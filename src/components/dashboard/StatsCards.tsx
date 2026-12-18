import { Package, Scale, ShoppingBag, Sprout, Users, Wallet, type LucideIcon } from "lucide-react";

const pick = (label: string): LucideIcon =>
  /revenue|spent/i.test(label) ? Wallet
  : /kg/i.test(label) ? Scale
  : /order/i.test(label) ? ShoppingBag
  : /batch/i.test(label) ? Package
  : /user|operator/i.test(label) ? Users
  : Sprout;

export default function StatsCards({ items }: { items: [string, React.ReactNode][] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(([label, value]) => {
        const Icon = pick(label);
        return (
          <div key={label} className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-[var(--kh-shadow-soft)]">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
              <Icon size={22} />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm text-muted-foreground">{label}</p>
              <p className="mt-0.5 truncate text-2xl font-bold tracking-tight">{value}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}