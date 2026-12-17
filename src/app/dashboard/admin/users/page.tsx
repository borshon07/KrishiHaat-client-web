"use client";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import DataTable from "@/components/dashboard/DataTable";
import { api } from "@/lib/api";

type Row = {
  _id: string; name: string; email: string; image?: string; role: string;
  district?: string; farmName?: string; isVerified?: boolean; createdAt: string;
};

export default function UsersPage() {
  const [users, setUsers] = useState<Row[]>();
  const [error, setError] = useState("");
  const [role, setRole] = useState("all");

  const load = useCallback(
    () => api<Row[]>("/api/admin/users").then(setUsers).catch((e: Error) => setError(e.message)),
    []
  );

  useEffect(() => {
    load();
  }, [load]);

  async function toggle(u: Row) {
    try {
      await api(`/api/admin/users/${u._id}/verify`, {
        method: "PATCH",
        body: JSON.stringify({ isVerified: !u.isVerified }),
      });
      toast.success(u.isVerified ? "Operator unverified" : "Operator verified");
      await load();
    } catch (e) {
      toast.error((e as Error).message);
    }
  }

  const rows = users
    ?.filter((u) => role === "all" || u.role === role)
    .map((u) => ({
      key: u._id,
      cells: [
        <div key="u" className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-green-700 text-white">
            {u.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={u.image} alt={u.name} className="h-full w-full object-cover" />
            ) : (
              u.name.charAt(0).toUpperCase()
            )}
          </div>
          <div>
            <p className="font-medium">{u.name}</p>
            {u.farmName && <p className="text-xs text-muted-foreground">{u.farmName}</p>}
          </div>
        </div>,
        u.email,
        <span key="r" className="capitalize">{u.role}</span>,
        u.district || "-",
        new Date(u.createdAt).toLocaleDateString("en-GB"),
        u.role === "operator" ? (
          <Button key="v" size="sm" variant={u.isVerified ? "outline" : "default"} onClick={() => toggle(u)}>
            {u.isVerified ? "Unverify" : "Verify"}
          </Button>
        ) : "-",
      ],
    }));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Manage Users</h1>
        <select value={role} onChange={(e) => setRole(e.target.value)} aria-label="Filter by role"
          className="rounded-md border bg-background px-3 py-2 text-sm capitalize">
          {["all", "user", "operator", "admin"].map((r) => <option key={r} value={r}>{r}</option>)}
        </select>
      </div>
      <DataTable head={["User", "Email", "Role", "District", "Joined", "Verification"]}
        rows={rows} error={error} empty="No users found." />
    </div>
  );
}