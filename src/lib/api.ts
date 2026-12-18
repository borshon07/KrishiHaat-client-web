import { authClient } from "./auth-client";

let cached: { token: string; expires: number } | null = null;

async function getToken(fresh: boolean) {
  if (!fresh && cached && cached.expires > Date.now()) return cached.token;
  const { data } = await authClient.token();
  cached = data?.token ? { token: data.token, expires: Date.now() + 5 * 60_000 } : null;
  return data?.token;
}

async function send(path: string, options: RequestInit, fresh: boolean) {
  const token = await getToken(fresh);
  return fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  });
}

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  let res = await send(path, options, false);
  if (res.status === 401 || res.status === 403) res = await send(path, options, true);

  const body = await res.json().catch(() => null);
  if (!body) throw new Error("Server is not responding correctly. Please try again.");
  if (!res.ok) throw new Error(body.message || "Request failed");
  return body.data;
}