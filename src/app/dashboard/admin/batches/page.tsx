"use client";
import { useState } from "react";
import DataTable from "@/components/dashboard/DataTable";
import StatusBadge from "@/components/shared/StatusBadge";
import { useApi } from "@/hooks/useApi";
import type { Batch } from "@/types/batch";

export default function AdminBatchesPage() {
  const [filter, setFilter] = useState("all");
  const { data, error } = useApi<Batch[]>("/api/admin/batches");
  const rows = data
    ?.filter((b) => filter === "all" || b.status === filter)
    .map((b) => ({
      key: b._id,
      cells: [
        b.title, b.operatorName, b.cropName,
        new Date(b.harvestDate).toLocaleDateString("en-GB"),
        `${b.totalKg - b.availableKg} / ${b.totalKg} kg`,
        <StatusBadge key="s" status={b.status} />,
      ],
    }));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">All Batches</h1>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter by status"
          className="rounded-md border bg-background px-3 py-2 text-sm capitalize">
          {["all", "open", "dispatched", "delivered", "cancelled"].map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>
      <DataTable head={["Batch", "Operator", "Crop", "Harvest", "Sold / Total", "Status"]}
        rows={rows} error={error} empty="No batches found." />
    </div>
  );
}