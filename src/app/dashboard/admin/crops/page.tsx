"use client";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import DataTable from "@/components/dashboard/DataTable";
import PageHeader from "@/components/dashboard/PageHeader";
import StatusBadge from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";

type Crop = {
  _id: string;
  name: string;
  category: string;
  image: string;
  season: string;
  description: string;
  isActive: boolean;
};

const categories = ["Fruit", "Vegetable", "Rice & Grain", "Fish", "Honey & Dairy", "Spice"];
const field = "kh-field";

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

  async function run(path: string, method: string, message: string, body?: object) {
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
    <div className="space-y-5">
      <PageHeader title="Manage Crops" note="Crops that operators can create batches for">
        <Button onClick={() => setForm({})}>Add crop</Button>
      </PageHeader>

      <DataTable
        head={["Crop", "Category", "Season", "Status", "Actions"]}
        empty="No crops yet. Add your first crop."
        rows={crops?.map((c) => ({
          key: c._id,
          cells: [
            <div key="n" className="flex items-center gap-3">
              <Image src={c.image} alt={c.name} width={44} height={44} className="h-11 w-11 rounded-lg object-cover" />
              <span className="font-medium">{c.name}</span>
            </div>,
            c.category,
            c.season,
            <StatusBadge key="s" status={c.isActive ? "active" : "inactive"} />,
            <div key="a" className="flex flex-wrap justify-end gap-2 md:justify-start">
              <Button size="sm" variant="outline" onClick={() => setForm(c)}>Edit</Button>
              <Button
                size="sm"
                variant="outline"
                disabled={busy}
                onClick={() => run(`/api/crops/${c._id}`, "PATCH", "Status updated", { isActive: !c.isActive })}
              >
                {c.isActive ? "Deactivate" : "Activate"}
              </Button>
              <Button size="sm" variant="destructive" onClick={() => setToDelete(c)}>Delete</Button>
            </div>,
          ],
        }))}
      />

      <Dialog open={!!form} onOpenChange={(o) => !o && setForm(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{form?._id ? "Edit crop" : "Add crop"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={save} className="space-y-3">
            <Input name="name" placeholder="Crop name" defaultValue={form?.name} required />
            <select name="category" defaultValue={form?.category ?? categories[0]} className={field}>
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <Input name="image" type="url" placeholder="Image URL" defaultValue={form?.image} required />
            <Input name="season" placeholder="Season, e.g. May to July" defaultValue={form?.season} required />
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
          <p className="text-sm text-muted-foreground">This cannot be undone.</p>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setToDelete(null)}>Cancel</Button>
            <Button
              variant="destructive"
              disabled={busy}
              onClick={async () => {
                await run(`/api/crops/${toDelete!._id}`, "DELETE", "Crop deleted");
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