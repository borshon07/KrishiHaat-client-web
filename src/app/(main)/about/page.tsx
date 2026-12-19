import Link from "next/link";
import {
  ArrowRight, Check, ChevronDown, CreditCard, Search, ShieldCheck,
  ShoppingBasket, Sprout, Tractor, Truck, TriangleAlert,
} from "lucide-react";

const section = "mx-auto max-w-6xl px-4 py-14 sm:py-20";

const timeline = [
  [Search, "Choose a harvest", "Browse open batches from verified farmer groups. Every batch shows the farm, district and harvest date."],
  [ShoppingBasket, "Pre-order in kg", "Pick a whole number of kg. The total is calculated on our server, so the price is always fair and exact."],
  [CreditCard, "Pay securely", "Pay online with Stripe when you place the order. Your kg is reserved only after the payment is confirmed."],
  [Truck, "Receive after harvest", "The farmer group marks the batch dispatched, then delivered, and your order follows every step."],
] as const;

const roles = [
  [ShoppingBasket, "Buyers", ["Browse and search open harvests", "Pre-order in kg and pay online", "Track orders and payment history", "Ask the AI Harvest Assistant"]],
  [Tractor, "Farmer groups", ["Get verified by the admin", "Post a batch with price and capacity", "See the buyer list for every batch", "Dispatch, deliver or cancel a batch"]],
  [ShieldCheck, "Admin", ["Manage the crop list", "Verify farmer groups", "Monitor all batches and transactions", "Read platform analytics"]],
] as const;

const faqs = [
  ["When do I pay?", "You pay the full amount online when you place the pre-order. The farmer group delivers after the harvest date."],
  ["What if the harvest fails?", "The farmer group cancels the batch. Every paid order is then marked Refund Pending and your payment record is kept."],
  ["How do I become a seller?", "Register as an Operator and add your farm or group name. After the admin verifies your account you can post harvest batches."],
  ["Is there a minimum order?", "Yes. Each batch sets its own minimum kg, and it also adds a flat delivery charge per order. Both are shown before you pay."],
] as const;

const chip = "rounded-full border px-3.5 py-1.5 text-sm font-medium";

export default function AboutPage() {
  return (
    <>
      {/* Intro */}
      <section className="border-b border-border bg-secondary/60">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:py-20 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-emerald">About KrishiHaat</p>
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">From the farm gate to your doorstep</h1>
            <p className="mt-5 max-w-lg leading-8 text-muted-foreground">
              Mangoes, lychees, aromatic rice, honey and river fish often pass through three or four middlemen
              before they reach the city. KrishiHaat lets farmer groups sell a harvest directly to buyers before
              it is picked, so farmers know the demand and buyers know where their food comes from.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/batches" className="inline-flex items-center gap-2 rounded-full bg-[#1D6038] px-6 py-3 text-sm font-semibold text-white hover:bg-[#174B2C]">
                Browse Harvests <ArrowRight size={16} />
              </Link>
              <Link href="/register" className="inline-flex items-center rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold hover:border-emerald">
                Sell Your Harvest
              </Link>
            </div>
          </div>

          <div className="space-y-4 rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">The usual route</p>
              <div className="flex flex-wrap items-center gap-2">
                {["Farmer", "Middleman", "Wholesaler", "Retailer", "You"].map((step, i, all) => (
                  <span key={step} className="flex items-center gap-2">
                    <span className={`${chip} border-border bg-muted text-muted-foreground`}>{step}</span>
                    {i < all.length - 1 && <ArrowRight size={14} className="text-muted-foreground" />}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-sm text-mango">The price grows at every step.</p>
            </div>

            <div className="h-px bg-border" />

            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-emerald">With KrishiHaat</p>
              <div className="flex flex-wrap items-center gap-2">
                <span className={`${chip} border-emerald/40 bg-accent text-accent-foreground`}>Farmer</span>
                <ArrowRight size={14} className="text-emerald" />
                <span className={`${chip} border-emerald/40 bg-accent text-accent-foreground`}>You</span>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">Fair price for the farmer, fresh and traceable for you.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className={section}>
        <div className="mb-10 max-w-xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald">Step by step</p>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">How a pre-order works</h2>
        </div>
        <ol className="grid gap-6 md:grid-cols-2">
          {timeline.map(([Icon, title, text], i) => (
            <li key={title} className="flex gap-5 rounded-2xl border border-border bg-card p-6 shadow-soft transition-transform duration-300 hover:-translate-y-1">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#1D6038] text-white">
                <Icon size={22} />
              </span>
              <div>
                <p className="text-sm font-bold text-mango">Step {i + 1}</p>
                <h3 className="mt-0.5 font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Roles */}
      <section className="bg-secondary/60">
        <div className={section}>
          <div className="mb-10 max-w-xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald">Who is it for</p>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Built for three roles</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {roles.map(([Icon, title, points]) => (
              <div key={title} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <Icon size={22} />
                </span>
                <h3 className="text-lg font-semibold">{title}</h3>
                <ul className="mt-4 space-y-3">
                  {points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm text-muted-foreground">
                      <Check size={16} className="mt-0.5 shrink-0 text-emerald" /> {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Refund promise */}
      <section className={section}>
        <div className="flex flex-col gap-5 rounded-3xl border border-mango/40 bg-mango/10 p-6 sm:flex-row sm:items-center sm:p-8">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-mango/20 text-mango">
            <TriangleAlert size={26} />
          </span>
          <div>
            <h2 className="text-xl font-bold">If a harvest fails</h2>
            <p className="mt-2 leading-7 text-muted-foreground">
              Floods and storms happen. When that happens the farmer group cancels the batch, and every paid order is
              marked Refund Pending. The same rule protects you if the last kg is sold while your payment is still in progress.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 pb-14 sm:pb-20">
        <div className="mb-8 text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald">Questions</p>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Good to know</h2>
        </div>
        <div className="space-y-3">
          {faqs.map(([question, answer]) => (
            <details key={question} className="group rounded-2xl border border-border bg-card px-5 py-4 shadow-soft">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                {question}
                <ChevronDown size={18} className="shrink-0 text-muted-foreground transition-transform duration-300 group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-8">
        <div className="relative isolate overflow-hidden rounded-3xl bg-[#173F2A] px-6 py-12 text-center text-white sm:px-12">
          <div aria-hidden className="absolute -left-16 -top-16 -z-10 h-64 w-64 rounded-full bg-emerald/30 blur-3xl" />
          <Sprout className="mx-auto mb-4 text-[#A5C96B]" size={30} />
          <h2 className="text-3xl font-bold tracking-tight">Ready to taste the season?</h2>
          <p className="mx-auto mt-3 max-w-md text-white/75">Pick a harvest today and know exactly where it comes from.</p>
          <Link href="/batches" className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#173F2A] transition-transform duration-300 hover:-translate-y-1">
            Browse Harvests <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}