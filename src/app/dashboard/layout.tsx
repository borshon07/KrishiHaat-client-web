import DashboardShell from "@/components/dashboard/DashboardShell";
import { requireUser } from "@/lib/session";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { name, role, image } = await requireUser();
  return <DashboardShell user={{ name, image, role: role ?? "user" }}>{children}</DashboardShell>;
}