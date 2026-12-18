import Link from "next/link";
import { Sprout, Sun, Tractor } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <div className="flex items-end gap-4 text-green-700">
        <Sprout size={48} />
        <Tractor size={80} />
        <Sun size={48} className="text-amber-500" />
      </div>
      <h1 className="text-3xl font-bold">This field is empty</h1>
      <p className="text-muted-foreground">
        The page you are looking for does not exist.
      </p>
      <Link href="/" className="rounded-lg bg-green-700 px-5 py-2 text-white">
        Back to Home
      </Link>
    </div>
  );
}
