import { headers } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import OrderForm from "@/components/batch/OrderForm";
import { auth } from "@/lib/auth";
import type { Batch } from "@/types/batch";
import Image from "next/image";

export default async function BatchDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/batches/${encodeURIComponent(id)}`,
    {
      cache: "no-store",
    },
  );
  if (res.status === 404 || res.status === 400) notFound();
  if (!res.ok) throw new Error("Could not load this batch");
  const b: Batch = (await res.json()).data;

  const session = await auth.api.getSession({ headers: await headers() });
  const closed =
    b.status !== "open"
      ? "This batch is no longer open."
      : new Date(b.harvestDate) <= new Date()
        ? "The harvest date has passed."
        : b.availableKg === 0
          ? "Sold out."
          : b.availableKg < b.minOrderKg
            ? "Less than the minimum order is left."
            : "";
  const button =
    "block w-full rounded-lg bg-green-700 py-3 text-center text-white";

  const facts = [
    ["District", b.district],
    ["Harvest date", new Date(b.harvestDate).toLocaleDateString("en-GB")],
    ["Price", `৳${b.pricePerKg} per kg`],
    ["Minimum order", `${b.minOrderKg} kg`],
    ["Delivery charge", `৳${b.deliveryCharge}`],
  ];

  return (
    <div className="mx-auto grid max-w-6xl items-start gap-8 px-4 py-8 md:grid-cols-2">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
        <Image
          src={b.image}
          alt={b.title}
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">{b.title}</h1>
        <p className="text-muted-foreground">
          {b.cropName}, {b.category}
        </p>
        <p className="leading-7">{b.description}</p>
        <dl className="grid grid-cols-2 gap-3 text-sm">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>
        <div>
          <p className="mb-1 text-sm">
            {b.availableKg} of {b.totalKg} kg available
          </p>
          <progress
            value={b.availableKg}
            max={b.totalKg}
            className="h-3 w-full accent-green-700"
          />
        </div>
        <div className="rounded-lg border p-4 text-sm">
          <p className="font-semibold">{b.farmName}</p>
          <p>
            {b.operatorName}, {b.district}
          </p>
        </div>

        {closed ? (
          <>
            <button disabled className={`${button} opacity-50`}>
              Pre-order now
            </button>
            <p className="text-sm text-red-600">{closed}</p>
          </>
        ) : !session ? (
          <Link href={`/login?redirect=/batches/${b._id}`} className={button}>
            Pre-order now
          </Link>
        ) : session.user.role !== "user" ? (
          <p className="text-sm text-muted-foreground">
            Only buyers can place orders.
          </p>
        ) : (
          <OrderForm batch={b} buyer={session.user} />
        )}
      </div>
    </div>
  );
}
