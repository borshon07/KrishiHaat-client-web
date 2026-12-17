
import Link from "next/link";
import {
  Leaf,
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import {
  FaFacebook,
  FaYoutube,
  FaXTwitter,
} from "react-icons/fa6";
import Logo from "./Logo";

const categories = [
  "Fruit",
  "Vegetable",
  "Rice & Grain",
  "Fish",
  "Honey & Dairy",
  "Spice",
];

const quickLinks = [
  { label: "Harvest Batches", href: "/batches" },
  { label: "About Us", href: "/about" },
  { label: "Sell Your Harvest", href: "/register" },
];

async function getCurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className="mt-12 border-t border-border/60 bg-secondary/20">

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* Brand */}
          <div className="space-y-3">
            <Logo />

            <p className="max-w-[260px] text-sm leading-6 text-muted-foreground">
              Connecting local farmers with customers.
              Discover fresh seasonal harvests and order
              directly from the source.
            </p>

            <div className="flex items-center gap-2 text-xs font-medium text-primary">
              <Leaf size={15} />
              <span>Freshness you can trust.</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-3 text-sm font-bold text-foreground">
              Quick Links
            </h3>

            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors duration-200 hover:text-primary"
                  >
                    {link.label}

                    <ArrowUpRight
                      size={12}
                      className="opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="mb-3 text-sm font-bold text-foreground">
              Categories
            </h3>

            <ul className="grid grid-cols-2 gap-x-3 gap-y-2.5">
              {categories.map((category) => (
                <li key={category}>
                  <Link
                    href={`/batches?category=${encodeURIComponent(category)}`}
                    className="text-sm text-muted-foreground transition-colors duration-200 hover:text-primary"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-3 text-sm font-bold text-foreground">
              Get In Touch
            </h3>

            <div className="space-y-3 text-sm text-muted-foreground">

              <a
                href="mailto:hello@krishihaat.com"
                className="flex items-center gap-2.5 transition-colors hover:text-primary"
              >
                <Mail size={15} className="shrink-0 text-primary" />
                <span>hello@krishihaat.com</span>
              </a>

              <a
                href="tel:+8801700000000"
                className="flex items-center gap-2.5 transition-colors hover:text-primary"
              >
                <Phone size={15} className="shrink-0 text-primary" />
                <span>+880 1700-000000</span>
              </a>

              <div className="flex items-center gap-2.5">
                <MapPin size={15} className="shrink-0 text-primary" />
                <span>Dhaka, Bangladesh</span>
              </div>

            </div>

            {/* Social Links */}
            <div className="mt-4 flex items-center gap-2.5">

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border/70 bg-card text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                <FaFacebook size={15} />
              </a>

              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border/70 bg-card text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                <FaXTwitter size={15} />
              </a>

              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border/70 bg-card text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                <FaYoutube size={15} />
              </a>

            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-7 flex flex-col items-center justify-between gap-2 border-t border-border/60 pt-5 text-center sm:flex-row sm:text-left">

          <p className="text-xs text-muted-foreground">
            © {year} KrishiHaat. All rights reserved.
          </p>

          <p className="text-xs text-muted-foreground">
            Made with care for farmers and communities.
          </p>

        </div>
      </div>
    </footer>
  );
}
