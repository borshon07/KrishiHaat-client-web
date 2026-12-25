"use client";
import { useState } from "react";
import DataTable from "@/components/dashboard/DataTable";
import StatusBadge from "@/components/shared/StatusBadge";
import { useApi } from "@/hooks/useApi";
import PageHeader from "@/components/dashboard/PageHeader";
import FilterTabs from "@/components/dashboard/FilterTabs";

type Result = {
  revenue: number;
  payments: {
    _id: string;
    tranId: string;
    buyerEmail: string;
    operatorEmail: string;
    cropName: string;
    amount: number;
    cardType?: string;
    status: string;
    createdAt: string;
  }[];
};

export default function TransactionsPage() {
  const [filter, setFilter] = useState("all");
  const { data, error } = useApi<Result>("/api/admin/payments");
  const rows = data?.payments
    .filter((p) => filter === "all" || p.status === filter)
    .map((p) => ({
      key: p._id,
      cells: [
        p.tranId,
        p.buyerEmail,
        p.operatorEmail,
        p.cropName,
        `৳${p.amount}`,
        p.cardType || "-",
        <StatusBadge key="s" status={p.status.toLowerCase()} />,
        new Date(p.createdAt).toLocaleDateString("en-GB"),
      ],
    }));

  return (
    <div className="space-y-5">
      <PageHeader title="Transactions">
        <FilterTabs
          value={filter}
          onChange={setFilter}
          options={["all", "VALID", "FAILED", "CANCELLED"]}
        />
      </PageHeader>
      <div className="rounded-xl bg-forest p-5 text-white dark:border dark:bg-card">
        <p className="text-sm opacity-80">Total valid revenue</p>
        <p className="text-3xl font-bold text-mango">
          ৳{(data?.revenue ?? 0).toLocaleString("en-IN")}
        </p>
      </div>
      <DataTable
        head={[
          "Transaction ID",
          "Buyer",
          "Operator",
          "Crop",
          "Amount",
          "Method",
          "Status",
          "Date",
        ]}
        rows={rows}
        error={error}
        empty="No transactions found."
      />
    </div>
  );
}
