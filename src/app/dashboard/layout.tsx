import DashboardShell from "@/components/dashboard/DashboardShell";
import { getSession } from "@/lib/session";
import DashboardLayoutClientGuard from "./DashboardLayoutClientGuard";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  const user = session?.user;

  if (!user) {
    return <DashboardLayoutClientGuard>{children}</DashboardLayoutClientGuard>;
  }

  const { name, role, image } = user;
  return (
    <DashboardShell user={{ name, image, role: role ?? "user" }}>
      {children}
    </DashboardShell>
  );
}