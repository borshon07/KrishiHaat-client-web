"use client";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { api } from "@/lib/api";

type Row = {
  _id: string; name: string; email: string; image?: string; role: string;
  district?: string; farmName?: string; isVerified?: boolean; createdAt: string;
};

export default function UsersPage() {
  const [users, setUsers] = useState<Row[] | null>(null);
  const [role, setRole] = useState("all");

  const load = useCallback(
    () =>
      api<Row[]>("/api/admin/users")
        .then(setUsers)
        .catch((e: Error) => {
          setUsers([]);
          toast.error(e.message);
        }),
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

  const rows = users?.filter((u) => role === "all" || u.role === role);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Manage Users</h1>
        <select value={role} onChange={(e) => setRole(e.target.value)} aria-label="Filter by role"
          className="rounded-md border bg-background px-3 py-2 text-sm">
          <option value="all">All roles</option>
          <option value="user">User</option>
          <option value="operator">Operator</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      {!rows ? (
        <div className="h-40 animate-pulse rounded-lg bg-muted" />
      ) : rows.length === 0 ? (
        <p className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">No users found.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>District</TableHead>
                <TableHead>Joined</TableHead>
                <TableHead>Verification</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((u) => (
                <TableRow key={u._id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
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
                        <p className="text-xs text-muted-foreground">{u.email}</p>
                        {u.farmName && <p className="text-xs">{u.farmName}</p>}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="capitalize">{u.role}</TableCell>
                  <TableCell>{u.district || "-"}</TableCell>
                  <TableCell>{new Date(u.createdAt).toLocaleDateString("en-GB")}</TableCell>
                  <TableCell>
                    {u.role === "operator" ? (
                      <Button size="sm" variant={u.isVerified ? "outline" : "default"} onClick={() => toggle(u)}>
                        {u.isVerified ? "Unverify" : "Verify"}
                      </Button>
                    ) : "-"}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}