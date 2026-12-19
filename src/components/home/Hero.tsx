"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react";
import {
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  Leaf,
  MapPin,
  ShieldCheck,
  Sprout,
  Truck,
  Wallet,
} from "lucide-react";

/* ---------- sample content (change the numbers to match your data) ---------- */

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
  { value: 120, suffix: "+", unit: "", label: "Verified farmer groups" },
  { value: 64, suffix: "", unit: "", label: "Districts covered" },
  { value: 18500, suffix: "", unit: "kg", label: "Pre-ordered this season" },
  { value: 0, suffix: "", unit: "", label: "Middlemen in between" },
];
/* ---------- animation variants ---------- */

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const headline: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const word: Variants = {
  hidden: { y: "110%" },
  show: { y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

/* ---------- small helpers ---------- */

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, reduce]);

  const finalText = `${to.toLocaleString("en-US")}${suffix}`;
  const shownText = `${(reduce ? to : n).toLocaleString("en-US")}${suffix}`;

  // An invisible copy of the FINAL value reserves the width, so the layout
  // never changes size while the number counts up (no page jump on phones).
  return (
    <span
      ref={ref}
      className="relative inline-block whitespace-nowrap tabular-nums"
    >
      <span aria-hidden="true" className="invisible">
        {finalText}
      </span>
      <span aria-hidden="true" className="absolute inset-0 text-center">
        {shownText}
      </span>
      <span className="sr-only">{finalText}</span>
    </span>
  );
}

function FloatingChip({
  className,
  duration,
  reverse,
  children,
}: {
  className: string;
  duration: number;
  reverse?: boolean;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      animate={reduce ? undefined : { y: reverse ? [0, 10, 0] : [0, -10, 0] }}
      transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
      className={`absolute z-20 hidden items-center gap-2.5 rounded-2xl border border-white/80 bg-white/90 px-3.5 py-2.5 text-left shadow-xl shadow-green-950/10 backdrop-blur-xl dark:border-white/10 dark:bg-[#1B2B20]/90 sm:flex ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* ---------- the live harvest card (right side) ---------- */

function HarvestCard() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), {
    stiffness: 160,
    damping: 16,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), {
    stiffness: 160,
    damping: 16,
  });

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }

  function onLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.25 }}
      className="relative mx-auto w-full max-w-md lg:max-w-lg"
    >
      {/* soft backdrop + rings */}
      <div
        aria-hidden="true"
        className="absolute inset-x-2 inset-y-6 -z-10 rounded-[2.75rem] bg-gradient-to-br from-[#DDEBDD] via-[#F1EFD6] to-[#F8E3B5] dark:from-[#143222] dark:via-[#16281C] dark:to-[#2A2412]"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -z-10 size-[125%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#1D6038]/10 dark:border-white/5"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -z-10 size-[155%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#1D6038]/[0.06] dark:border-white/[0.03]"
      />

      <FloatingChip className="top-8 -left-4 lg:-left-10" duration={4.2}>
        <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
          <Wallet size={18} />
        </span>
        <span>
          <span className="block text-[11px] text-gray-500 dark:text-gray-400">
            Pay now
          </span>
          <span className="block text-sm font-bold text-[#173F2A] dark:text-white">
            Farmer paid before harvest
          </span>
        </span>
      </FloatingChip>

      <FloatingChip
        className="-right-3 bottom-16 lg:-right-8"
        duration={4.8}
        reverse
      >
        <span className="flex size-9 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
          <Truck size={18} />
        </span>
        <span>
          <span className="block text-[11px] text-gray-500 dark:text-gray-400">
            After harvest
          </span>
          <span className="block text-sm font-bold text-[#173F2A] dark:text-white">
            Delivered to your door
          </span>
        </span>
      </FloatingChip>

      {/* tilt card */}
      <motion.div
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX, rotateY, transformPerspective: 1000 }}
        className="relative rounded-[1.75rem] border border-white/80 bg-white p-3 shadow-2xl shadow-green-950/10 dark:border-white/10 dark:bg-[#16231A]"
      >
        <div className="relative flex h-44 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-amber-200 via-orange-200 to-lime-200 dark:from-amber-500/25 dark:via-orange-500/15 dark:to-lime-500/20">
          <div
            aria-hidden="true"
            className="absolute -bottom-10 size-44 rounded-full bg-white/40 blur-2xl dark:bg-amber-300/10"
          />
          <motion.span
            aria-hidden="true"
            animate={
              reduce ? undefined : { y: [0, -8, 0], rotate: [-4, 4, -4] }
            }
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative text-8xl drop-shadow-lg"
          >
            🥭
          </motion.span>

          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 backdrop-blur dark:bg-black/40 dark:text-emerald-300">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            Open for pre-order
          </span>
          <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/85 px-2.5 py-1 text-[11px] font-semibold text-[#173F2A] backdrop-blur dark:bg-black/40 dark:text-white">
            <MapPin size={12} />
            Rajshahi
          </span>
        </div>

        <div className="space-y-4 p-4 text-left">
          <div>
            <h3 className="text-lg leading-snug font-bold text-[#173F2A] dark:text-white">
              Himsagar Mango, early harvest
            </h3>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-[#657568] dark:text-[#B3C1B5]">
              <BadgeCheck
                size={15}
                className="text-[#27834C] dark:text-[#A5C96B]"
              />
              Barind Mango Growers
            </p>
          </div>

          <div className="flex items-end justify-between">
            <p className="text-3xl font-bold tracking-tight text-[#1D6038] dark:text-[#A5C96B]">
              ৳120
              <span className="text-sm font-medium text-[#657568] dark:text-[#B3C1B5]">
                {" "}
                / kg
              </span>
            </p>
            <p className="rounded-lg bg-[#EEF3EA] px-2.5 py-1 text-xs font-medium text-[#245C38] dark:bg-white/5 dark:text-[#B5D99B]">
              Min 5 kg
            </p>
          </div>

          <div>
            <div className="mb-1.5 flex justify-between text-xs">
              <span className="font-medium text-[#173F2A] dark:text-white">
                1,340 kg pre-ordered
              </span>
              <span className="text-[#657568] dark:text-[#B3C1B5]">
                660 kg left
              </span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-[#E5ECE1] dark:bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "67%" }}
                transition={{ duration: 1.4, delay: 0.9, ease: "easeOut" }}
                className="h-full rounded-full bg-gradient-to-r from-[#27834C] to-[#E0A82E]"
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-dashed border-[#D5E3D3] pt-4 dark:border-white/10">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8A5A12] dark:text-amber-300">
              <CalendarClock size={15} />
              Harvest in 12 days
            </span>
            <Link
              href="/batches"
              className="group inline-flex items-center gap-1.5 rounded-full bg-[#1D6038] px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-[#174B2C]"
            >
              Pre-order
              <ArrowRight
                size={14}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ---------- main hero ---------- */

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#FAF9F4] text-[#173F2A] dark:bg-background dark:text-[#F4F0E8]">
      {/* background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#DDEBDD]/70 blur-3xl dark:bg-emerald-900/25" />
        <div className="absolute top-1/3 -right-32 h-[28rem] w-[28rem] rounded-full bg-[#F6E7BE]/60 blur-3xl dark:bg-amber-900/10" />
        <div className="absolute inset-0 opacity-[0.05] [background-image:linear-gradient(#173F2A_1px,transparent_1px),linear-gradient(90deg,#173F2A_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)] dark:opacity-[0.07] dark:[background-image:linear-gradient(#A5C96B_1px,transparent_1px),linear-gradient(90deg,#A5C96B_1px,transparent_1px)]" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 pt-14 pb-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-8 lg:pt-24 lg:pb-20">
        {/* copy */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="text-center lg:text-left"
        >
          <motion.div
            variants={fadeUp}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#D5E3D3] bg-white/70 px-4 py-2 text-xs font-semibold tracking-wide text-[#267344] shadow-sm backdrop-blur-xl dark:border-emerald-900/60 dark:bg-white/[0.04] dark:text-[#A5D6A7] sm:text-sm"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            Mango season pre-orders are open
          </motion.div>

          <motion.h1
            variants={headline}
            className="text-4xl leading-[1.1] font-bold tracking-tight sm:text-5xl lg:text-[3.6rem] xl:text-[4rem]"
          >
            {["Pre-order", "This", "Season’s", "Harvest,"].map((w) => (
              <span
                key={w}
                className="mr-[0.25em] inline-block overflow-hidden pb-[0.12em] align-bottom"
              >
                <motion.span variants={word} className="inline-block">
                  {w}
                </motion.span>
              </span>
            ))}
            <motion.span variants={fadeUp} className="mt-1 block">
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-[#1D6038] via-[#27834C] to-[#B8860B] bg-clip-text text-transparent dark:from-[#A5C96B] dark:via-[#C5D86D] dark:to-[#F4B740]">
                  Straight From the Farmer.
                </span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 12"
                  preserveAspectRatio="none"
                  fill="none"
                  className="absolute -bottom-2 left-0 h-2.5 w-full"
                >
                  <motion.path
                    d="M2 8C70 2 160 2 298 7"
                    stroke="#F4B740"
                    strokeWidth="4"
                    strokeLinecap="round"
                    variants={{
                      hidden: { pathLength: 0 },
                      show: {
                        pathLength: 1,
                        transition: { duration: 0.9, delay: 0.7 },
                      },
                    }}
                  />
                </svg>
              </span>
            </motion.span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-7 max-w-xl text-base leading-8 text-[#657568] dark:text-[#B3C1B5] sm:text-lg lg:mx-0"
          >
            Book fresh mangoes, rice, honey and more before harvest. Support
            local farmers, enjoy fair prices, and know exactly where your food
            comes from.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row lg:justify-start"
          >
            <Link
              href="/batches"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#1D6038] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-green-900/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#174B2C] hover:shadow-xl hover:shadow-green-900/20"
            >
              Browse Harvests
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#B9CFBB] bg-white/60 px-7 py-3.5 text-sm font-semibold text-[#245C38] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#27834C] hover:bg-[#EAF3E9] dark:border-white/15 dark:bg-white/[0.04] dark:text-[#D8E9D8] dark:hover:bg-white/10"
            >
              <Leaf size={17} />
              Sell Your Harvest
            </Link>
          </motion.div>

          <motion.ul
            variants={fadeUp}
            className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-[#657568] dark:text-[#B3C1B5] lg:justify-start"
          >
            {[
              { icon: Sprout, text: "Direct from farmers" },
              { icon: ShieldCheck, text: "Verified operators" },
              { icon: Wallet, text: "Fair, transparent pricing" },
            ].map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2">
                <Icon
                  size={17}
                  className="text-[#27834C] dark:text-[#A5C96B]"
                />
                {text}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* visual */}
        <HarvestCard />
      </div>

      {/* stats strip */}
      <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <motion.dl
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 divide-x divide-y divide-[#DCE8D9] overflow-hidden rounded-3xl border border-[#DCE8D9] bg-white/70 backdrop-blur-xl dark:divide-white/10 dark:border-white/10 dark:bg-white/[0.04] lg:grid-cols-4 lg:divide-y-0"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col px-3 py-6 text-center sm:px-5 sm:py-7"
            >
              <dt className="order-2 mt-1 text-xs text-[#657568] dark:text-[#B3C1B5] sm:text-sm">
                {s.label}
              </dt>
              <dd className="text-[1.75rem] leading-none font-bold tracking-tight whitespace-nowrap text-[#1D6038] dark:text-[#A5C96B] sm:text-4xl">
                <CountUp to={s.value} suffix={s.suffix} />
                {s.unit && (
                  <span className="ml-1 text-base font-semibold sm:text-xl">
                    {s.unit}
                  </span>
                )}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* crop ribbon: pure CSS loop. Two identical groups, each item has its own
          right padding (no flex gap), so shifting by -50% repeats seamlessly. */}
      <div className="border-y border-[#DCE8D9] bg-[#173F2A] py-3.5 dark:border-white/10 dark:bg-[#0F1D14]">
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
                {crops.map((c) => (
                  <li
                    key={c}
                    className="flex items-center pr-10 text-sm font-medium whitespace-nowrap text-[#E4EFE0]"
                  >
                    {c}
                    <span aria-hidden="true" className="ml-10 text-[#A5C96B]">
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
