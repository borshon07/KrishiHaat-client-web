"use client";
import { useState } from "react";
import DataTable from "@/components/dashboard/DataTable";
import StatusBadge from "@/components/shared/StatusBadge";
import { useApi } from "@/hooks/useApi";
import PageHeader from "@/components/dashboard/PageHeader";
import FilterTabs from "@/components/dashboard/FilterTabs";

type Order = {
  _id: string;
  image: string;
  batchTitle: string;
  farmName: string;
  quantityKg: number;
  totalAmount: number;
  harvestDate: string;
  status: string;
  paymentStatus: string;
};

export default function OrdersPage() {
  const [filter, setFilter] = useState("all");
  const { data, error } = useApi<Order[]>("/api/orders/my");
  const rows = data
    ?.filter((o) => filter === "all" || o.status === filter)
    .map((o) => ({
      key: o._id,
      cells: [
        <div key="b" className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={o.image}
            alt={o.batchTitle}
            className="h-10 w-10 shrink-0 rounded-md object-cover"
          />
          {o.batchTitle}
        </div>,
        o.farmName,
        `${o.quantityKg} kg`,
        `৳${o.totalAmount}`,
        new Date(o.harvestDate).toLocaleDateString("en-GB"),
        <StatusBadge key="s" status={o.status} />,
        <StatusBadge key="p" status={o.paymentStatus} />,
      ],
    }));

  return (
    <div className="space-y-5">
      <PageHeader title="My Orders" note="Track your harvest pre-orders">
        <FilterTabs
          value={filter}
          onChange={setFilter}
          options={[
            "all",
            "confirmed",
            "dispatched",
            "delivered",
            "cancelled",
            "failed",
          ]}
        />
      </PageHeader>
      <DataTable
        head={["Batch", "Farm", "Kg", "Total", "Harvest", "Status", "Payment"]}
        rows={rows}
        error={error}
        empty="No orders found."
      />
    </div>
  );
}
