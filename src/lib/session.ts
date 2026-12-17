import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";

export async function requireUser() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");
  return session.user;
}

export async function requireRole(role: "user" | "operator" | "admin") {
  const user = await requireUser();
  if (user.role !== role) redirect("/dashboard");
  return user;
}