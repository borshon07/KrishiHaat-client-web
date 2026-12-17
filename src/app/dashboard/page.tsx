"use client";
import StatsCards from "@/components/dashboard/StatsCards";
import { useApi } from "@/hooks/useApi";

export default function UserPage() {
  const { data, error } = useApi<{ orders: number; active: number; kg: number; spent: number }>("/api/user/stats");

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Overview</h1>
      {error ? <p className="text-red-600">{error}</p> : !data ? (
        <div className="h-24 animate-pulse rounded-xl bg-muted" />
      ) : (
        <StatsCards items={[
          ["Total Orders", data.orders], ["Active Orders", data.active],
          ["Total Kg Purchased", data.kg], ["Total Spent", `৳${data.spent}`],
        ]} />
      )}
    </div>
  );
}