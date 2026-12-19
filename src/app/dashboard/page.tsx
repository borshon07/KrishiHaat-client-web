import { redirect } from "next/navigation";
import { requireUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function DashboardIndexPage() {
  const user = await requireUser();

  if (user.role === "admin") redirect("/dashboard/admin");
  if (user.role === "operator") redirect("/dashboard/operator");
  redirect("/dashboard/user");
}