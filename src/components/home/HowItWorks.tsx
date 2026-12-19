"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  Check,
  CreditCard,
  Search,
  ShoppingBasket,
  Truck,
} from "lucide-react";
import SectionHeading from "./SectionHeading";

const steps = [
  {
    icon: Search,
    title: "Choose a Harvest",
    text: "Browse open batches from verified farmer groups.",
    chip: "Verified farms only",
  },
  {
    icon: ShoppingBasket,
    title: "Pre-order in kg",
    text: "Pick the amount your family needs.",
    chip: "Pay only for what you need",
  },
  {
    icon: CreditCard,
    title: "Pay Securely",
    text: "Pay online through Stripe.",
    chip: "Encrypted checkout",
  },
  {
    icon: Truck,
    title: "Delivered After Harvest",
    text: "Get it fresh once it is picked.",
    chip: "Straight from the farm",
  },
];

export default function HowItWorks() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
      <SectionHeading
        eyebrow="Simple process"
        title="How KrishiHaat Works"
        text="From the farm gate to your door in four easy steps."
      />

      <div className="relative overflow-hidden rounded-[2rem] border border-[#DCE8D9] bg-[#F6F8F1] px-5 py-10 dark:border-white/10 dark:bg-[#101C14] sm:px-8 lg:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-[#DDEBDD]/70 blur-3xl dark:bg-emerald-900/20"
        />

        <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-6">
          {/* connecting line (desktop) */}
          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute top-8 right-[12.5%] left-[12.5%] hidden h-0 origin-left border-t-2 border-dashed border-[#27834C]/40 lg:block"
          />

          {steps.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="relative flex gap-5 lg:flex-col lg:items-center lg:text-center"
            >
              {/* connecting line (mobile) */}
              {i < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute top-16 -bottom-10 left-8 w-px bg-gradient-to-b from-[#27834C]/50 to-transparent lg:hidden"
                />
              )}

              <div className="relative z-10 shrink-0">
                <span className="flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#27834C] to-[#173F2A] text-white shadow-lg shadow-green-900/20 ring-4 ring-[#F6F8F1] dark:ring-[#101C14]">
                  <s.icon size={26} />
                </span>
                <span className="absolute -top-2 -right-2 flex size-6 items-center justify-center rounded-full bg-[#F4B740] text-xs font-bold text-[#173F2A]">
                  {i + 1}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-semibold">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                  {s.text}
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#EAF3E9] px-3 py-1 text-xs font-medium text-[#245C38] dark:bg-white/5 dark:text-[#B5D99B]">
                  <Check size={12} />
                  {s.chip}
                </span>
              </div>
            </motion.li>
          ))}
        </ol>

        <div className="mt-12 text-center">
          <Link
            href="/batches"
            className="group inline-flex items-center gap-2 rounded-full bg-[#1D6038] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-green-900/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#174B2C]"
          >
            Start browsing
            <ArrowRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}