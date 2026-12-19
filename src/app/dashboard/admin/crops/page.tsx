"use client";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
import Image from "next/image";
type Crop = {
  _id: string;
  name: string;
  category: string;
  image: string;
  season: string;
  description: string;
  isActive: boolean;
};

const categories = [
  "Fruit",
  "Vegetable",
  "Rice & Grain",
  "Fish",
  "Honey & Dairy",
  "Spice",
];
const field = "w-full rounded-md border bg-background px-3 py-2 text-sm";

export default function CropsPage() {
  const [crops, setCrops] = useState<Crop[] | null>(null);
  const [form, setForm] = useState<Partial<Crop> | null>(null);
  const [toDelete, setToDelete] = useState<Crop | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(
    () =>
      api<Crop[]>("/api/crops")
        .then(setCrops)
        .catch((e: Error) => {
          setCrops([]);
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
    message: string,
    body?: object,
  ) {
    setBusy(true);
    try {
      await api(path, { method, body: body && JSON.stringify(body) });
      toast.success(message);
      setForm(null);
      await load();
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    if (form?._id) run(`/api/crops/${form._id}`, "PATCH", "Crop updated", data);
    else run("/api/crops", "POST", "Crop added", data);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Manage Crops</h1>
        <Button onClick={() => setForm({})}>Add crop</Button>
      </div>

      {!crops ? (
        <div className="h-40 animate-pulse rounded-lg bg-muted" />
      ) : crops.length === 0 ? (
        <p className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
          No crops yet. Add your first crop.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Crop</TableHead>
                <TableHead className="hidden md:table-cell">Category</TableHead>
                <TableHead className="hidden lg:table-cell">Season</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {crops.map((c) => (
                <TableRow key={c._id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Image
                        src={c.image}
                        alt={c.name}
                        width={40}
                        height={40}
                        className="h-10 w-10 shrink-0 rounded-md object-cover"
                      />
                      <span className="font-medium">{c.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {c.category}
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">
                    {c.season}
                  </TableCell>
                  <TableCell>
                    <span
                      className={`rounded-full px-2 py-1 text-xs ${c.isActive ? "bg-green-100 text-green-800" : "bg-gray-200 text-gray-700"}`}
                    >
                      {c.isActive ? "Active" : "Inactive"}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setForm(c)}
                      >
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={busy}
                        onClick={() =>
                          run(
                            `/api/crops/${c._id}`,
                            "PATCH",
                            "Status updated",
                            { isActive: !c.isActive },
                          )
                        }
                      >
                        {c.isActive ? "Deactivate" : "Activate"}
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => setToDelete(c)}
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

      <Dialog open={!!form} onOpenChange={(o) => !o && setForm(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{form?._id ? "Edit crop" : "Add crop"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={save} className="space-y-3">
            <Input
              name="name"
              placeholder="Crop name"
              defaultValue={form?.name}
              required
            />
            <select
              name="category"
              defaultValue={form?.category ?? categories[0]}
              className={field}
            >
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <Input
              name="image"
              type="url"
              placeholder="Image URL"
              defaultValue={form?.image}
              required
            />
            <Input
              name="season"
              placeholder="Season, e.g. May to July"
              defaultValue={form?.season}
              required
            />
            <textarea
              name="description"
              placeholder="Short description"
              rows={3}
              defaultValue={form?.description}
              required
              className={field}
            />
            <Button type="submit" disabled={busy} className="w-full">
              {busy ? "Saving..." : "Save crop"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={!!toDelete} onOpenChange={(o) => !o && setToDelete(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete {toDelete?.name}?</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            This cannot be undone.
          </p>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setToDelete(null)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              disabled={busy}
              onClick={async () => {
                await run(
                  `/api/crops/${toDelete!._id}`,
                  "DELETE",
                  "Crop deleted",
                );
                setToDelete(null);
              }}
            >
              Delete
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
