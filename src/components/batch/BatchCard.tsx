"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, BadgeCheck, CalendarDays, MapPin } from "lucide-react";
import type { Batch } from "@/types/batch";
import Image from "next/image";

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  });

export default function BatchCard({ batch: b }: { batch: Batch }) {
  const soldOut = b.availableKg <= 0;
  const low = !soldOut && b.availableKg / b.totalKg <= 0.2;
  const soldPercent = Math.min(
    100,
    Math.round(((b.totalKg - b.availableKg) / b.totalKg) * 100),
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-[var(--kh-shadow-soft)] transition-shadow duration-300 hover:shadow-[var(--kh-shadow-elevated)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">

        <Image
          src={b.image}
          alt={b.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className={`object-cover transition-transform duration-500 group-hover:scale-105 ${soldOut ? "grayscale" : ""}`}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/35 to-transparent" />

        <span className="absolute left-3 top-3 rounded-full bg-black/55 px-3 py-1 text-xs font-medium text-white backdrop-blur">
          {b.cropName}
        </span>
        {soldOut && (
          <span className="absolute right-3 top-3 rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white">
            Sold Out
          </span>
        )}
        {low && (
          <span className="absolute right-3 top-3 rounded-full bg-amber-500 px-3 py-1 text-xs font-semibold text-black">
            Only {b.availableKg} kg left
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
          <BadgeCheck size={14} className="shrink-0 text-emerald" />
          <span className="truncate">{b.farmName}</span>
        </p>

        <h3 className="line-clamp-2 min-h-12 text-base font-semibold leading-6">
          {b.title}
        </h3>

        <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5 truncate">
            <MapPin size={15} className="shrink-0" /> {b.district}
          </span>
          <span className="flex items-center gap-1.5 truncate">
            <CalendarDays size={15} className="shrink-0" />{" "}
            {formatDate(b.harvestDate)}
          </span>
        </div>

        <div>
          <div className="h-2 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-emerald"
              style={{ width: `${soldPercent}%` }}
            />
          </div>
          <p className="mt-1.5 text-xs text-muted-foreground">
            {soldOut
              ? "All kg booked"
              : `${b.availableKg} of ${b.totalKg} kg available`}
          </p>
        </div>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-border pt-4">
          <div>
            <p className="text-2xl font-bold leading-none text-primary">
              ৳{b.pricePerKg}
              <span className="text-sm font-medium text-muted-foreground">
                {" "}
                /kg
              </span>
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Min {b.minOrderKg} kg
            </p>
          </div>
          <Link
            href={`/batches/${b._id}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#1D6038] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#174B2C]"
          >
            View Details
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
