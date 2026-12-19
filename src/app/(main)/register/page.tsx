"use client";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { districts } from "@/lib/districts";
import { blockEnterOnTouch } from "@/lib/touch";

const input = "w-full rounded-lg border border-gray-300 px-3 py-2";

export default function RegisterPage() {
  const [role, setRole] = useState("user");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<
      string,
      string
    >;
    if (!/^(?=.*[a-z])(?=.*[A-Z]).{6,}$/.test(data.password)) {
      return setError(
        "Min 6 characters, with an uppercase and a lowercase letter",
      );
    }
    setError("");
    setLoading(true);
    const res = await authClient.signUp.email({
      name: data.name,
      email: data.email,
      password: data.password,
      phone: data.phone,
      district: data.district,
      farmName: role === "operator" ? data.farmName : "",
      role,
    });
    setLoading(false);
    if (res.error)
      return toast.error(res.error.message || "Registration failed");
    toast.success("Account created");
    
    /// eslint-disable-next-line @next/next/no-location-assign-relative-destination 
    window.location.replace("/dashboard");
  }

  return (
    <form
      onSubmit={handleSubmit}
      onKeyDown={blockEnterOnTouch}
      className="mx-auto my-10 max-w-md space-y-4 p-4"
    >
      <h1 className="text-3xl font-bold text-green-700">Create account</h1>
      <input name="name" placeholder="Full Name" required className={input} />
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

      {error && <p className="text-sm text-red-600">{error}</p>}
      <input
        name="phone"
        type="tel"
        placeholder="Phone"
        required
        className={input}
      />
      <select name="district" required defaultValue="" className={input}>
        <option value="" disabled>
          Select district
        </option>
        {districts.map((d) => (
          <option key={d}>{d}</option>
        ))}
      </select>
      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className={input}
      >
        <option value="user">User (Buyer)</option>
        <option value="operator">Operator (Farmer group)</option>
      </select>
      {role === "operator" && (
        <input
          name="farmName"
          placeholder="Farm / Group Name"
          required
          className={input}
        />
      )}
      <button
        disabled={loading}
        className="w-full rounded-lg bg-green-700 py-2 text-white disabled:opacity-60"
      >
        {loading ? "Please wait..." : "Register"}
      </button>
    </form>
  );
}
