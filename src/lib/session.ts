import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";

export const getSession = cache(async () => {
  try {
    const requestHeaders = await headers();
    return await auth.api.getSession({ headers: requestHeaders });
  } catch (error) {
    console.error("[session] getSession error:", error);
    return null;
  }
});

export async function requireUser() {
  const session = await getSession();
  if (!session?.user) {
    redirect("/login");
  }
  return session.user;
}

export async function requireRole(role: "user" | "operator" | "admin") {
  const user = await requireUser();
  if (user.role !== role) {
    redirect("/dashboard");
  }
  return user;
}