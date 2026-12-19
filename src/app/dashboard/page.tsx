import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import DashboardClientFallback from "./DashboardClientFallback";

export const dynamic = "force-dynamic";

export default async function DashboardIndexPage() {
  const session = await getSession();
  const role = session?.user?.role;

  if (role === "admin") redirect("/dashboard/admin");
  if (role === "operator") redirect("/dashboard/operator");
  if (role === "user") redirect("/dashboard/user");

  return <DashboardClientFallback />;
}