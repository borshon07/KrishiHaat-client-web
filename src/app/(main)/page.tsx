import BatchCard from "@/components/batch/BatchCard";
import Hero from "@/components/home/Hero";
import type { Batch } from "@/types/batch";

export const dynamic = "force-dynamic";

async function getLatest(): Promise<Batch[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/batches?limit=50`, { cache: "no-store" });
    if (!res.ok) return [];
    const { data } = await res.json();
    return (data.batches as Batch[]).filter((b) => b.availableKg > 0).slice(0, 6);
  } catch {
    return [];
  }
}

const steps = [
  ["Choose a Harvest", "Browse open batches from verified farmer groups."],
  ["Pre-order in kg", "Pick the amount your family needs."],
  ["Pay Securely", "Pay online through SSLCommerz."],
  ["Delivered After Harvest", "Get it fresh once it is picked."],
];

const reasons = [
  ["Fair price", "Fewer middlemen, so farmers earn more and you pay fairly."],
  ["Traceable", "You know the district, farm and harvest date."],
  ["Verified farmers", "Every farmer group is checked by our admin before selling."],
];

const heading = "mb-8 text-center text-3xl font-bold";

export default async function HomePage() {
  const batches = await getLatest();

  return (
    <>
      <Hero />

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className={heading}>Open Harvest Batches</h2>
        {batches.length === 0 ? (
          <p className="text-center text-muted-foreground">No open batches right now. Please check back soon.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {batches.map((b) => <BatchCard key={b._id} batch={b} />)}
          </div>
        )}
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className={heading}>How KrishiHaat Works</h2>
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([title, text], i) => (
            <li key={title} className="rounded-xl border p-5">
              <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-green-700 text-white">{i + 1}</span>
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className={heading}>Why Buy From Farmers</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {reasons.map(([title, text]) => (
            <div key={title} className="rounded-xl bg-muted p-6">
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}