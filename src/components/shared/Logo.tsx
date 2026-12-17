import Link from "next/link";
import { Leaf } from "lucide-react";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 text-xl font-bold text-green-700">
      <Leaf size={24} /> KrishiHaat
    </Link>
  );
}