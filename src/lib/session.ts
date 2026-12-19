import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Returns the current session, or null if the visitor is really logged out.
 * A logged-in visitor (session cookie present) is never treated as logged out
 * because of a short database hiccup: we retry first, then show the error page.
 */
export const getSession = cache(async () => {
  const requestHeaders = await headers();
  const hasCookie = (requestHeaders.get("cookie") ?? "").includes("session_token");

  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const session = await auth.api.getSession({ headers: requestHeaders });
      if (session?.user || !hasCookie) return session;
    } catch (error) {
      console.error(`[session] attempt ${attempt} failed:`, error);
      if (attempt === 3) throw error;
    }
    if (attempt < 3) await wait(300 * attempt);
  }
  return null;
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