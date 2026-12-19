
"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  Leaf,
  ShieldCheck,
  Sprout,
  Truck,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#FAF9F4] text-[#173F2A] dark:bg-background dark:text-[#F4F0E8]">
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#DDEBDD]/60 blur-3xl dark:bg-emerald-900/20" />
        <div className="absolute -right-32 top-40 h-96 w-96 rounded-full bg-[#E9EFD9]/70 blur-3xl dark:bg-lime-900/10" />

        <div className="absolute inset-0 opacity-[0.035] [background-image:radial-gradient(#173F2A_1px,transparent_1px)] [background-size:24px_24px] dark:opacity-[0.06]" />
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-center px-4 pb-16 pt-20 text-center sm:px-6 sm:pb-20 sm:pt-24 lg:px-8 lg:pt-28">

        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#D5E3D3] bg-white/70 px-4 py-2 text-xs font-semibold tracking-wide text-[#267344] shadow-sm backdrop-blur-xl dark:border-emerald-900/60 dark:bg-white/[0.04] dark:text-[#A5D6A7] sm:text-sm"
        >
          <Sprout size={16} />
          FARM TO HOME · FRESH FROM THE SOURCE
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="max-w-4xl text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl md:text-6xl lg:text-[68px]"
        >
          Pre-order This Season&apos;s Harvest,
          <span className="mt-2 block text-[#27834C] dark:text-[#A5C96B]">
            Straight From the Farmer.
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 max-w-2xl text-base leading-8 text-[#657568] dark:text-[#B3C1B5] sm:text-lg"
        >
          Book fresh mangoes, rice, honey and more before harvest.
          Support local farmers, enjoy fair prices, and know exactly
          where your food comes from.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row"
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

        {/* Custom Farm Illustration */}
        <motion.div
          initial={{ opacity: 0, y: 35, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="relative mt-16 w-full max-w-4xl sm:mt-20"
        >
          {/* Floating left card */}
          <motion.div
            animate={{ y: [0, -9, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-0 top-[18%] z-10 hidden rounded-2xl border border-white/70 bg-white/80 p-4 text-left shadow-xl shadow-green-950/5 backdrop-blur-xl dark:border-white/10 dark:bg-[#1B2B20]/85 sm:block"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-2xl dark:bg-orange-500/10">
                🥭
              </span>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Seasonal harvest
                </p>
                <p className="text-sm font-bold text-[#173F2A] dark:text-white">
                  Fresh Mangoes
                </p>
              </div>
            </div>
          </motion.div>

          {/* Floating right card */}
          <motion.div
            animate={{ y: [0, 9, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-0 top-[35%] z-10 hidden rounded-2xl border border-white/70 bg-white/80 p-4 text-left shadow-xl shadow-green-950/5 backdrop-blur-xl dark:border-white/10 dark:bg-[#1B2B20]/85 sm:block"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-2xl dark:bg-green-500/10">
                🌾
              </span>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Direct from farms
                </p>
                <p className="text-sm font-bold text-[#173F2A] dark:text-white">
                  Quality Grains
                </p>
              </div>
            </div>
          </motion.div>

          {/* Illustration */}
          <div className="relative mx-auto max-w-3xl overflow-hidden rounded-[2rem] border border-[#DCE8D9] bg-gradient-to-b from-[#EAF3E6] to-[#F7F5E9] px-3 pt-5 shadow-[0_25px_80px_rgba(29,96,56,0.10)] dark:border-emerald-900/50 dark:from-[#1B3022] dark:to-[#18251C] sm:rounded-[2.5rem] sm:px-8 sm:pt-8">
            <svg
              viewBox="0 0 800 380"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full"
              role="img"
              aria-label="Illustration of a peaceful farm with green fields, crops, a farmer and fresh produce"
            >
              <defs>
                <linearGradient id="farmSky" x1="400" y1="0" x2="400" y2="300" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#D8EBCF" />
                  <stop offset="1" stopColor="#F1F2D9" />
                </linearGradient>
                <linearGradient id="farmField" x1="400" y1="190" x2="400" y2="380" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#8DBB72" />
                  <stop offset="1" stopColor="#397B48" />
                </linearGradient>
              </defs>

              {/* Sky */}
              <rect width="800" height="380" rx="24" fill="url(#farmSky)" />

              {/* Sun */}
              <circle cx="630" cy="85" r="43" fill="#F4C96B" opacity=".9" />
              <circle cx="630" cy="85" r="58" fill="#F4C96B" opacity=".16" />

              {/* Clouds */}
              <path d="M105 95C105 78 119 65 137 65C147 42 180 43 190 66C210 64 222 79 222 95H105Z" fill="white" opacity=".75" />
              <path d="M480 53C480 43 489 35 500 35C507 21 527 22 533 36C546 35 555 43 555 53H480Z" fill="white" opacity=".65" />

              {/* Distant hills */}
              <path d="M0 220C110 150 195 163 290 211C383 259 462 157 560 183C656 207 720 162 800 194V380H0V220Z" fill="#B1CE91" />
              <path d="M0 253C115 197 220 207 325 245C448 290 536 195 650 223C715 239 764 220 800 231V380H0V253Z" fill="#83B779" />

              {/* Fields */}
              <path d="M0 290C150 236 264 267 400 288C550 312 665 250 800 271V380H0V290Z" fill="url(#farmField)" />

              {/* Field lines */}
              <path d="M80 380C180 316 265 302 400 290" stroke="#D6E7A8" strokeWidth="4" opacity=".55" />
              <path d="M220 380C285 325 340 306 400 290" stroke="#D6E7A8" strokeWidth="4" opacity=".55" />
              <path d="M720 380C620 316 535 302 400 290" stroke="#D6E7A8" strokeWidth="4" opacity=".55" />
              <path d="M580 380C515 325 460 306 400 290" stroke="#D6E7A8" strokeWidth="4" opacity=".55" />

              {/* Farmhouse */}
              <rect x="336" y="174" width="104" height="80" rx="4" fill="#F6E9C9" />
              <path d="M320 181L388 128L456 181H320Z" fill="#A45D39" />
              <path d="M351 205H380V254H351V205Z" fill="#6C9A69" />
              <path d="M398 199H427V226H398V199Z" fill="#9BC5D0" />
              <path d="M412 199V226M398 212H427" stroke="#F6E9C9" strokeWidth="3" />
              <path d="M351 205V254" stroke="#D7B98B" strokeWidth="2" />

              {/* Tree left */}
              <path d="M150 260V185" stroke="#795234" strokeWidth="12" strokeLinecap="round" />
              <circle cx="150" cy="162" r="36" fill="#47834D" />
              <circle cx="125" cy="183" r="26" fill="#5C9A58" />
              <circle cx="175" cy="185" r="27" fill="#6BA45E" />
              <circle cx="143" cy="149" r="9" fill="#E6B94E" />
              <circle cx="169" cy="174" r="8" fill="#E6B94E" />

              {/* Tree right */}
              <path d="M680 260V185" stroke="#795234" strokeWidth="12" strokeLinecap="round" />
              <circle cx="680" cy="162" r="36" fill="#47834D" />
              <circle cx="655" cy="183" r="26" fill="#5C9A58" />
              <circle cx="705" cy="185" r="27" fill="#6BA45E" />
              <circle cx="666" cy="149" r="8" fill="#E6B94E" />
              <circle cx="697" cy="174" r="9" fill="#E6B94E" />

              {/* Crop rows */}
              {Array.from({ length: 7 }).map((_, i) => (
                <g key={i} transform={`translate(${55 + i * 105} 0)`}>
                  <path d="M0 316V290" stroke="#285F36" strokeWidth="4" strokeLinecap="round" />
                  <path d="M0 304C-20 284 -26 294 -18 305C-10 315 -3 311 0 304Z" fill="#D2E59A" />
                  <path d="M0 300C18 281 27 290 19 302C12 312 5 308 0 300Z" fill="#B6D879" />
                </g>
              ))}

              {/* Foreground harvest basket */}
              <ellipse cx="400" cy="345" rx="102" ry="17" fill="#254D32" opacity=".2" />
              <path d="M325 281H475L456 352H344L325 281Z" fill="#B77B42" />
              <path d="M325 281H475L456 352H344L325 281Z" stroke="#8E5B32" strokeWidth="4" />
              <path d="M343 298H460M338 315H465M342 333H459" stroke="#E8B77B" strokeWidth="5" />
              <path d="M350 281C355 245 445 245 450 281" stroke="#8E5B32" strokeWidth="9" strokeLinecap="round" />

              {/* Fruits in basket */}
              <circle cx="365" cy="270" r="22" fill="#E9A52D" />
              <path d="M365 249C363 241 370 237 377 240" stroke="#477A3C" strokeWidth="5" strokeLinecap="round" />
              <circle cx="400" cy="263" r="24" fill="#D95D3C" />
              <path d="M400 240C402 232 410 232 415 237" stroke="#477A3C" strokeWidth="5" strokeLinecap="round" />
              <circle cx="435" cy="271" r="21" fill="#7EAF46" />
              <path d="M435 250C437 242 444 241 449 246" stroke="#477A3C" strokeWidth="5" strokeLinecap="round" />

              {/* Decorative leaves */}
              <path d="M275 284C240 253 245 235 265 245C280 252 280 269 275 284Z" fill="#4E9652" />
              <path d="M525 284C560 253 555 235 535 245C520 252 520 269 525 284Z" fill="#4E9652" />
            </svg>

            {/* Illustration caption */}
            <div className="relative z-10 -mt-1 pb-5 text-center sm:pb-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-xs font-semibold text-[#39734A] shadow-sm backdrop-blur dark:bg-[#0D1B12]/70 dark:text-[#B5D99B]">
                <Leaf size={14} />
                Growing trust, one harvest at a time
              </span>
            </div>
          </div>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm text-[#657568] dark:text-[#B3C1B5]"
        >
          <div className="flex items-center gap-2">
            <Sprout size={17} className="text-[#27834C] dark:text-[#A5C96B]" />
            <span>Direct from Farmers</span>
          </div>

          <div className="flex items-center gap-2">
            <ShieldCheck size={17} className="text-[#27834C] dark:text-[#A5C96B]" />
            <span>Fair & Transparent Pricing</span>
          </div>

          <div className="flex items-center gap-2">
            <Truck size={17} className="text-[#27834C] dark:text-[#A5C96B]" />
            <span>Seasonal Harvests</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
