"use client";
import Link from "next/link";
import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="bg-green-50 dark:bg-green-950">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
        className="mx-auto max-w-4xl space-y-6 px-4 py-20 text-center">
        <h1 className="text-4xl font-bold leading-tight md:text-5xl">
          Pre-order This Season&apos;s Harvest, Straight From the Farmer
        </h1>
        <p className="text-lg text-muted-foreground">
          Book mangoes, rice, honey and more before harvest, at a fair price from a source you know.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/batches" className="rounded-lg bg-green-700 px-6 py-3 text-white hover:bg-green-800">
            Browse Harvests
          </Link>
          <Link href="/register" className="rounded-lg border border-green-700 px-6 py-3 hover:bg-green-700 hover:text-white">
            Sell Your Harvest
          </Link>
        </div>
      </motion.div>
    </section>
  );
}