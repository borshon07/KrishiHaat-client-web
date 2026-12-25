"use client";
import DataTable from "@/components/dashboard/DataTable";
import PageHeader from "@/components/dashboard/PageHeader";
import StatusBadge from "@/components/shared/StatusBadge";
import { useApi } from "@/hooks/useApi";

type Payment = {
  _id: string; cropName: string; amount: number; tranId: string;
  cardType?: string; status: string; createdAt: string;
};

export default function PaymentsPage() {
  const { data, error } = useApi<Payment[]>("/api/payments/my");
  const rows = data?.map((p) => ({
    key: p._id,
    cells: [
      p.cropName, `৳${p.amount}`, p.tranId, p.cardType || "-",
      <StatusBadge key="s" status={p.status.toLowerCase()} />,
      new Date(p.createdAt).toLocaleDateString("en-GB"),
    ],
  }));

    return (
    <div className="space-y-5">
      <PageHeader title="Payment History" note="Every payment you have made" />
      <DataTable head={["Crop", "Amount", "Transaction ID", "Method", "Status", "Date"]}
        rows={rows} error={error} empty="No payments yet." />
    </div>
  );
}