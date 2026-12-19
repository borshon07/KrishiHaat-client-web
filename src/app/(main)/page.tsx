import Link from "next/link";
import {
  Apple, ArrowRight, Carrot, CreditCard, Droplet, Fish, Flame,
  MapPin, Search, ShieldCheck, ShoppingBasket, Truck, Wallet, Wheat,
} from "lucide-react";
import BatchCard from "@/components/batch/BatchCard";
import Hero from "@/components/home/Hero";
import type { Batch } from "@/types/batch";

export const dynamic = "force-dynamic";

async function getLatest(): Promise<Batch[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/batches?limit=50`, { cache: "no-store" });
    if (!res.ok) return [];
    const { data } = await res.json();
    return (data.batches as Batch[]).filter((b) => b.availableKg > 0).slice(0, 6);
  } catch {
    return [];
  }
}

const categories = [
  [Apple, "Fruit"],
  [Carrot, "Vegetable"],
  [Wheat, "Rice & Grain"],
  [Fish, "Fish"],
  [Droplet, "Honey & Dairy"],
  [Flame, "Spice"],
] as const;

const steps = [
  [Search, "Choose a Harvest", "Browse open batches from verified farmer groups."],
  [ShoppingBasket, "Pre-order in kg", "Pick the amount your family needs."],
  [CreditCard, "Pay Securely", "Pay online through Stripe."],
  [Truck, "Delivered After Harvest", "Get it fresh once it is picked."],
] as const;

const reasons = [
  [Wallet, "Fair price", "Fewer middlemen, so farmers earn more and you pay fairly."],
  [MapPin, "Traceable", "You know the district, farm and harvest date before you pay."],
  [ShieldCheck, "Verified farmers", "Every farmer group is checked by our admin before selling."],
] as const;

const section = "mx-auto max-w-6xl px-4 py-16 sm:py-20";

function SectionHeader(props: { eyebrow: string; title: string; text?: string; href?: string; link?: string }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-xl">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald">{props.eyebrow}</p>
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{props.title}</h2>
        {props.text && <p className="mt-3 text-muted-foreground">{props.text}</p>}
      </div>
      {props.href && (
        <Link href={props.href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
          {props.link} <ArrowRight size={16} />
        </Link>
      )}
    </div>
  );
}

export default async function HomePage() {
  const batches = await getLatest();

  return (
    <>
      <Hero />

      <section className={section}>
        <SectionHeader
          eyebrow="Open now"
          title="Open Harvest Batches"
          text="Fresh from the field, booked before it is picked."
          href="/batches"
          link="View all batches"
        />
        {batches.length === 0 ? (
          <p className="rounded-2xl border border-dashed p-10 text-center text-muted-foreground">
            No open batches right now. Please check back soon.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {batches.map((b) => <BatchCard key={b._id} batch={b} />)}
          </div>
        )}
      </section>

      <section className={section}>
        <SectionHeader eyebrow="Browse" title="Shop by category" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map(([Icon, label]) => (
            <Link
              key={label}
              href={`/batches?category=${encodeURIComponent(label)}`}
              className="group flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-5 text-center shadow-[var(--kh-shadow-soft)] transition-all duration-300 hover:-translate-y-1 hover:border-emerald"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon size={22} />
              </span>
              <span className="text-sm font-semibold">{label}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className={section}>
        <SectionHeader eyebrow="Simple process" title="How KrishiHaat Works" />
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([Icon, title, text], i) => (
            <li
              key={title}
              className="relative rounded-2xl border border-border bg-card p-6 shadow-[var(--kh-shadow-soft)] transition-transform duration-300 hover:-translate-y-1"
            >
              <span className="absolute right-5 top-4 text-5xl font-bold text-muted">{i + 1}</span>
              <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#1D6038] text-white">
                <Icon size={22} />
              </span>
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={section}>
        <SectionHeader eyebrow="Our promise" title="Why Buy From Farmers" />
        <div className="grid gap-6 md:grid-cols-3">
          {reasons.map(([Icon, title, text]) => (
            <div key={title} className="rounded-2xl bg-secondary p-7">
              <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-background text-emerald">
                <Icon size={20} />
              </span>
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-8 pt-4">
        <div className="relative isolate overflow-hidden rounded-3xl bg-[#173F2A] px-6 py-14 text-center text-white sm:px-12">
          <div aria-hidden className="absolute -right-20 -top-20 -z-10 h-72 w-72 rounded-full bg-emerald/30 blur-3xl" />
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Grow with KrishiHaat</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/75">
            Run a farmer group? Post your upcoming harvest, know the demand early and get paid before you pick.
          </p>
          <Link
            href="/register"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#173F2A] transition-transform duration-300 hover:-translate-y-1"
          >
            Sell Your Harvest <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}