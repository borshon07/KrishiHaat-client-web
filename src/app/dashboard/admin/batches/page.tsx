"use client";
import { useState } from "react";
import DataTable from "@/components/dashboard/DataTable";
import StatusBadge from "@/components/shared/StatusBadge";
import { useApi } from "@/hooks/useApi";
import type { Batch } from "@/types/batch";
import PageHeader from "@/components/dashboard/PageHeader";
import FilterTabs from "@/components/dashboard/FilterTabs";

export default function AdminBatchesPage() {
  const [filter, setFilter] = useState("all");
  const { data, error } = useApi<Batch[]>("/api/admin/batches");
  const rows = data
    ?.filter((b) => filter === "all" || b.status === filter)
    .map((b) => ({
      key: b._id,
      cells: [
        b.title,
        b.operatorName,
        b.cropName,
        new Date(b.harvestDate).toLocaleDateString("en-GB"),
        `${b.totalKg - b.availableKg} / ${b.totalKg} kg`,
        <StatusBadge key="s" status={b.status} />,
      ],
    }));

  return (
    <div className="space-y-5">
      <PageHeader title="All Batches">
        <FilterTabs
          value={filter}
          onChange={setFilter}
          options={["all", "open", "dispatched", "delivered", "cancelled"]}
        />
      </PageHeader>
      <DataTable
        head={[
          "Batch",
          "Operator",
          "Crop",
          "Harvest",
          "Sold / Total",
          "Status",
        ]}
        rows={rows}
        error={error}
        empty="No batches found."
      />
    </div>
  );
}
