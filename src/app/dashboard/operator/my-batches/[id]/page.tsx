"use client";
import { useParams } from "next/navigation";
import DataTable from "@/components/dashboard/DataTable";
import StatsCards from "@/components/dashboard/StatsCards";
import StatusBadge from "@/components/shared/StatusBadge";
import { useApi } from "@/hooks/useApi";

type Result = {
  batch: { title: string; totalKg: number; availableKg: number };
  revenue: number;
  orders: {
    _id: string; buyerName: string; buyerPhone: string; deliveryDistrict: string; deliveryAddress: string;
    quantityKg: number; totalAmount: number; status: string; paymentStatus: string;
  }[];
};

export default function BatchOrdersPage() {
  const { id } = useParams<{ id: string }>();
  const { data, error } = useApi<Result>(`/api/batches/${id}/orders`);
  const rows = data?.orders.map((o) => ({
    key: o._id,
    cells: [
      o.buyerName, o.buyerPhone, o.deliveryDistrict, o.deliveryAddress,
      `${o.quantityKg} kg`, `৳${o.totalAmount}`,
      <StatusBadge key="s" status={o.status} />,
      <StatusBadge key="p" status={o.paymentStatus} />,
    ],
  }));

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{data?.batch.title ?? "Batch Orders"}</h1>
      {data && (
        <StatsCards items={[
          ["Total Orders", data.orders.filter((o) => o.paymentStatus === "paid").length],
          ["Total Kg Sold", data.batch.totalKg - data.batch.availableKg],
          ["Kg Left", data.batch.availableKg],
          ["Revenue", `৳${data.revenue}`],
        ]} />
      )}
      <DataTable head={["Buyer", "Phone", "District", "Address", "Kg", "Amount", "Status", "Payment"]}
        rows={rows} error={error} empty="No buyers yet." />
    </div>
  );
}