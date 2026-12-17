"use client";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

const input = "w-full rounded-lg border border-gray-300 px-3 py-2";

function LoginForm() {
  const router = useRouter();
  const target = useSearchParams().get("redirect") ?? "";
  const next = /^\/(?![\/\\])/.test(target) ? target : "/dashboard";
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setLoading(true);
    const { error } = await authClient.signIn.email({
      email: String(form.get("email")),
      password: String(form.get("password")),
    });
    setLoading(false);
    if (error) return toast.error(error.message || "Login failed");
    toast.success("Logged in");
    router.push(next);
  }

  async function handleGoogle() {
    const { error } = await authClient.signIn.social({ provider: "google", callbackURL: next });
    if (error) toast.error(error.message || "Google login failed");
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto my-10 max-w-md space-y-4 p-4">
      <h1 className="text-3xl font-bold text-green-700">Login</h1>
      <input name="email" type="email" placeholder="Email" required className={input} />
      <input name="password" type="password" placeholder="Password" required className={input} />
      <button disabled={loading} className="w-full rounded-lg bg-green-700 py-2 text-white disabled:opacity-60">
        {loading ? "Please wait..." : "Login"}
      </button>
      <button type="button" onClick={handleGoogle} className="w-full rounded-lg border border-gray-300 py-2">
        Continue with Google
      </button>
    </form>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}