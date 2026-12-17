import Link from "next/link";
import { Leaf } from "lucide-react";

export default function Logo() {
  return (
    <Link
      href="/"
      aria-label="KrishiHaat Home"
      className="group inline-flex shrink-0 items-center gap-2 text-xl font-bold tracking-tight text-primary transition-opacity duration-200 hover:opacity-80"
    >
      <Leaf
        size={25}
        strokeWidth={2.2}
        className="transition-transform duration-300 group-hover:-rotate-12"
      />

      <span>KrishiHaat</span>
    </Link>
  );
}
