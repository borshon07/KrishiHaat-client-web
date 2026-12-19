import { auth } from "@/lib/auth";

export const dynamic = "force-dynamic";

const clean = (text: string) => text.replace(/mongodb(\+srv)?:\/\/\S+/g, "[hidden]");

export async function GET(request: Request) {
  const started = Date.now();
  const cookieHeader = request.headers.get("cookie") ?? "";

  const out: Record<string, unknown> = {
    hasSessionCookie: cookieHeader.includes("better-auth.session_token"),
    hasCookieCache: cookieHeader.includes("better-auth.session_data"),
  };

  try {
    const session = await auth.api.getSession({ headers: request.headers });
    out.ok = true;
    out.loggedIn = Boolean(session);
    out.role = session?.user.role ?? null;
    out.userId = session?.user.id ?? null;
  } catch (error) {
    out.ok = false;
    out.error = clean(String(error));
    out.stack = clean(
      String((error as Error).stack ?? "")
        .split("\n")
        .slice(0, 8)
        .join("\n")
    );
  }

  out.ms = Date.now() - started;
  return Response.json(out);
}