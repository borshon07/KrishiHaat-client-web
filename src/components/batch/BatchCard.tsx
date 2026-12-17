"use client";
import Link from "next/link";
import { motion } from "motion/react";
import type { Batch } from "@/types/batch";

export default function BatchCard({ batch: b }: { batch: Batch }) {
  return (
    <motion.article initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} whileHover={{ y: -4 }}
      className="flex h-full flex-col overflow-hidden rounded-xl border bg-background">
      <div className="relative aspect-[4/3]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={b.image} alt={b.title} className="h-full w-full object-cover" />
        {b.availableKg === 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-red-600 px-3 py-1 text-xs text-white">Sold Out</span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="line-clamp-2 min-h-12 font-semibold">{b.title}</h3>
        <p className="truncate text-sm text-muted-foreground">{b.cropName}, {b.district}</p>
        <p className="truncate text-sm">{b.farmName}</p>
        <p className="text-sm">Harvest: {new Date(b.harvestDate).toLocaleDateString("en-GB")}</p>
        <div className="flex justify-between text-sm">
          <span className="font-bold text-green-700 dark:text-green-400">৳{b.pricePerKg}/kg</span>
          <span>{b.availableKg} kg left</span>
        </div>
        <Link href={`/batches/${b._id}`}
          className="mt-auto rounded-lg bg-green-700 py-2 text-center text-sm text-white hover:bg-green-800">
          View Details
        </Link>
      </div>
    </motion.article>
  );
}