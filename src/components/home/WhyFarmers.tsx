"use client";

import { motion } from "motion/react";
import { MapPin, ShieldCheck, Wallet } from "lucide-react";
import SectionHeading from "./SectionHeading";

const reasons = [
  {
    icon: Wallet,
    title: "Fair price",
    text: "Fewer middlemen, so farmers earn more and you pay fairly.",
  },
  {
    icon: MapPin,
    title: "Traceable",
    text: "You know the district, farm and harvest date before you pay.",
  },
  {
    icon: ShieldCheck,
    title: "Verified farmers",
    text: "Every farmer group is checked by our admin before selling.",
  },
];

type Segment = { label: string; pct: number; color: string };

const traditional: Segment[] = [
  { label: "Farmer", pct: 35, color: "bg-amber-400 text-[#3B2A05]" },
  { label: "Middlemen", pct: 45, color: "bg-rose-400 text-[#4A0F1B]" },
  { label: "Transport & fees", pct: 20, color: "bg-slate-400 text-slate-900" },
];

const direct: Segment[] = [
  { label: "Farmer", pct: 80, color: "bg-lime-400 text-[#1C3A0B]" },
  { label: "Delivery", pct: 12, color: "bg-sky-400 text-[#082F49]" },
  { label: "Platform", pct: 8, color: "bg-slate-400 text-slate-900" },
];

function SplitBar({
  title,
  segments,
  delay,
}: {
  title: string;
  segments: Segment[];
  delay: number;
}) {
  return (
    <div>
      <p className="mb-2 text-sm font-medium text-white/80">{title}</p>
      <div className="flex h-11 overflow-hidden rounded-xl bg-white/10">
        {segments.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ width: 0 }}
            whileInView={{ width: `${s.pct}%` }}
            viewport={{ once: true }}
            transition={{
              duration: 1,
              delay: delay + i * 0.15,
              ease: "easeOut",
            }}
            className={`flex items-center justify-center overflow-hidden text-xs font-bold ${s.color}`}
          >
            ৳{s.pct}
          </motion.div>
        ))}
      </div>
      <ul className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-white/70">
        {segments.map((s) => (
          <li key={s.label} className="flex items-center gap-1.5">
            <span className={`size-2 rounded-full ${s.color.split(" ")[0]}`} />
            {s.label}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function WhyFarmers() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
      <SectionHeading
        eyebrow="Our promise"
        title="Why Buy From Farmers"
        text="Cut out the chain in the middle and everyone wins."
      />

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        {/* price split */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6 }}
          className="relative isolate overflow-hidden rounded-3xl bg-[#173F2A] p-7 text-white sm:p-9"
        >
          <div
            aria-hidden="true"
            className="absolute -top-20 -right-20 -z-10 size-72 rounded-full bg-emerald-400/20 blur-3xl"
          />
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-2xl font-bold tracking-tight">
                Where every ৳100 goes
              </h3>
              <p className="mt-1 text-sm text-white/65">
                What the farmer keeps, before and after.
              </p>
            </div>
            <span className="rounded-full border border-white/20 px-3 py-1 text-[11px] font-medium text-white/70">
              Illustrative example
            </span>
          </div>

          <div className="mt-8 space-y-7">
            <SplitBar
              title="Traditional market"
              segments={traditional}
              delay={0.2}
            />
            <SplitBar title="With KrishiHaat" segments={direct} delay={0.6} />
          </div>

          <p className="mt-8 rounded-2xl bg-white/10 px-4 py-3 text-sm leading-6 text-white/85">
            In this example the farmer keeps{" "}
            <span className="font-bold text-lime-300">more than double</span>{" "}
            what a middleman chain leaves them, and you still pay a fair price.
          </p>
        </motion.div>

        {/* reasons */}
        <div className="grid gap-4">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="group flex gap-4 rounded-3xl border border-border bg-card p-6 shadow-[var(--kh-shadow-soft)] transition-all duration-300 hover:-translate-y-1 hover:border-[#27834C]"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#EAF3E9] text-[#27834C] transition-colors duration-300 group-hover:bg-[#1D6038] group-hover:text-white dark:bg-white/5 dark:text-[#A5C96B]">
                <r.icon size={22} />
              </span>
              <div>
                <h3 className="font-semibold">{r.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                  {r.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
