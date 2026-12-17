"use client";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import StatsCards from "@/components/dashboard/StatsCards";
import { useApi } from "@/hooks/useApi";

type Stats = {
  users: number; operators: number; waiting: number; batches: number; revenue: number;
  chart: { category: string; revenue: number }[];
};

export default function AdminPage() {
  const { data, error } = useApi<Stats>("/api/admin/stats");
  if (error) return <p className="text-red-600">{error}</p>;
  if (!data) return <div className="h-64 animate-pulse rounded-xl bg-muted" />;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Overview Analytics</h1>
      <StatsCards items={[
        ["Total Users", data.users],
        ["Total Operators", `${data.operators} (${data.waiting} waiting)`],
        ["Total Batches", data.batches],
        ["Total Revenue", `৳${data.revenue}`],
      ]} />
      <div className="rounded-xl border p-4">
        <h2 className="mb-4 font-semibold">Revenue by crop category</h2>
        {data.chart.length === 0 ? (
          <p className="text-muted-foreground">No sales yet.</p>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data.chart}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="category" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip />
              <Bar dataKey="revenue" fill="#15803d" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}