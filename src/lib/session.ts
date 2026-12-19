import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";

const getSession = cache(async () => {
  const requestHeaders = await headers();
  try {
    return await auth.api.getSession({ headers: requestHeaders });
  } catch {
    
    return await auth.api.getSession({ headers: requestHeaders });
  }
});
export async function requireUser() {
  const session = await getSession();
  if (!session) redirect("/login");
  return session.user;
}

export async function requireRole(role: "user" | "operator" | "admin") {
  const user = await requireUser();
  if (user.role !== role) redirect("/dashboard");
  return user;
}
