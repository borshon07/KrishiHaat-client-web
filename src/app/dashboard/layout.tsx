import { redirect } from "next/navigation";
import DashboardShell from "@/components/dashboard/DashboardShell";
import { requireUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  if (!user) redirect("/login");

  const { name, role, image } = user;
  return <DashboardShell user={{ name, image, role: role ?? "user" }}>{children}</DashboardShell>;
}