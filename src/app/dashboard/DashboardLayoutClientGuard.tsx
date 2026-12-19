"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardShell from "@/components/dashboard/DashboardShell";
import { authClient } from "@/lib/auth-client";

type SessionUser = {
  name?: string | null;
  image?: string | null;
  role?: string | null;
};

export default function DashboardLayoutClientGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<SessionUser | null | undefined>(undefined);

  useEffect(() => {
    let active = true;

    authClient.getSession().then(({ data }) => {
      if (!active) return;
      const u = (data?.user as SessionUser | undefined) ?? null;
      if (!u) {
        router.replace("/login?redirect=%2Fdashboard");
        return;
      }
      setUser(u);
    });

    return () => {
      active = false;
    };
  }, [router]);

  if (user === undefined) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-sm text-gray-500">
        Loading dashboard...
      </div>
    );
  }

  if (!user) return null;

  return (
    <DashboardShell
      user={{
        name: user.name ?? "User",
        image: user.image ?? null,
        role: user.role ?? "user",
      }}
    >
      {children}
    </DashboardShell>
  );
}