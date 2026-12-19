import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";

const getSession = cache(async () => {
  const requestHeaders = await headers();
  try {
    return await auth.api.getSession({ headers: requestHeaders });
  } catch (err) {
    console.error("Session check failed (attempt 1):", err);
    await new Promise((r) => setTimeout(r, 150));
    try {
      return await auth.api.getSession({ headers: requestHeaders });
    } catch (err2) {
      console.error("Session check failed (attempt 2):", err2);
      return null;
    }
  }
});

export async function requireUser() {
  const session = await getSession();
  if (!session?.user) redirect("/login");
  return session.user;
}

export async function requireRole(role: "user" | "operator" | "admin") {
  const user = await requireUser();
  if (user.role !== role) redirect("/dashboard");
  return user;
}