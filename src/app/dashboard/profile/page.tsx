"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { toast } from "sonner";
import {
  BadgeCheck,
  CalendarDays,
  Camera,
  Clock,
  House,
  LoaderCircle,
  Lock,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Save,
  ShieldCheck,
  Sprout,
  User as UserIcon,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { authClient } from "@/lib/auth-client";
import { districts } from "@/lib/districts";

type SessionUser = NonNullable<
  ReturnType<typeof authClient.useSession>["data"]
>["user"];

type Values = {
  name: string;
  phone: string;
  district: string;
  address: string;
  farmName: string;
};

type Errors = Partial<Record<keyof Values, string>>;

const MAX_PHOTO_MB = 5;
const PHONE_PATTERN = /^(\+?88)?01[3-9]\d{8}$/;

const selectClass =
  "h-9 w-full appearance-none rounded-lg border border-input bg-transparent pl-9 pr-3 text-sm outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30 [&>option]:bg-background [&>option]:text-foreground";

async function uploadPhoto(file: File) {
  const key = process.env.NEXT_PUBLIC_IMGBB_API_KEY;
  if (!key) {
    throw new Error(
      "Photo upload is not set up. Add NEXT_PUBLIC_IMGBB_API_KEY and redeploy.",
    );
  }

  const body = new FormData();
  body.append("image", file);
  const res = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, {
    method: "POST",
    body,
  });
  const json = await res.json().catch(() => null);

  if (!res.ok || !json?.data?.url) {
    const reason = json?.error?.message;
    throw new Error(
      reason ? `Photo upload failed: ${reason}` : "Photo upload failed",
    );
  }
  return json.data.url as string;
}

function valuesFrom(user: SessionUser): Values {
  return {
    name: user.name ?? "",
    phone: user.phone ?? "",
    district: user.district ?? "",
    address: user.address ?? "",
    farmName: user.farmName ?? "",
  };
}

function Field({
  id,
  label,
  icon: Icon,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  icon: LucideIcon;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        <Icon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        {children}
      </div>
      {error ? (
        <p className="text-xs text-destructive">{error}</p>
      ) : hint ? (
        <p className="text-xs text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  );
}

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <Card className="gap-0 py-0">
      <div className="border-b px-5 py-4">
        <h2 className="font-semibold">{title}</h2>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <div className="grid gap-4 p-5 sm:grid-cols-2">{children}</div>
    </Card>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
        <Icon className="size-4" />
      </span>
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="truncate text-sm font-medium">{value}</p>
      </div>
    </div>
  );
}

function ProfileSkeleton() {
  return (
    <div className="mx-auto w-full max-w-4xl space-y-6">
      <Skeleton className="h-64 w-full rounded-xl" />
      <div className="grid gap-6 lg:grid-cols-3">
        <Skeleton className="h-72 rounded-xl lg:col-span-2" />
        <Skeleton className="h-72 rounded-xl" />
      </div>
    </div>
  );
}

function ProfileForm({ user }: { user: SessionUser }) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);

  const isOperator = user.role === "operator";
  const isVerified = Boolean((user as { isVerified?: boolean }).isVerified);
  const role = user.role ?? "user";

  const [saved, setSaved] = useState<Values>(() => valuesFrom(user));
  const [values, setValues] = useState<Values>(saved);
  const [errors, setErrors] = useState<Errors>({});
  const [photo, setPhoto] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // free the temporary preview URL when it changes or the page closes
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const dirty =
    photo !== null ||
    (Object.keys(values) as (keyof Values)[]).some(
      (k) => values[k] !== saved[k],
    );

  function update(key: keyof Values) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setValues((v) => ({ ...v, [key]: e.target.value }));
      setErrors((er) => ({ ...er, [key]: undefined }));
    };
  }

  function pickPhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please choose an image file");
      return;
    }
    if (file.size > MAX_PHOTO_MB * 1024 * 1024) {
      toast.error(`Photo must be smaller than ${MAX_PHOTO_MB} MB`);
      return;
    }
    setPhoto(file);
    setPreview(URL.createObjectURL(file));
  }

  function reset() {
    setValues(saved);
    setErrors({});
    setPhoto(null);
    setPreview(null);
  }

  function validate() {
    const next: Errors = {};
    if (!values.name.trim()) next.name = "Name is required";
    if (values.phone.trim() && !PHONE_PATTERN.test(values.phone.trim()))
      next.phone = "Enter a valid number, e.g. 01712345678";
    if (isOperator && !values.farmName.trim())
      next.farmName = "Farm / group name is required";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;
    setBusy(true);
    try {
      const image = photo ? await uploadPhoto(photo) : undefined;
      const clean: Values = {
        name: values.name.trim(),
        phone: values.phone.trim(),
        district: values.district,
        address: values.address.trim(),
        farmName: values.farmName.trim(),
      };
      const { error } = await authClient.updateUser({
        name: clean.name,
        phone: clean.phone,
        district: clean.district,
        address: clean.address,
        ...(isOperator && { farmName: clean.farmName }),
        ...(image && { image }),
      });
      if (error) throw new Error(error.message || "Update failed");
      toast.success("Profile updated");
      setSaved(clean);
      setValues(clean);
      setPhoto(null);
      router.refresh();
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const shownImage = preview ?? user.image ?? null;
  const memberSince = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-GB", {
        month: "long",
        year: "numeric",
      })
    : "-";

  return (
    <motion.form
      onSubmit={save}
      noValidate
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="mx-auto w-full max-w-4xl space-y-6"
    >
      {/* Header card */}
      <Card className="gap-0 overflow-hidden py-0">
        <div className="h-32 bg-gradient-to-br from-primary via-primary/80 to-emerald-500/70" />
        <div className="px-5 pb-5 sm:px-6">
          <div className="-mt-14 flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
            <div className="relative size-28 shrink-0">
              <div className="relative size-28 overflow-hidden rounded-full bg-primary text-4xl font-semibold text-primary-foreground ring-4 ring-card">
                {shownImage ? (
                  preview ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={preview}
                      alt="New profile photo preview"
                      className="size-full object-cover"
                    />
                  ) : (
                    <Image
                      src={shownImage}
                      alt={user.name}
                      fill
                      sizes="112px"
                      className="object-cover"
                    />
                  )
                ) : (
                  <span className="flex size-full items-center justify-center">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                aria-label="Change profile photo"
                className="absolute right-0 bottom-0 flex size-9 items-center justify-center rounded-full border bg-card text-foreground shadow-sm transition hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
              >
                <Camera className="size-4" />
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                onChange={pickPhoto}
                className="sr-only"
                tabIndex={-1}
                aria-hidden
              />
            </div>

            <div className="min-w-0 flex-1 space-y-1.5 sm:pt-16">
              <h1 className="truncate text-2xl font-bold tracking-tight">
                {user.name}
              </h1>
              <p className="truncate text-sm text-muted-foreground">
                {user.email}
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary capitalize">
                  <ShieldCheck className="size-3.5" />
                  {role}
                </span>
                {isOperator &&
                  (isVerified ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      <BadgeCheck className="size-3.5" />
                      Verified
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-xs font-medium text-amber-700 dark:text-amber-400">
                      <Clock className="size-3.5" />
                      Pending verification
                    </span>
                  ))}
              </div>
            </div>
          </div>

          {photo && (
            <p className="mt-4 flex flex-wrap items-center gap-2 rounded-lg bg-muted px-3 py-2 text-sm">
              <Camera className="size-4 text-muted-foreground" />
              <span className="truncate">New photo selected: {photo.name}</span>
              <button
                type="button"
                onClick={() => {
                  setPhoto(null);
                  setPreview(null);
                }}
                className="ml-auto text-xs font-medium text-primary hover:underline"
              >
                Undo
              </button>
            </p>
          )}
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Section
            title="Personal information"
            description="How you appear across KrishiHaat."
          >
            <Field
              id="name"
              label="Full name"
              icon={UserIcon}
              error={errors.name}
            >
              <Input
                id="name"
                value={values.name}
                onChange={update("name")}
                placeholder="Your full name"
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                className="h-9 pl-9"
              />
            </Field>
            <Field
              id="phone"
              label="Phone"
              icon={Phone}
              error={errors.phone}
              hint="Used by farmers and buyers for delivery."
            >
              <Input
                id="phone"
                type="tel"
                value={values.phone}
                onChange={update("phone")}
                placeholder="01XXXXXXXXX"
                autoComplete="tel"
                aria-invalid={Boolean(errors.phone)}
                className="h-9 pl-9"
              />
            </Field>
          </Section>

          <Section
            title={isOperator ? "Farm location" : "Delivery location"}
            description={
              isOperator
                ? "Where your farm or group is based."
                : "Your default delivery area."
            }
          >
            <Field id="district" label="District" icon={MapPin}>
              <select
                id="district"
                value={values.district}
                onChange={update("district")}
                className={selectClass}
              >
                <option value="">Select district</option>
                {districts.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </Field>
            <Field
              id="address"
              label={isOperator ? "Farm address" : "Delivery address"}
              icon={House}
            >
              <Input
                id="address"
                value={values.address}
                onChange={update("address")}
                placeholder="Village / road / area"
                autoComplete="street-address"
                className="h-9 pl-9"
              />
            </Field>
            {isOperator && (
              <div className="sm:col-span-2">
                <Field
                  id="farmName"
                  label="Farm / group name"
                  icon={Sprout}
                  error={errors.farmName}
                  hint="Shown to buyers on every batch you publish."
                >
                  <Input
                    id="farmName"
                    value={values.farmName}
                    onChange={update("farmName")}
                    placeholder="e.g. Barind Mango Growers"
                    aria-invalid={Boolean(errors.farmName)}
                    className="h-9 pl-9"
                  />
                </Field>
              </div>
            )}
          </Section>
        </div>

        {/* Account card (read only) */}
        <Card className="h-fit gap-0 py-0">
          <div className="border-b px-5 py-4">
            <h2 className="flex items-center gap-2 font-semibold">
              <Lock className="size-4 text-muted-foreground" />
              Account
            </h2>
            <p className="text-sm text-muted-foreground">
              These details cannot be changed.
            </p>
          </div>
          <div className="space-y-4 p-5">
            <InfoRow icon={Mail} label="Email" value={user.email} />
            <InfoRow
              icon={ShieldCheck}
              label="Role"
              value={role.charAt(0).toUpperCase() + role.slice(1)}
            />
            <InfoRow
              icon={CalendarDays}
              label="Member since"
              value={memberSince}
            />
            {isOperator && !isVerified && (
              <p className="rounded-lg bg-amber-500/10 p-3 text-xs leading-relaxed text-amber-800 dark:text-amber-300">
                Your account is waiting for admin verification. You can create
                batches after you are verified.
              </p>
            )}
          </div>
        </Card>
      </div>

      {/* Action bar */}
      <div className="sticky bottom-4 z-10 flex items-center justify-between gap-3 rounded-xl border bg-card/90 px-4 py-3 shadow-lg backdrop-blur">
        <p className="text-sm text-muted-foreground">
          {dirty ? "You have unsaved changes" : "All changes saved"}
        </p>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={reset}
            disabled={!dirty || busy}
          >
            <RotateCcw />
            Reset
          </Button>
          <Button type="submit" disabled={!dirty || busy}>
            {busy ? <LoaderCircle className="animate-spin" /> : <Save />}
            {busy ? "Saving..." : "Save changes"}
          </Button>
        </div>
      </div>
    </motion.form>
  );
}

export default function ProfilePage() {
  const { data: session, isPending } = authClient.useSession();
  if (isPending || !session) return <ProfileSkeleton />;
  return <ProfileForm key={session.user.id} user={session.user} />;
}
