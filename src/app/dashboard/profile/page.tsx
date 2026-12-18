"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";
import { districts } from "@/lib/districts";
import Image from "next/image";

async function upload(file: File) {
  const body = new FormData();
  body.append("image", file);
  const res = await fetch(
    `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`,
    {
      method: "POST",
      body,
    },
  );
  const json = await res.json();
  if (!res.ok) throw new Error("Photo upload failed");
  return json.data.url as string;
}

export default function ProfilePage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [busy, setBusy] = useState(false);

  if (isPending || !session)
    return <div className="h-64 animate-pulse rounded-xl bg-muted" />;
  const user = session.user;

  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const text = (key: string) => String(form.get(key) ?? "").trim();
    const photo = form.get("photo") as File;
    setBusy(true);
    try {
      const image = photo.size ? await upload(photo) : undefined;
      const { error } = await authClient.updateUser({
        name: text("name"),
        phone: text("phone"),
        district: text("district"),
        address: text("address"),
        ...(user.role === "operator" && { farmName: text("farmName") }),
        ...(image && { image }),
      });
      if (error) throw new Error(error.message || "Update failed");
      toast.success("Profile updated");
      router.refresh();
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={save} className="mx-auto max-w-lg space-y-4">
      <h1 className="text-2xl font-bold">Profile</h1>
      <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-green-700 text-2xl text-white">
        {user.image ? (
          <Image src={user.image} alt={user.name} width={40} height={40} className="h-10 w-10 shrink-0 rounded-md object-cover" />
        ) : (
          user.name.charAt(0).toUpperCase()
        )}
      </div>
      <Input name="photo" type="file" accept="image/*" aria-label="Photo" />
      <Input value={user.email} readOnly aria-label="Email" />
      <Input
        value={user.role ?? "user"}
        readOnly
        aria-label="Role"
        className="capitalize"
      />
      <Input name="name" defaultValue={user.name} placeholder="Name" required />
      <Input
        name="phone"
        type="tel"
        defaultValue={user.phone ?? ""}
        placeholder="Phone"
      />
      <select
        name="district"
        defaultValue={user.district ?? ""}
        aria-label="District"
        className="w-full rounded-md border bg-background px-3 py-2 text-sm"
      >
        <option value="">Select district</option>
        {districts.map((d) => (
          <option key={d}>{d}</option>
        ))}
      </select>
      <Input
        name="address"
        defaultValue={user.address ?? ""}
        placeholder="Address"
      />
      {user.role === "operator" && (
        <Input
          name="farmName"
          defaultValue={user.farmName ?? ""}
          placeholder="Farm / Group Name"
          required
        />
      )}
      <Button type="submit" disabled={busy} className="w-full">
        {busy ? "Saving..." : "Save profile"}
      </Button>
    </form>
  );
}
