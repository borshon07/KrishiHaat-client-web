"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

type SessionUser = {
  role?: string | null;
};

export default function DashboardEntryPage() {
  const router = useRouter();
  const [statusText, setStatusText] = useState("Checking session...");

  useEffect(() => {
    let active = true;

    async function resolveRoute() {
      try {
        const res = await authClient.getSession();
        if (!active) return;

        if (res?.error) {
          setStatusText("Session check failed, redirecting...");
          router.replace("/login?redirect=%2Fdashboard");
          return;
        }

        const user = res?.data?.user as SessionUser | undefined;
        if (!user) {
          setStatusText("Redirecting to login...");
          router.replace("/login?redirect=%2Fdashboard");
          return;
        }

        const target =
          user.role === "admin"
            ? "/dashboard/admin"
            : user.role === "operator"
              ? "/dashboard/operator"
              : "/dashboard/user";

        router.replace(target);
        router.refresh();
      } catch {
        if (!active) return;
        setStatusText("Redirecting to login...");
        router.replace("/login?redirect=%2Fdashboard");
      }
    }

    resolveRoute();

    return () => {
      active = false;
    };
  }, [router]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center text-sm text-gray-500">
      {statusText}
    </div>
  );
}