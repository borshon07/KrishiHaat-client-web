"use client";
import type { MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Leaf } from "lucide-react";

export default function Logo() {
  const pathname = usePathname();

  // Already on the home page: a normal link click does nothing, so scroll to the top instead.
  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <Link
      href="/"
      onClick={handleClick}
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
