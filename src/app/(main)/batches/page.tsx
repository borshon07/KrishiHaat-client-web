"use client";
import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import BatchCard from "@/components/batch/BatchCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";
import { districts } from "@/lib/districts";
import type { Batch } from "@/types/batch";

type Result = { batches: Batch[]; total: number; totalPages: number };
const categories = ["Fruit", "Vegetable", "Rice & Grain", "Fish", "Honey & Dairy", "Spice"];
const field = "w-full rounded-md border bg-background px-3 py-2 text-sm";
const grid = "grid gap-6 sm:grid-cols-2 lg:grid-cols-3";

function BatchList() {
  const router = useRouter();
  const params = useSearchParams();
  const query = params.toString();
  const page = Number(params.get("page")) || 1;
  const [result, setResult] = useState<{ query: string; data?: Result; error?: string } | null>(null);

  useEffect(() => {
    let ignore = false;
    api<Result>(`/api/batches?${query}`)
      .then((data) => !ignore && setResult({ query, data }))
      .catch((e: Error) => !ignore && setResult({ query, error: e.message }));
    return () => {
      ignore = true;
    };
  }, [query]);

  function update(key: string, value: string) {
    const next = new URLSearchParams(query);
    if (value) next.set(key, value);
    else next.delete(key);
    if (key !== "page") next.delete("page");
    router.push(`/batches?${next}`);
  }

  const loading = result?.query !== query;
  const data = result?.data;

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <h1 className="text-3xl font-bold">Harvest Batches</h1>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <form key={params.get("search") ?? ""} className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            update("search", String(new FormData(e.currentTarget).get("search")).trim());
          }}>
          <Input name="search" placeholder="Search title or crop" defaultValue={params.get("search") ?? ""} />
          <Button type="submit">Search</Button>
        </form>
        <select aria-label="Category" className={field} value={params.get("category") ?? ""}
          onChange={(e) => update("category", e.target.value)}>
          <option value="">All categories</option>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select aria-label="District" className={field} value={params.get("district") ?? ""}
          onChange={(e) => update("district", e.target.value)}>
          <option value="">All districts</option>
          {districts.map((d) => <option key={d}>{d}</option>)}
        </select>
        <select aria-label="Sort" className={field} value={params.get("sort") ?? ""}
          onChange={(e) => update("sort", e.target.value)}>
          <option value="">Newest first</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="harvest-soon">Harvest Date: Soonest</option>
        </select>
      </div>

      {loading ? (
        <div className={grid}>
          {[1, 2, 3].map((n) => <div key={n} className="h-96 animate-pulse rounded-xl bg-muted" />)}
        </div>
      ) : result?.error ? (
        <p className="rounded-lg border border-dashed p-8 text-center text-red-600">{result.error}</p>
      ) : !data?.batches.length ? (
        <p className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
          No harvests match. Try a different search or filter.
        </p>
      ) : (
        <div className={grid}>
          {data.batches.map((b) => <BatchCard key={b._id} batch={b} />)}
        </div>
      )}

      {!loading && data && data.totalPages > 1 && (
        <div className="flex flex-wrap justify-center gap-2">
          <Button variant="outline" disabled={page <= 1} onClick={() => update("page", String(page - 1))}>Previous</Button>
          {Array.from({ length: data.totalPages }, (_, i) => i + 1).map((n) => (
            <Button key={n} variant={n === page ? "default" : "outline"} onClick={() => update("page", String(n))}>{n}</Button>
          ))}
          <Button variant="outline" disabled={page >= data.totalPages} onClick={() => update("page", String(page + 1))}>Next</Button>
        </div>
      )}
    </div>
  );
}

export default function BatchesPage() {
  return (
    <Suspense>
      <BatchList />
    </Suspense>
  );
}