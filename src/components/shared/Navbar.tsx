"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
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
  const [menu, setMenu] = useState(false);
  const [profile, setProfile] = useState(false);
  const user = session?.user;

  const linkClass = (href: string) => {
    const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
    return active ? "font-semibold text-green-700" : "opacity-70 hover:text-green-700";
  };

  async function logout() {
    const { error } = await authClient.signOut();
    if (error) return toast.error("Logout failed");
    setProfile(false);
    toast.success("Logged out");
    router.push("/");
    router.refresh();
  }

  const navLinks = links.map((l) => (
    <Link key={l.href} href={l.href} onClick={() => setMenu(false)} className={linkClass(l.href)}>
      {l.label}
    </Link>
  ));

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-(--background)">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Logo />
        <div className="hidden gap-8 md:flex">{navLinks}</div>

        <div className="flex items-center gap-3">
          {!isPending && !user && (
            <>
              <Link href="/login" className={linkClass("/login")}>Login</Link>
              <Link href="/register" className="rounded-lg bg-green-700 px-4 py-2 text-white">Register</Link>
            </>
          )}
          {user && (
            <div className="relative">
              <button onClick={() => setProfile(!profile)} aria-label="Profile menu"
                className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-green-700 text-white">
                {user.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={user.image} alt={user.name} className="h-full w-full object-cover" />
                ) : (
                  user.name.charAt(0).toUpperCase()
                )}
              </button>
              {profile && (
                <div className="absolute right-0 mt-2 w-52 space-y-2 rounded-xl border border-gray-200 bg-(--background) p-4 shadow-lg">
                  <p className="font-semibold">{user.name}</p>
                  <span className="inline-block rounded-full bg-green-100 px-2 py-0.5 text-xs capitalize text-green-800">{user.role}</span>
                  <Link href="/dashboard" onClick={() => setProfile(false)} className="block">Dashboard</Link>
                  <button onClick={logout} className="block text-red-600">Logout</button>
                </div>
              )}
            </div>
          )}
          <button onClick={() => setMenu(!menu)} className="md:hidden" aria-label="Toggle menu">
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      {menu && <div className="flex flex-col gap-3 px-4 pb-4 md:hidden">{navLinks}</div>}
    </header>
  );
}