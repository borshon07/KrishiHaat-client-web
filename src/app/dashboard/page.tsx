import { redirect } from "next/navigation";
import { requireUser } from "@/lib/session";

export default async function DashboardPage() {
  const user = await requireUser();
  const role = user.role === "admin" || user.role === "operator" ? user.role : "user";
  redirect(`/dashboard/${role}`);
}