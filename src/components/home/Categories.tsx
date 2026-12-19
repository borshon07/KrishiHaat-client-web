"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  Apple,
  ArrowUpRight,
  Carrot,
  Droplet,
  Fish,
  Flame,
  Wheat,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "./SectionHeading";

type Category = {
  label: string;
  icon: LucideIcon;
  emoji: string;
  blurb: string;
  tint: string;
  span: string;
  big?: boolean;
};

const categories: Category[] = [
  {
    label: "Fruit",
    icon: Apple,
    emoji: "🥭",
    blurb: "Mango, lychee and more, booked before they ripen.",
    tint: "from-amber-100 to-orange-200 dark:from-amber-500/20 dark:to-orange-500/10",
    span: "col-span-2 lg:row-span-2",
    big: true,
  },
  {
    label: "Vegetable",
    icon: Carrot,
    emoji: "🥔",
    blurb: "Potato, chilli, greens",
    tint: "from-lime-100 to-emerald-200 dark:from-lime-500/15 dark:to-emerald-500/10",
    span: "",
  },
  {
    label: "Rice & Grain",
    icon: Wheat,
    emoji: "🌾",
    blurb: "Aromatic Chinigura",
    tint: "from-stone-100 to-yellow-200 dark:from-yellow-500/15 dark:to-stone-500/10",
    span: "",
  },
  {
    label: "Fish",
    icon: Fish,
    emoji: "🐟",
    blurb: "River hilsa and fresh catch from local waters",
    tint: "from-sky-100 to-cyan-200 dark:from-sky-500/20 dark:to-cyan-500/10",
    span: "col-span-2",
  },
  {
    label: "Honey & Dairy",
    icon: Droplet,
    emoji: "🍯",
    blurb: "Sundarbans honey, farm ghee and milk",
    tint: "from-yellow-100 to-amber-300 dark:from-amber-400/20 dark:to-yellow-500/10",
    span: "col-span-2",
  },
  {
    label: "Spice",
    icon: Flame,
    emoji: "🌶️",
    blurb: "Chilli, turmeric and cumin",
    tint: "from-rose-100 to-red-200 dark:from-rose-500/20 dark:to-red-500/10",
    span: "col-span-2",
  },
];

export default function Categories() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
      <SectionHeading
        eyebrow="Browse"
        title="Shop by category"
        text="Pick what is in season and see who is growing it."
        href="/batches"
        link="All harvests"
      />

      <div className="grid grid-cols-2 gap-4 lg:auto-rows-[11rem] lg:grid-cols-4">
        {categories.map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: i * 0.07 }}
            className={c.span}
          >
            <Link
              href={`/batches?category=${encodeURIComponent(c.label)}`}
              className={`group relative flex h-full min-h-40 flex-col justify-between overflow-hidden rounded-3xl border border-black/5 bg-gradient-to-br p-5 text-[#173F2A] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:text-white ${c.tint}`}
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute -right-2 -bottom-3 leading-none select-none transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${
                  c.big ? "text-[7rem] lg:text-[12rem]" : "text-[5.5rem]"
                }`}
              >
                {c.emoji}
              </span>

              <div className="relative flex items-start justify-between">
                <span className="flex size-10 items-center justify-center rounded-xl bg-white/70 backdrop-blur dark:bg-black/25">
                  <c.icon size={20} />
                </span>
                <span className="flex size-8 items-center justify-center rounded-full bg-white/70 transition-all duration-300 group-hover:bg-[#173F2A] group-hover:text-white dark:bg-black/25 dark:group-hover:bg-white dark:group-hover:text-[#173F2A]">
                  <ArrowUpRight size={16} />
                </span>
              </div>

              <div className="relative max-w-[68%]">
                {c.big && (
                  <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white/70 px-2.5 py-1 text-[11px] font-semibold backdrop-blur dark:bg-black/25">
                    <span className="size-1.5 rounded-full bg-emerald-500" />
                    In season now
                  </span>
                )}
                <h3 className={c.big ? "text-2xl font-bold" : "text-lg font-bold"}>
                  {c.label}
                </h3>
                <p className="mt-1 text-sm leading-5 text-[#173F2A]/70 dark:text-white/70">
                  {c.blurb}
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}