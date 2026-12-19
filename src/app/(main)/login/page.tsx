"use client";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

const input = "w-full rounded-lg border border-gray-300 px-3 py-2";

function LoginForm() {
  const rawTarget = useSearchParams().get("redirect") ?? "";
  const cleaned = rawTarget.replace(/^\/login(?=\/|$)/, "");
  const isSafePath =
    /^\/(?![\/\\])/.test(cleaned) &&
    !cleaned.startsWith("/login") &&
    !cleaned.startsWith("/register");
  const next = isSafePath ? cleaned : "/dashboard";

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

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
    window.location.replace(next);
  }

  async function handleGoogle() {
    setLoading(true);
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: next,
    });
    setLoading(false);
    if (error) toast.error(error.message || "Google login failed");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto my-10 max-w-md space-y-4 p-4"
    >
      <h1 className="text-3xl font-bold text-green-700">Login</h1>
      <input
        name="email"
        type="email"
        placeholder="Email"
        required
        className={input}
      />

      <div className="relative">
        <input
          name="password"
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          required
          className={`${input} pr-10`}
        />
        <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          aria-label={showPassword ? "Hide password" : "Show password"}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
        >
          {showPassword ? (
            <EyeOff className="h-4 w-4" />
          ) : (
            <Eye className="h-4 w-4" />
          )}
        </button>
      </div>

      <button
        disabled={loading}
        className="w-full rounded-lg bg-green-700 py-2 text-white disabled:opacity-60"
      >
        {loading ? "Please wait..." : "Login"}
      </button>
      <button
        type="button"
        disabled={loading}
        onClick={handleGoogle}
        className="w-full rounded-lg border border-gray-300 py-2 disabled:opacity-60"
      >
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
