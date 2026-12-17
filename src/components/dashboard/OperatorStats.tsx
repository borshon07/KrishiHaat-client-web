"use client";
import StatsCards from "./StatsCards";
import { useApi } from "@/hooks/useApi";

export default function OperatorStats() {
  const { data, error } = useApi<{ batches: number; open: number; kg: number; revenue: number }>("/api/operator/stats");
  if (error) return <p className="text-red-600">{error}</p>;
  if (!data) return <div className="h-24 animate-pulse rounded-xl bg-muted" />;
  return (
    <StatsCards items={[
      ["Total Batches", data.batches], ["Open Batches", data.open],
      ["Total Kg Sold", data.kg], ["Total Revenue", `৳${data.revenue}`],
    ]} />
  );
}