"use client";
import { useState } from "react";
import DataTable from "@/components/dashboard/DataTable";
import StatusBadge from "@/components/shared/StatusBadge";
import { useApi } from "@/hooks/useApi";

type Result = {
  revenue: number;
  payments: {
    _id: string; tranId: string; buyerEmail: string; operatorEmail: string; cropName: string;
    amount: number; cardType?: string; status: string; createdAt: string;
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
        p.tranId, p.buyerEmail, p.operatorEmail, p.cropName, `৳${p.amount}`, p.cardType || "-",
        <StatusBadge key="s" status={p.status.toLowerCase()} />,
        new Date(p.createdAt).toLocaleDateString("en-GB"),
      ],
    }));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Transactions</h1>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter by status"
          className="rounded-md border bg-background px-3 py-2 text-sm">
          {["all", "VALID", "FAILED", "CANCELLED"].map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <p className="font-semibold">Total valid revenue: ৳{data?.revenue ?? 0}</p>
      <DataTable head={["Transaction ID", "Buyer", "Operator", "Crop", "Amount", "Method", "Status", "Date"]}
        rows={rows} error={error} empty="No transactions found." />
    </div>
  );
}