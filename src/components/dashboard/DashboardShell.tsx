"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Leaf,
  Menu,
  Package,
  PlusCircle,
  Receipt,
  Sprout,
  User,
  Users,
  X,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import Image from "next/image";
import Logo from "@/components/shared/Logo";

const menus = {
  user: [
    ["/dashboard/user", "Overview", LayoutDashboard],
    ["/dashboard/user/orders", "My Orders", Package],
    ["/dashboard/user/payments", "Payments", Receipt],
  ],
  operator: [
    ["/dashboard/operator", "Overview", LayoutDashboard],
    ["/dashboard/operator/add-batch", "Add Batch", PlusCircle],
    ["/dashboard/operator/my-batches", "My Batches", Package],
  ],
  admin: [
    ["/dashboard/admin", "Overview", LayoutDashboard],
    ["/dashboard/admin/crops", "Crops", Sprout],
    ["/dashboard/admin/users", "Users", Users],
    ["/dashboard/admin/batches", "Batches", Package],
    ["/dashboard/admin/transactions", "Transactions", Receipt],
  ],
} as const;

type ShellUser = { name: string; role: string; image?: string | null };

export default function DashboardShell({
  user,
  children,
}: {
  user: ShellUser;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { data } = authClient.useSession();
  const current = data?.user ?? user;
  const [open, setOpen] = useState(false); // mobile
  const [collapsed, setCollapsed] = useState(false); // desktop
  const items = [
    ...menus[user.role as keyof typeof menus],
    ["/dashboard/profile", "Profile", User] as const,
  ];
  const label = collapsed ? "md:hidden" : "";

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-60 shrink-0 border-r bg-background p-3 transition-transform md:static md:visible md:translate-x-0 ${
          open ? "translate-x-0" : "invisible -translate-x-full"
        } ${collapsed ? "md:w-16" : ""}`}
      >
        <div className="mb-6 flex items-center justify-between px-2">
          <Link
            href="/"
            className="flex items-center gap-2 font-bold text-green-700 dark:text-green-400"
          >
            <Leaf size={22} /> <span className={label}>KrishiHaat</span>
          </Link>
          <button
            onClick={() => setOpen(false)}
            className="md:hidden"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>
        <nav className="space-y-1">
          {items.map(([href, text, Icon]) => (
            <Link
              key={href}
              href={href}
              title={text}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${
                pathname === href ? "bg-green-700 text-white" : "hover:bg-muted"
              }`}
            >
              <Icon size={18} className="shrink-0" />
              <span className={label}>{text}</span>
            </Link>
          ))}
        </nav>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b bg-background/95 px-4 py-3 backdrop-blur">
          <div className="flex min-w-0 items-center gap-2">
            <button
              onClick={() => setOpen(true)}
              className="-ml-2 rounded-lg p-2 hover:bg-muted md:hidden"
              aria-label="Open menu"
            >
              <Menu />
            </button>
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="-ml-2 hidden rounded-lg p-2 hover:bg-muted md:block"
              aria-label="Toggle sidebar"
            >
              <Menu />
            </button>
            <div className="md:hidden">
              <Logo />
            </div>
          </div>
          <Link
            href="/dashboard/profile"
            aria-label="Open my profile"
            title="My profile"
            className="group flex min-w-0 items-center gap-3 rounded-full p-1 transition-colors hover:bg-muted"
          >
            <div className="hidden min-w-0 text-right min-[420px]:block">
              <p className="truncate text-sm font-semibold">{current.name}</p>
              <p className="text-xs capitalize text-muted-foreground">
                {user.role}
              </p>
            </div>
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-green-700 text-white ring-2 ring-offset-2 ring-offset-background transition-shadow group-hover:ring-emerald ${
                pathname === "/dashboard/profile"
                  ? "ring-emerald"
                  : "ring-transparent"
              }`}
            >
              {current.image ? (
                <Image
                  src={current.image}
                  alt={current.name}
                  width={36}
                  height={36}
                  className="h-full w-full object-cover"
                />
              ) : (
                current.name.charAt(0).toUpperCase()
              )}
            </div>
          </Link>
        </header>
        <main className="flex-1 p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
