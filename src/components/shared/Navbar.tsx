
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu,
  X,
  Sun,
  Moon,
  ChevronDown,
  LayoutDashboard,
  LogOut,
} from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { useTheme } from "./ThemeProvider";
import Logo from "./Logo";

const links = [
  { href: "/", label: "Home" },
  { href: "/batches", label: "Harvest Batches" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();
  const { theme, toggleTheme } = useTheme();

  const [menu, setMenu] = useState(false);
  const [profile, setProfile] = useState(false);

  const user = session?.user;

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const navLinks = links.map((link) => {
    const active = isActive(link.href);

    return (
      <Link
        key={link.href}
        href={link.href}
        onClick={() => setMenu(false)}
        className={`
          rounded-full px-4 py-2 text-sm font-medium
          transition-all duration-300
          ${
            active
              ? "bg-primary/10 text-primary"
              : "text-foreground/70 hover:bg-primary/10 hover:text-primary"
          }
        `}
      >
        {link.label}
      </Link>
    );
  });

  async function logout() {
    const { error } = await authClient.signOut();

    if (error) {
      toast.error("Logout failed");
      return;
    }

    setProfile(false);
    setMenu(false);

    toast.success("Logged out");

    router.push("/");
    router.refresh();
  }

  return (
    <>
      {/* Main Glass Navbar */}
      <header
        className="
          sticky top-0 z-50 w-full
          bg-white/25 dark:bg-[#07140F]/35
          backdrop-blur-[40px]
          backdrop-saturate-[180%]
          shadow-[0_8px_32px_rgba(0,0,0,0.07)]
          supports-[backdrop-filter]:bg-white/20
          dark:supports-[backdrop-filter]:bg-[#07140F]/25
        "
      >
        <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

          {/* Logo */}
          <div className="shrink-0">
            <Logo />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-2 md:flex">
            {navLinks}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${
                theme === "light" ? "dark" : "light"
              } mode`}
              className="
                flex h-10 w-10 items-center justify-center
                rounded-full
                border border-border/40
                bg-card/40 text-foreground
                backdrop-blur-xl
                transition-all duration-300
                hover:scale-105 hover:border-primary/40
                hover:bg-primary/10 hover:text-primary
              "
            >
              {theme === "light" ? (
                <Sun size={19} />
              ) : (
                <Moon size={19} />
              )}
            </button>

            {/* Login & Register */}
            {!isPending && !user && (
              <div className="hidden items-center gap-3 sm:flex">
                <Link
                  href="/login"
                  className="
                    rounded-full px-4 py-2
                    text-sm font-medium
                    text-foreground/70
                    transition-colors
                    hover:text-primary
                  "
                >
                  Login
                </Link>

                <Link
                  href="/register"
                  className="
                    rounded-full bg-primary px-6 py-2.5
                    text-sm font-semibold
                    text-primary-foreground
                    shadow-md shadow-primary/10
                    transition-all duration-300
                    hover:-translate-y-0.5
                    hover:shadow-lg hover:shadow-primary/20
                  "
                >
                  Register
                </Link>
              </div>
            )}

            {/* User Profile */}
            {!isPending && user && (
              <div className="relative hidden sm:block">
                <button
                  type="button"
                  onClick={() => setProfile(!profile)}
                  aria-expanded={profile}
                  aria-label="Open profile menu"
                  className="
                    flex items-center gap-2
                    rounded-full border border-border/40
                    bg-card/40 p-1.5 pr-3
                    backdrop-blur-xl
                    transition-all
                    hover:border-primary/40
                    hover:bg-primary/5
                  "
                >
                  <span
                    className="
                      flex h-8 w-8 items-center justify-center
                      overflow-hidden rounded-full
                      bg-primary text-sm font-bold
                      text-primary-foreground
                    "
                  >
                    {user.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={user.image}
                        alt={user.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      user.name.charAt(0).toUpperCase()
                    )}
                  </span>

                  <ChevronDown
                    size={15}
                    className={`transition-transform ${
                      profile ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {profile && (
                  <div
                    className="
                      absolute right-0 top-full mt-3 w-60
                      rounded-2xl
                      border border-border/40
                      bg-white/75 dark:bg-[#0B1D14]/85
                      p-3 shadow-2xl shadow-black/10
                      backdrop-blur-[40px]
                      backdrop-saturate-200
                      animate-in fade-in slide-in-from-top-2 duration-200
                    "
                  >
                    <div className="border-b border-border/40 px-3 pb-3">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {user.name}
                      </p>

                      <p className="truncate text-xs text-muted-foreground">
                        {user.email}
                      </p>

                      <span
                        className="
                          mt-2 inline-block rounded-full
                          bg-primary/10 px-2.5 py-1
                          text-xs font-medium capitalize text-primary
                        "
                      >
                        {user.role}
                      </span>
                    </div>

                    <Link
                      href="/dashboard"
                      onClick={() => setProfile(false)}
                      className="
                        mt-2 flex items-center gap-3
                        rounded-xl px-3 py-2.5
                        text-sm text-foreground/70
                        transition-colors
                        hover:bg-primary/10 hover:text-primary
                      "
                    >
                      <LayoutDashboard size={17} />
                      Dashboard
                    </Link>

                    <button
                      type="button"
                      onClick={logout}
                      className="
                        flex w-full items-center gap-3
                        rounded-xl px-3 py-2.5
                        text-sm text-red-500
                        transition-colors hover:bg-red-500/10
                      "
                    >
                      <LogOut size={17} />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMenu(!menu)}
              aria-label={menu ? "Close menu" : "Open menu"}
              aria-expanded={menu}
              className="
                flex h-10 w-10 items-center justify-center
                rounded-full border border-border/40
                bg-card/40 text-foreground
                backdrop-blur-xl
                transition-all
                hover:bg-primary/10 hover:text-primary
                md:hidden
              "
            >
              {menu ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {/* Mobile Glass Menu */}
        {menu && (
          <div
            className="
              absolute left-0 top-full w-full
              bg-white/55 dark:bg-[#07140F]/70
              px-4 pb-5 pt-4
              shadow-[0_16px_40px_rgba(0,0,0,0.10)]
              backdrop-blur-[40px]
              backdrop-saturate-200
              md:hidden
            "
          >
            <div className="flex flex-col gap-2">
              {navLinks}

              {!isPending && !user && (
                <div className="mt-3 grid grid-cols-2 gap-3 pt-4">
                  <Link
                    href="/login"
                    onClick={() => setMenu(false)}
                    className="
                      rounded-full border border-border/50
                      bg-card/40 py-2.5 text-center
                      text-sm font-medium text-foreground
                      transition-colors hover:bg-primary/10
                    "
                  >
                    Login
                  </Link>

                  <Link
                    href="/register"
                    onClick={() => setMenu(false)}
                    className="
                      rounded-full bg-primary py-2.5
                      text-center text-sm font-semibold
                      text-primary-foreground
                    "
                  >
                    Register
                  </Link>
                </div>
              )}

              {!isPending && user && (
                <div className="mt-3 space-y-2 pt-4">
                  <p className="px-4 text-sm font-semibold">
                    {user.name}
                  </p>

                  <Link
                    href="/dashboard"
                    onClick={() => setMenu(false)}
                    className="
                      flex items-center gap-2 rounded-xl
                      px-4 py-2.5 text-sm
                      transition-colors hover:bg-primary/10
                    "
                  >
                    <LayoutDashboard size={17} />
                    Dashboard
                  </Link>

                  <button
                    type="button"
                    onClick={logout}
                    className="
                      flex w-full items-center gap-2
                      rounded-xl px-4 py-2.5
                      text-sm text-red-500
                      hover:bg-red-500/10
                    "
                  >
                    <LogOut size={17} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
