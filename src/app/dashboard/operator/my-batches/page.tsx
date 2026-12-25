"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { toast } from "sonner";
import AddBatchForm from "@/components/dashboard/AddBatchForm";
import DataTable from "@/components/dashboard/DataTable";
import PageHeader from "@/components/dashboard/PageHeader";
import StatusBadge from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { api } from "@/lib/api";
import type { Batch } from "@/types/batch";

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

  async function run(path: string, method: string, done: string, body?: object) {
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
    <div className="space-y-5">
      <PageHeader title="My Batches" note="Manage harvests and delivery status" />

      <DataTable
        head={["Batch", "Harvest", "Sold / Total", "Price/kg", "Status", "Actions"]}
        empty={
          <>
            No batches yet.{" "}
            <Link href="/dashboard/operator/add-batch" className="underline">Add your first batch</Link>
          </>
        }
        rows={batches?.map((b) => {
          const setStatus = (status: string, done: string) =>
            run(`/api/batches/${b._id}/status`, "PATCH", done, { status });
          return {
            key: b._id,
            cells: [
              <div key="t" className="flex items-center gap-3">
                <Image src={b.image} alt={b.title} width={44} height={44} className="h-11 w-11 rounded-lg object-cover" />
                <div>
                  <p className="font-medium">{b.title}</p>
                  <p className="text-xs text-muted-foreground">{b.cropName}</p>
                </div>
              </div>,
              new Date(b.harvestDate).toLocaleDateString("en-GB"),
              `${b.totalKg - b.availableKg} / ${b.totalKg} kg`,
              `৳${b.pricePerKg}`,
              <StatusBadge key="s" status={b.status} />,
              <div key="a" className="flex flex-wrap items-center justify-end gap-2 md:justify-start">
                <Link href={`/dashboard/operator/my-batches/${b._id}`} className="text-sm text-primary underline">
                  View Orders
                </Link>
                {b.status === "open" && (
                  <>
                    <Button size="sm" variant="outline" onClick={() => setEditing(b)}>Edit</Button>
                    <Button size="sm" disabled={busy} onClick={() => setStatus("dispatched", "Marked dispatched")}>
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
                  <Button size="sm" disabled={busy} onClick={() => setStatus("delivered", "Marked delivered")}>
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
              </div>,
            ],
          };
        })}
      />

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
            <Button variant="outline" onClick={() => setConfirm(null)}>Go back</Button>
            <Button
              variant="destructive"
              disabled={busy}
              onClick={() => confirm && run(confirm.path, confirm.method, confirm.done, confirm.body)}
            >
              Confirm
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}