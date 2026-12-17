"use client";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";
import { districts } from "@/lib/districts";
import type { Batch } from "@/types/batch";

type Props = {
  batch: Batch;
  buyer: { name: string; email: string; phone?: string | null; district?: string | null; address?: string | null };
};

export default function OrderForm({ batch, buyer }: Props) {
  const [quantity, setQuantity] = useState(String(batch.minOrderKg));
  const [busy, setBusy] = useState(false);
  const kg = Number(quantity);
  const valid = Number.isInteger(kg) && kg >= batch.minOrderKg && kg <= batch.availableKg;

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!valid) return;
    setBusy(true);
    try {
      const { url } = await api<{ url: string }>("/api/orders", {
        method: "POST",
        body: JSON.stringify({ ...Object.fromEntries(new FormData(e.currentTarget)), batchId: batch._id }),
      });
      window.location.assign(url);
    } catch (err) {
      toast.error((err as Error).message);
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-3 rounded-lg border p-4">
      <h2 className="font-semibold">Pre-order</h2>
      <Input value={buyer.name} readOnly aria-label="Name" />
      <Input value={buyer.email} readOnly aria-label="Email" />
      <Input name="phone" type="tel" placeholder="Phone" defaultValue={buyer.phone ?? ""} required />
      <select name="district" required defaultValue={buyer.district ?? ""}
        className="w-full rounded-md border bg-background px-3 py-2 text-sm">
        <option value="" disabled>Delivery district</option>
        {districts.map((d) => <option key={d}>{d}</option>)}
      </select>
      <Input name="address" placeholder="Delivery address" defaultValue={buyer.address ?? ""} required />
      <label className="block space-y-1 text-sm">
        Quantity (kg)
        <Input name="quantityKg" type="number" step="1" min={batch.minOrderKg} max={batch.availableKg}
          value={quantity} onChange={(e) => setQuantity(e.target.value)} required />
      </label>
      <p className={valid ? "text-sm font-medium" : "text-sm text-red-600"}>
        {valid
          ? `${kg} kg × ৳${batch.pricePerKg} + ৳${batch.deliveryCharge} delivery = ৳${kg * batch.pricePerKg + batch.deliveryCharge}`
          : `Enter a whole number from ${batch.minOrderKg} to ${batch.availableKg}`}
      </p>
      <Button type="submit" disabled={busy || !valid} className="w-full">
        {busy ? "Opening payment..." : "Pre-order now"}
      </Button>
    </form>
  );
}