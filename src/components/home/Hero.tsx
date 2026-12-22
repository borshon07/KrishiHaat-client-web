
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from "motion/react";
import {
  ArrowRight,
  Leaf,
  ShieldCheck,
  Sprout,
  Wallet,
} from "lucide-react";

/* ---------- sample content ---------- */

const crops = [
  "🥭 Himsagar Mango",
  "🍒 Bombai Lychee",
  "🌾 Chinigura Rice",
  "🍯 Sundarbans Honey",
  "🐟 Padma Hilsa",
  "🥔 Red Potato",
  "🌶️ Bogura Green Chilli",
  "🥭 Amrapali Mango",
];

const stats = [
  { value: 6, suffix: "", unit: "", label: "Crop categories" },
  { value: 64, suffix: "", unit: "", label: "Districts you can deliver to" },
  { value: 0, suffix: "", unit: "", label: "Middlemen in between" },
  { value: 100, suffix: "%", unit: "", label: "Totals calculated on our server" },
];

/* ---------- animation variants ---------- */

const stagger: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

/* ---------- count up ---------- */

function CountUp({
  to,
  suffix = "",
}: {
  to: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;

    if (reduce) {
      requestAnimationFrame(() => setN(to));
      return;
    }

    const controls = animate(0, to, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => setN(Math.round(v)),
    });

    return () => controls.stop();
  }, [inView, to, reduce]);

  const finalText = `${to.toLocaleString("en-US")}${suffix}`;
  const shownText = `${n.toLocaleString("en-US")}${suffix}`;

  return (
    <span
      ref={ref}
      className="relative inline-block whitespace-nowrap tabular-nums"
    >
      <span aria-hidden="true" className="invisible">
        {finalText}
      </span>

      <span
        aria-hidden="true"
        className="absolute inset-0 text-center"
      >
        {shownText}
      </span>

      <span className="sr-only">{finalText}</span>
    </span>
  );
}

/* ---------- trust indicators ---------- */

const trustItems = [
  { icon: Sprout, text: "Direct from farmers" },
  { icon: ShieldCheck, text: "Verified operators" },
  { icon: Wallet, text: "Fair, transparent pricing" },
];

/* ---------- main hero ---------- */

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-[#173F2A]"
    >
      {/* Background image */}

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[#173F2A] bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/krishihaat-hero.jpg')",
        }}
      />

      {/* Gradient overlay */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[#07180E]/95 via-[#10291A]/55 to-[#10291A]/20"
      />

      {/* Additional left-side overlay */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#0B2115]/65 via-[#10291A]/25 to-transparent"
      />

      {/* Subtle bottom vignette */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-[#07180E]/50 to-transparent"
      />

      {/* Hero content */}

      <div className="mx-auto flex min-h-[680px] max-w-7xl items-end px-5 pt-32 pb-20 sm:min-h-[720px] sm:px-8 sm:pb-24 lg:min-h-[calc(100svh-4.5rem)] lg:px-10 lg:pb-28">
        <motion.div
          variants={stagger}
          initial={reduce ? false : "hidden"}
          animate="show"
          className="w-full max-w-4xl text-left"
        >
          {/* Availability badge */}

          <motion.div
            variants={fadeUp}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-semibold tracking-wide text-white shadow-lg backdrop-blur-xl sm:text-sm"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#A5C96B] opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-[#A5C96B]" />
            </span>

            Mango season pre-orders are open
          </motion.div>

          {/* Main heading */}

          <motion.h1
            id="hero-heading"
            variants={fadeUp}
            className="max-w-4xl text-4xl leading-[1.08] font-bold tracking-[-0.045em] text-white sm:text-5xl md:text-6xl xl:text-7xl"
          >
            Pre-order This Season’s
            <br className="hidden sm:block" />

            {" "}Harvest, Straight From

            <span className="mt-1 block text-[#C5DF8B]">
              the Farmer.
            </span>
          </motion.h1>

          {/* Description */}

          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-2xl text-sm leading-7 font-normal text-white/85 sm:text-base sm:leading-8 lg:text-lg"
          >
            Book fresh mangoes, rice, honey and more before harvest.
            Support local farmers, enjoy fair prices, and know exactly
            where your food comes from.
          </motion.p>

          {/* CTA buttons */}

          <motion.div
            variants={fadeUp}
            className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
          >
            <Link
              href="/batches"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#A5C96B] px-8 py-4 text-sm font-bold text-[#173F2A] shadow-xl shadow-black/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#B9D982] hover:shadow-2xl"
            >
              Browse Harvests

              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/register"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/45 bg-white/10 px-8 py-4 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white/20"
            >
              <Leaf size={17} />

              Sell Your Harvest
            </Link>
          </motion.div>

          {/* Trust indicators */}

          <motion.ul
            variants={fadeUp}
            className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4 text-xs font-medium text-white/80 sm:text-sm"
          >
            {trustItems.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2">
                <Icon
                  size={17}
                  className="shrink-0 text-[#C5DF8B]"
                />

                {text}
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </div>

      {/* Statistics */}

      <div className="mx-auto max-w-7xl px-4 pt-2 pb-12 sm:px-6 lg:px-10 lg:pb-14">
        <motion.dl
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduce ? 0 : 0.6 }}
          className="grid grid-cols-2 divide-x divide-y divide-white/15 overflow-hidden rounded-3xl border border-white/15 bg-[#10291A]/75 shadow-2xl shadow-black/10 backdrop-blur-xl lg:grid-cols-4 lg:divide-y-0"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col px-3 py-6 text-center sm:px-5 sm:py-8"
            >
              <dt className="order-2 mt-2 text-xs text-white/65 sm:text-sm">
                {s.label}
              </dt>

              <dd className="text-[1.75rem] leading-none font-bold tracking-tight whitespace-nowrap text-[#C5DF8B] sm:text-4xl">
                <CountUp to={s.value} suffix={s.suffix} />

                {s.unit && (
                  <span className="ml-1 text-base font-semibold text-white/80 sm:text-xl">
                    {s.unit}
                  </span>
                )}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* Animated crop ribbon */}

      <div className="border-y border-white/10 bg-[#10291A] py-3.5">
        <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] motion-reduce:[mask-image:none]">
          <div className="kh-marquee flex w-max motion-reduce:w-full motion-reduce:justify-center">
            {[0, 1].map((group) => (
              <ul
                key={group}
                aria-hidden={group === 1}
                className={`flex shrink-0 items-center motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-2 ${
                  group === 1 ? "motion-reduce:hidden" : ""
                }`}
              >
                {crops.map((crop) => (
                  <li
                    key={crop}
                    className="flex items-center pr-10 text-sm font-medium whitespace-nowrap text-white/85"
                  >
                    {crop}

                    <span
                      aria-hidden="true"
                      className="ml-10 text-[#C5DF8B]"
                    >
                      ✦
                    </span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
