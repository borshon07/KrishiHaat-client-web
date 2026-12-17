"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { districts } from "@/lib/districts";

const input = "w-full rounded-lg border border-gray-300 px-3 py-2";

export default function RegisterPage() {
  const router = useRouter();
  const [role, setRole] = useState("user");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (!/^(?=.*[a-z])(?=.*[A-Z]).{6,}$/.test(data.password)) {
      return setError("Min 6 characters, with an uppercase and a lowercase letter");
    }
    setError("");
    setLoading(true);
    const res = await authClient.signUp.email({
      name: data.name,
      email: data.email,
      password: data.password,
      phone: data.phone,
      district: data.district,
      farmName: data.farmName,
      role,
    });
    setLoading(false);
    if (res.error) return toast.error(res.error.message || "Registration failed");
    toast.success("Account created");
    router.push("/dashboard");
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto my-10 max-w-md space-y-4 p-4">
      <h1 className="text-3xl font-bold text-green-700">Create account</h1>
      <input name="name" placeholder="Full Name" required className={input} />
      <input name="email" type="email" placeholder="Email" required className={input} />
      <input name="password" type="password" placeholder="Password" required className={input} />
      {error && <p className="text-sm text-red-600">{error}</p>}
      <input name="phone" type="tel" placeholder="Phone" required className={input} />
      <select name="district" required defaultValue="" className={input}>
        <option value="" disabled>Select district</option>
        {districts.map((d) => <option key={d}>{d}</option>)}
      </select>
      <select value={role} onChange={(e) => setRole(e.target.value)} className={input}>
        <option value="user">User (Buyer)</option>
        <option value="operator">Operator (Farmer group)</option>
      </select>
      {role === "operator" && (
        <input name="farmName" placeholder="Farm / Group Name" required className={input} />
      )}
      <button disabled={loading} className="w-full rounded-lg bg-green-700 py-2 text-white disabled:opacity-60">
        {loading ? "Please wait..." : "Register"}
      </button>
    </form>
  );
}