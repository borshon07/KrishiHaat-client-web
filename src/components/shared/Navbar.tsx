"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Sun,
  Moon,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Leaf,
  UserRound,
} from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { useTheme } from "./ThemeProvider";
import Logo from "./Logo";
import Image from "next/image";

const links = [
  { href: "/", label: "Home" },
  { href: "/batches", label: "Harvest Batches" },
  { href: "/ai-assistant", label: "AI Assistant" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const pathname = usePathname();

  const { data: session, isPending } = authClient.useSession();
  const { theme, toggleTheme } = useTheme();

  const [menu, setMenu] = useState(false);
  const [profile, setProfile] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const profileRef = useRef<HTMLDivElement>(null);

  const user = session?.user;

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // Close menus when route changes
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setMenu(false);
      setProfile(false);
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  // Close profile dropdown when clicking outside
  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setProfile(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setProfile(false);
        setMenu(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  async function logout() {
    if (isLoggingOut) return;

    setIsLoggingOut(true);

    try {
      const { error } = await authClient.signOut();

      if (error) {
        toast.error("Logout failed");
        return;
      }

      setProfile(false);
      setMenu(false);

      toast.success("Logged out successfully");

      window.location.assign("/");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoggingOut(false);
    }
  }

  const navLinks = links.map((link) => {
    const active = isActive(link.href);

    return (
      <Link
        key={link.href}
        href={link.href}
        onClick={() => setMenu(false)}
        aria-current={active ? "page" : undefined}
        className={`
          relative rounded-full px-4 py-2.5 text-sm font-semibold
          transition-all duration-300
          ${
            active
              ? "bg-primary/10 text-primary shadow-sm"
              : "text-foreground/70 hover:bg-primary/10 hover:text-primary"
          }
        `}
      >
        {link.label}
      </Link>
    );
  });

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Main glass navbar */}
      <nav
        aria-label="Main navigation"
        className="
          relative
          bg-white/40
          backdrop-blur-[35px]
          backdrop-saturate-[180%]
          shadow-[0_8px_32px_rgba(20,50,30,0.07)]
          dark:bg-[#0E1711]/92
          dark:shadow-[0_8px_32px_rgba(0,0,0,0.18)]
        "
      >
        <div className="mx-auto flex h-[58px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <div className="shrink-0">
            <Logo />
          </div>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-1 md:flex">{navLinks}</div>

          {/* Right actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Theme toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${
                theme === "light" ? "dark" : "light"
              } mode`}
              className="
                flex h-10 w-10 items-center justify-center
                rounded-full
                border border-border/50
                bg-card/50 text-foreground
                backdrop-blur-xl
                transition-all duration-300
                hover:-translate-y-0.5
                hover:border-primary/40
                hover:bg-primary/10
                hover:text-primary
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-primary
              "
            >
              {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            {/* Login and Register */}
            {!isPending && !user && (
              <div className="hidden items-center gap-2 sm:flex">
                <Link
                  href="/login"
                  className="
                    rounded-full px-4 py-2.5
                    text-sm font-medium text-foreground/75
                    transition-colors duration-300
                    hover:bg-primary/10 hover:text-primary
                  "
                >
                  Login
                </Link>

                <Link
                  href="/register"
                  className="
                    inline-flex items-center gap-2
                    rounded-full bg-primary
                    px-5 py-2.5
                    text-sm font-semibold
                    text-primary-foreground
                    shadow-md shadow-primary/15
                    transition-all duration-300
                    hover:-translate-y-0.5
                    hover:shadow-lg hover:shadow-primary/20
                  "
                >
                  <Leaf size={15} />
                  Get Started
                </Link>
              </div>
            )}

            {/* Desktop profile */}
            {!isPending && user && (
              <div ref={profileRef} className="relative hidden sm:block">
                <button
                  type="button"
                  onClick={() => setProfile((previous) => !previous)}
                  aria-expanded={profile}
                  aria-haspopup="menu"
                  aria-label="Open profile menu"
                  className="
                    flex items-center gap-2
                    rounded-full
                    border border-border/50
                    bg-card/50
                    p-1.5 pr-3
                    text-foreground
                    backdrop-blur-xl
                    transition-all duration-300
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
                      <Image
                        src={user.image}
                        alt={user.name || "User"}
                        width={40}
                        height={40}
                        className="h-10 w-10 shrink-0 rounded-md object-cover"
                      />
                    ) : (
                      user.name?.charAt(0).toUpperCase() || (
                        <UserRound size={17} />
                      )
                    )}
                  </span>

                  <span className="hidden max-w-[100px] truncate text-sm font-medium lg:block">
                    {user.name}
                  </span>

                  <ChevronDown
                    size={15}
                    className={`transition-transform duration-300 ${
                      profile ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {profile && (
                  <div
                    role="menu"
                    className="
                      absolute right-0 top-full mt-3 w-64
                      origin-top-right
                      animate-in fade-in zoom-in-95 slide-in-from-top-2
                      rounded-2xl
                      border border-border/50
                      bg-white/90 p-3
                      shadow-2xl shadow-black/10
                      backdrop-blur-[32px]
                      backdrop-saturate-200
                      duration-200
                      dark:bg-[#102218]/95
                    "
                  >
                    <div className="border-b border-border/50 px-3 pb-3">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {user.name}
                      </p>

                      <p className="mt-1 truncate text-xs text-muted-foreground">
                        {user.email}
                      </p>

                      {user.role && (
                        <span
                          className="
                            mt-3 inline-flex rounded-full
                            bg-primary/10 px-3 py-1
                            text-xs font-medium capitalize text-primary
                          "
                        >
                          {user.role}
                        </span>
                      )}
                    </div>

                    <Link
                      href="/dashboard"
                      role="menuitem"
                      onClick={() => setProfile(false)}
                      className="
                        mt-2 flex items-center gap-3
                        rounded-xl px-3 py-2.5
                        text-sm text-foreground/75
                        transition-colors duration-200
                        hover:bg-primary/10 hover:text-primary
                      "
                    >
                      <LayoutDashboard size={17} />
                      Dashboard
                    </Link>

                    <button
                      type="button"
                      role="menuitem"
                      disabled={isLoggingOut}
                      onClick={logout}
                      className="
                        flex w-full items-center gap-3
                        rounded-xl px-3 py-2.5
                        text-sm text-red-500
                        transition-colors duration-200
                        hover:bg-red-500/10
                        disabled:cursor-not-allowed
                        disabled:opacity-50
                      "
                    >
                      <LogOut size={17} />
                      {isLoggingOut ? "Logging out..." : "Logout"}
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMenu((previous) => !previous)}
              aria-label={
                menu ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={menu}
              aria-controls="mobile-navigation"
              className="
                flex h-10 w-10 items-center justify-center
                rounded-full
                border border-border/50
                bg-card/50 text-foreground
                backdrop-blur-xl
                transition-all duration-300
                hover:bg-primary/10 hover:text-primary
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-primary
                md:hidden
              "
            >
              {menu ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile navigation.
          It must sit OUTSIDE the <nav>: <nav> already has a backdrop blur, and a
          nested backdrop-filter cannot see the page behind it, so the menu stayed
          see-through. It is also almost opaque so the text is always readable. */}
      <div
        id="mobile-navigation"
        aria-hidden={!menu}
        className={`
            absolute left-0 top-full w-full
            origin-top
            max-h-[calc(100dvh-58px)] overflow-y-auto
            border-t border-border/40
            bg-white/97
            px-4
            shadow-[0_20px_40px_rgba(20,50,30,0.12)]
            backdrop-blur-2xl
            backdrop-saturate-[180%]
            transition-all duration-300
            dark:bg-[#0B1911]/98
            md:hidden
            ${
              menu
                ? "visible translate-y-0 opacity-100"
                : "invisible -translate-y-2 opacity-0 pointer-events-none"
            }
          `}
      >
        <div className="mx-auto max-w-7xl py-5">
          <div className="flex flex-col gap-2">{navLinks}</div>

          {/* Mobile authentication actions */}
          {!isPending && !user && (
            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-border/40 pt-5">
              <Link
                href="/login"
                onClick={() => setMenu(false)}
                className="
                    rounded-full border border-border/60
                    bg-card/50 py-3 text-center
                    text-sm font-semibold text-foreground
                    transition-colors
                    hover:bg-primary/10
                  "
              >
                Login
              </Link>

              <Link
                href="/register"
                onClick={() => setMenu(false)}
                className="
                    rounded-full bg-primary py-3
                    text-center text-sm font-semibold
                    text-primary-foreground
                    transition-all hover:opacity-90
                  "
              >
                Get Started
              </Link>
            </div>
          )}

          {/* Mobile user account */}
          {!isPending && user && (
            <div className="mt-5 border-t border-border/40 pt-5">
              <div className="mb-3 flex items-center gap-3 px-2">
                <span
                  className="
                      flex h-11 w-11 shrink-0 items-center justify-center
                      overflow-hidden rounded-full
                      bg-primary text-base font-bold
                      text-primary-foreground
                    "
                >
                  {user.image ? (
                    <Image
                      src={user.image}
                      alt={user.name || "User"}
                      width={40}
                      height={40}
                      className="h-10 w-10 shrink-0 rounded-md object-cover"
                    />
                  ) : (
                    user.name?.charAt(0).toUpperCase() || (
                      <UserRound size={19} />
                    )
                  )}
                </span>

                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">
                    {user.name}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {user.email}
                  </p>
                </div>
              </div>

              <Link
                href="/dashboard"
                onClick={() => setMenu(false)}
                className="
                    flex items-center gap-3 rounded-xl
                    px-3 py-3 text-sm font-medium
                    text-foreground/80
                    transition-colors
                    hover:bg-primary/10 hover:text-primary
                  "
              >
                <LayoutDashboard size={18} />
                Dashboard
              </Link>

              <button
                type="button"
                disabled={isLoggingOut}
                onClick={logout}
                className="
                    flex w-full items-center gap-3 rounded-xl
                    px-3 py-3 text-sm font-medium
                    text-red-500
                    transition-colors hover:bg-red-500/10
                    disabled:opacity-50
                  "
              >
                <LogOut size={18} />
                {isLoggingOut ? "Logging out..." : "Logout"}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
