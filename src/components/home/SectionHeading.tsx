"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function SectionHeading({
  eyebrow,
  title,
  text,
  href,
  link,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  href?: string;
  link?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className="mb-10 flex flex-wrap items-end justify-between gap-4"
    >
      <div className="max-w-xl">
        <p className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#27834C] uppercase dark:text-[#A5C96B]">
          <span className="h-px w-6 bg-current" />
          {eyebrow}
        </p>
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
        {text && <p className="mt-3 text-muted-foreground">{text}</p>}
      </div>
      {href && link && (
        <Link
          href={href}
          className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
        >
          {link}
          <ArrowRight
            size={16}
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
      )}
    </motion.div>
  );
}