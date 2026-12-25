"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";
import { districts } from "@/lib/districts";
import type { Batch } from "@/types/batch";

const field = "kh-field";
const numbers = [
  ["totalKg", "Total Kg", "1"],
  ["pricePerKg", "Price per Kg (BDT)", "any"],
  ["minOrderKg", "Minimum Order (Kg)", "1"],
  ["deliveryCharge", "Delivery Charge (BDT)", "any"],
] as const;

type CropItem = { _id: string; name: string };
type Props = { name: string; email: string; farmName: string; batch?: Batch; onDone?: () => void };

export default function AddBatchForm({ name, email, farmName, batch, onDone }: Props) {
  const [crops, setCrops] = useState<CropItem[]>([]);
  const [busy, setBusy] = useState(false);
  const [tomorrow] = useState(() => new Date(Date.now() + 86400000).toISOString().slice(0, 10));
  const sold = batch ? (batch.totalKg ?? 0) - (batch.availableKg ?? 0) : 0;

  useEffect(() => {
    if (batch) return;
    api<CropItem[] | { data?: CropItem[] }>("/api/crops?active=true")
      .then((res) => {
        if (Array.isArray(res)) {
          setCrops(res);
        } else if (res && Array.isArray(res.data)) {
          setCrops(res.data);
        } else {
          setCrops([]);
        }
      })
      .catch((e: Error) => toast.error(e.message));
  }, [batch]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true);
    try {
      await api(batch ? `/api/batches/${batch._id}` : "/api/batches", {
        method: batch ? "PATCH" : "POST",
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      toast.success(batch ? "Batch updated" : "Batch created");
      if (!batch) form.reset();
      onDone?.();
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const defaultHarvestDate =
    typeof batch?.harvestDate === "string" ? batch.harvestDate.slice(0, 10) : "";

  return (
    <form
      onSubmit={submit}
      className="mx-auto grid w-full max-w-3xl gap-4 rounded-2xl border bg-card p-5 shadow-card sm:grid-cols-2 md:p-8"
    >
      {!batch && (
        <div className="border-b pb-4 sm:col-span-2">
          <h1 className="font-display text-3xl">Add a Batch</h1>
          <p className="mt-1 text-sm text-muted-foreground">Open your next harvest for pre-order</p>
        </div>
      )}

      <Input value={name ?? ""} readOnly aria-label="Operator name" />
      <Input value={email ?? ""} readOnly aria-label="Operator email" />
      <Input value={farmName ?? ""} readOnly aria-label="Farm name" className="sm:col-span-2" />

      {batch ? (
        <Input value={batch.cropName} readOnly aria-label="Crop" />
      ) : (
        <select name="cropId" required defaultValue="" className={field}>
          <option value="" disabled>Select crop</option>
          {crops.map((c) => (
            <option key={c._id} value={c._id}>{c.name}</option>
          ))}
        </select>
      )}

      <select name="district" required defaultValue={batch?.district ?? ""} className={field}>
        <option value="" disabled>Select district</option>
        {districts.map((d) => (
          <option key={d}>{d}</option>
        ))}
      </select>

      <Input name="title" placeholder="Title" defaultValue={batch?.title} required />
      <Input name="image" type="url" placeholder="Image URL" defaultValue={batch?.image} required />
      <textarea
        name="description"
        placeholder="Farm, quality and packing details"
        rows={4}
        defaultValue={batch?.description}
        required
        className={`${field} sm:col-span-2`}
      />

      <label className="space-y-1 text-sm">
        Harvest Date
        <Input name="harvestDate" type="date" min={tomorrow} defaultValue={defaultHarvestDate} required />
      </label>

      {numbers.map(([key, text, step]) => (
        <label key={key} className="space-y-1 text-sm">
          {text}
          <Input
            name={key}
            type="number"
            step={step}
            defaultValue={batch?.[key]}
            required
            min={key === "totalKg" ? Math.max(1, sold) : 1}
          />
        </label>
      ))}

      <Button type="submit" disabled={busy} className="sm:col-span-2">
        {busy ? "Saving..." : batch ? "Save changes" : "Create batch"}
      </Button>
    </form>
  );
}