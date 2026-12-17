"use client";
import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

function Content({ title }: { title: string }) {
  const batch = useSearchParams().get("batch");
  return (
    <div className="mx-auto max-w-md space-y-4 px-4 py-16 text-center">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="text-muted-foreground">Nothing was charged.</p>
      <Link href={batch ? `/batches/${batch}` : "/batches"}
        className="inline-block rounded-lg bg-green-700 px-5 py-2 text-white">
        Back to batch
      </Link>
    </div>
  );
}

export default function PaymentMessage({ title }: { title: string }) {
  return (
    <Suspense>
      <Content title={title} />
    </Suspense>
  );
}