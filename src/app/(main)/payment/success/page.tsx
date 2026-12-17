"use client";
import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { api } from "@/lib/api";

type Order = { batchTitle: string; quantityKg: number; totalAmount: number; tranId: string; paymentStatus: string };

function Success() {
  const tranId = useSearchParams().get("tran_id") ?? "";
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api<Order>(`/api/orders/tran/${encodeURIComponent(tranId)}`)
      .then((data) => {
        setOrder(data);
        if (data.paymentStatus === "paid") toast.success("Payment successful", { id: data.tranId });
      })
      .catch((e: Error) => setError(e.message));
  }, [tranId]);

  if (error) return <p className="py-16 text-center text-red-600">{error}</p>;
  if (!order) return <div className="mx-auto my-16 h-48 max-w-md animate-pulse rounded-xl bg-muted" />;

  const title = {
    paid: "Order confirmed",
    refund_pending: "Sold out, refund pending",
  }[order.paymentStatus] ?? "Payment not confirmed";

  return (
    <div className="mx-auto max-w-md space-y-3 px-4 py-16 text-center">
      <h1 className="text-3xl font-bold">{title}</h1>
      {order.paymentStatus === "refund_pending" && (
        <p>The remaining kg was sold before your payment finished. Your money will be refunded.</p>
      )}
      <p className="font-medium">{order.batchTitle}</p>
      <p>{order.quantityKg} kg, ৳{order.totalAmount}</p>
      <p className="break-all text-sm text-muted-foreground">Transaction ID: {order.tranId}</p>
      <Link href="/dashboard/user/orders" className="inline-block rounded-lg bg-green-700 px-5 py-2 text-white">
        My Orders
      </Link>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense>
      <Success />
    </Suspense>
  );
}