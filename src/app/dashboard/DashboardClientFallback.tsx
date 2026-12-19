"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function DashboardClientFallback() {
  const router = useRouter();

  useEffect(() => {
    let active = true;

    authClient.getSession().then(({ data }) => {
      if (!active) return;
      const role = (data?.user as { role?: string } | undefined)?.role;

      if (role === "admin") router.replace("/dashboard/admin");
      else if (role === "operator") router.replace("/dashboard/operator");
      else if (data?.user) router.replace("/dashboard/user");
      else router.replace("/login?redirect=%2Fdashboard");
    });

    return () => {
      active = false;
    };
  }, [router]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center text-sm text-gray-500">
      Loading dashboard...
    </div>
  );
}