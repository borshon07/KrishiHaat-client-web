import Link from "next/link";
import { ArrowRight } from "lucide-react";
import BatchCard from "@/components/batch/BatchCard";
import Categories from "@/components/home/Categories";
import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import WhyFarmers from "@/components/home/WhyFarmers";
import type { Batch } from "@/types/batch";

export const dynamic = "force-dynamic";

async function getLatest(): Promise<Batch[]> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/batches?limit=50`,
      { cache: "no-store" },
    );
    if (!res.ok) return [];
    const { data } = await res.json();
    return (data.batches as Batch[])
      .filter((b) => b.availableKg > 0)
      .slice(0, 6);
  } catch {
    return [];
  }
}

const section = "mx-auto max-w-6xl px-4 py-16 sm:py-20";

function SectionHeader(props: {
  eyebrow: string;
  title: string;
  text?: string;
  href?: string;
  link?: string;
}) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-xl">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald">
          {props.eyebrow}
        </p>
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
          {props.title}
        </h2>
        {props.text && (
          <p className="mt-3 text-muted-foreground">{props.text}</p>
        )}
      </div>
      {props.href && (
        <Link
          href={props.href}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
        >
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
            {batches.map((b) => (
              <BatchCard key={b._id} batch={b} />
            ))}
          </div>
        )}
      </section>

      <Categories />

      <HowItWorks />

      <WhyFarmers />

      <section className="mx-auto max-w-6xl px-4 pb-8 pt-4">
        <div className="relative isolate overflow-hidden rounded-3xl bg-[#173F2A] px-6 py-14 text-center text-white sm:px-12">
          <div
            aria-hidden
            className="absolute -right-20 -top-20 -z-10 h-72 w-72 rounded-full bg-emerald/30 blur-3xl"
          />
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Grow with KrishiHaat
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/75">
            Run a farmer group? Post your upcoming harvest, know the demand
            early and get paid before you pick.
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
