"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import OperatorStats from "@/components/dashboard/OperatorStats";
import { authClient } from "@/lib/auth-client";

type SessionUser = {
  role?: string | null;
  isVerified?: boolean | null;
};

export default function OperatorPage() {
  const router = useRouter();
  const [user, setUser] = useState<SessionUser | null | undefined>(undefined);

  useEffect(() => {
    let active = true;

    authClient.getSession().then(({ data }) => {
      if (!active) return;
      const u = (data?.user as SessionUser | undefined) ?? null;

      if (!u) {
        router.replace("/login?redirect=%2Fdashboard%2Foperator");
        return;
      }

      if (u.role && u.role !== "operator") {
        router.replace("/dashboard");
        return;
      }

      setUser(u);
    });

    return () => {
      active = false;
    };
  }, [router]);

  if (user === undefined) {
    return <div className="h-40 animate-pulse rounded-xl bg-muted" />;
  }

  if (!user) return null;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Overview</h1>
      {!user.isVerified && (
        <p className="rounded-lg border border-amber-400 bg-amber-50 p-4 text-amber-900">
          Your account is waiting for admin verification. You can create batches after you are verified.
        </p>
      )}
      <OperatorStats />
    </div>
  );
}