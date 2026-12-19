import { auth } from "@/lib/auth";

export const dynamic = "force-dynamic";

const clean = (text: string) => text.replace(/mongodb(\+srv)?:\/\/\S+/g, "[hidden]");

export async function GET(request: Request) {
  const started = Date.now();
  const out: Record<string, unknown> = {
    hasSessionCookie: (request.headers.get("cookie") ?? "").includes("session_token"),
  };
  try {
    const session = await auth.api.getSession({ headers: request.headers });
    out.ok = true;
    out.role = session?.user.role ?? null;
    out.loggedIn = Boolean(session);
  } catch (error) {
    out.ok = false;
    out.error = clean(String(error));
    out.stack = clean(String((error as Error).stack ?? "").split("\n").slice(0, 8).join("\n"));
  }
  out.ms = Date.now() - started;
  return Response.json(out);
}