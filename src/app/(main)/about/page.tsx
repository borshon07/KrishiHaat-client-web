const roles = [
  ["Buyers", "Browse harvests, pre-order in kg, pay online and track your orders."],
  ["Farmer groups", "Get verified, post an upcoming harvest and know the demand before picking."],
  ["Admin", "Manages crops, verifies farmers and monitors every transaction."],
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-12">
      <h1 className="text-3xl font-bold">How it works</h1>
      <p className="leading-8">
        Produce in Bangladesh often passes through several middlemen before reaching the city. KrishiHaat lets
        farmer groups sell a harvest directly to buyers before it is picked.
      </p>
      <div className="grid gap-4 md:grid-cols-3">
        {roles.map(([title, text]) => (
          <div key={title} className="rounded-xl border p-5">
            <h2 className="font-semibold">{title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{text}</p>
          </div>
        ))}
      </div>
      <p className="rounded-lg bg-muted p-4 text-sm">
        If a harvest fails, the farmer group cancels the batch and paid orders are marked Refund Pending.
      </p>
    </div>
  );
}