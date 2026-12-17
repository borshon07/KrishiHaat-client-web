import Link from "next/link";
import { FaFacebook, FaXTwitter, FaYoutube } from "react-icons/fa6";
import Logo from "./Logo";

const categories = ["Fruit", "Vegetable", "Rice & Grain", "Fish", "Honey & Dairy", "Spice"];

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-200">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 md:grid-cols-4">
        <div className="space-y-2">
          <Logo />
          <p className="text-sm opacity-70">Fresh harvest, straight from the farmer.</p>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <h3 className="font-semibold">Quick Links</h3>
          <Link href="/batches">Harvest Batches</Link>
          <Link href="/about">About</Link>
          <Link href="/register">Sell Your Harvest</Link>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <h3 className="font-semibold">Categories</h3>
          {categories.map((c) => (
            <Link key={c} href={`/batches?category=${encodeURIComponent(c)}`}>{c}</Link>
          ))}
        </div>
        <div className="space-y-2 text-sm">
          <h3 className="font-semibold">Contact</h3>
          <p>hello@krishihaat.com</p>
          <p>+880 1XXX-XXXXXX</p>
          <p>Dhaka, Bangladesh</p>
          <div className="flex gap-4 text-lg">
            <a href="https://facebook.com" aria-label="Facebook"><FaFacebook /></a>
            <a href="https://x.com" aria-label="X"><FaXTwitter /></a>
            <a href="https://youtube.com" aria-label="YouTube"><FaYoutube /></a>
          </div>
        </div>
      </div>
      <p className="pb-6 text-center text-sm opacity-60">© {new Date().getFullYear()} KrishiHaat</p>
    </footer>
  );
}