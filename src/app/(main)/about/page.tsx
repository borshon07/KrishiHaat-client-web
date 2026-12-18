import { Leaf, ShieldCheck, ShoppingBasket, Sprout, TriangleAlert } from "lucide-react";

const roles = [
  [ShoppingBasket, "Buyers", "Browse harvests, pre-order in kg, pay online and track every order."],
  [Sprout, "Farmer groups", "Get verified, post an upcoming harvest and know the demand before picking."],
  [ShieldCheck, "Admin", "Manages crops, verifies farmers and monitors every transaction."],
] as const;

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-12 px-4 py-12 sm:py-16">
      <header className="max-w-2xl">
        <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald">
          <Leaf size={14} /> About KrishiHaat
        </p>
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">How it works</h1>
        <p className="mt-4 leading-8 text-muted-foreground">
          Produce in Bangladesh often passes through several middlemen before it reaches the city. KrishiHaat lets
          farmer groups sell a harvest directly to buyers before it is picked, so farmers get a fair price and buyers
          know where their food comes from.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-3">
        {roles.map(([Icon, title, text]) => (
          <div key={title} className="rounded-2xl border border-border bg-card p-6 shadow-[var(--kh-shadow-soft)]">
            <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
              <Icon size={22} />
            </span>
            <h2 className="font-semibold">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-4 rounded-2xl bg-secondary p-6">
        <TriangleAlert size={22} className="mt-0.5 shrink-0 text-amber-500" />
        <p className="text-sm leading-6">
          If a harvest fails because of a flood or storm, the farmer group cancels the batch and every paid order is
          marked Refund Pending.
        </p>
      </div>
    </div>
  );
}