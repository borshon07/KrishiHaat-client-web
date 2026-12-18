"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import AddBatchForm from "@/components/dashboard/AddBatchForm";
import StatusBadge from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { api } from "@/lib/api";
import type { Batch } from "@/types/batch";
import Image from "next/image";

type Confirm = {
  title: string;
  text: string;
  path: string;
  method: string;
  body?: object;
  done: string;
};

export default function MyBatchesPage() {
  const [batches, setBatches] = useState<Batch[] | null>(null);
  const [editing, setEditing] = useState<Batch | null>(null);
  const [confirm, setConfirm] = useState<Confirm | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(
    () =>
      api<Batch[]>("/api/batches/mine")
        .then(setBatches)
        .catch((e: Error) => {
          setBatches([]);
          toast.error(e.message);
        }),
    [],
  );

  useEffect(() => {
    load();
  }, [load]);

  async function run(
    path: string,
    method: string,
    done: string,
    body?: object,
  ) {
    setBusy(true);
    try {
      await api(path, { method, body: body && JSON.stringify(body) });
      toast.success(done);
      await load();
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setBusy(false);
      setConfirm(null);
    }
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">My Batches</h1>

      {!batches ? (
        <div className="h-40 animate-pulse rounded-lg bg-muted" />
      ) : batches.length === 0 ? (
        <p className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
          No batches yet.{" "}
          <Link href="/dashboard/operator/add-batch" className="underline">
            Add your first batch
          </Link>
          .
        </p>
      ) : (
        <div className="overflow-x-auto rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Batch</TableHead>
                <TableHead>Harvest</TableHead>
                <TableHead>Sold / Total</TableHead>
                <TableHead>Price/kg</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {batches.map((b) => (
                <TableRow key={b._id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Image
                        src={b.image}
                        alt={b.title}
                        width={40}
                        height={40}
                        className="h-10 w-10 shrink-0 rounded-md object-cover"
                      />
                      <div>
                        <p className="font-medium">{b.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {b.cropName}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    {new Date(b.harvestDate).toLocaleDateString("en-GB")}
                  </TableCell>
                  <TableCell>
                    {b.totalKg - b.availableKg} / {b.totalKg} kg
                  </TableCell>
                  <TableCell>৳{b.pricePerKg}</TableCell>
                  <TableCell>
                    <StatusBadge status={b.status} />
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Link
                        href={`/dashboard/operator/my-batches/${b._id}`}
                        className="self-center text-sm underline"
                      >
                        View Orders
                      </Link>
                      {b.status === "open" && (
                        <>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setEditing(b)}
                          >
                            Edit
                          </Button>
                          <Button
                            size="sm"
                            disabled={busy}
                            onClick={() =>
                              run(
                                `/api/batches/${b._id}/status`,
                                "PATCH",
                                "Marked dispatched",
                                { status: "dispatched" },
                              )
                            }
                          >
                            Mark Dispatched
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() =>
                              setConfirm({
                                title: "Cancel this batch?",
                                text: "All paid orders will become Refund Pending. This cannot be undone.",
                                path: `/api/batches/${b._id}/status`,
                                method: "PATCH",
                                body: { status: "cancelled" },
                                done: "Batch cancelled",
                              })
                            }
                          >
                            Cancel Batch
                          </Button>
                        </>
                      )}
                      {b.status === "dispatched" && (
                        <Button
                          size="sm"
                          disabled={busy}
                          onClick={() =>
                            run(
                              `/api/batches/${b._id}/status`,
                              "PATCH",
                              "Marked delivered",
                              { status: "delivered" },
                            )
                          }
                        >
                          Mark Delivered
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() =>
                          setConfirm({
                            title: "Delete this batch?",
                            text: "This cannot be undone.",
                            path: `/api/batches/${b._id}`,
                            method: "DELETE",
                            done: "Batch deleted",
                          })
                        }
                      >
                        Delete
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
          <DialogHeader>
            <DialogTitle>Edit batch</DialogTitle>
          </DialogHeader>
          {editing && (
            <AddBatchForm
              name={editing.operatorName}
              email={editing.operatorEmail}
              farmName={editing.farmName}
              batch={editing}
              onDone={() => {
                setEditing(null);
                load();
              }}
            />
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={!!confirm} onOpenChange={(o) => !o && setConfirm(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{confirm?.title}</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">{confirm?.text}</p>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setConfirm(null)}>
              Go back
            </Button>
            <Button
              variant="destructive"
              disabled={busy}
              onClick={() =>
                confirm &&
                run(confirm.path, confirm.method, confirm.done, confirm.body)
              }
            >
              Confirm
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
