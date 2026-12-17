"use client";
import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

type Answer = { reply: string; batches: { _id: string; title: string }[] };

export default function AssistantPage() {
  const { data: session, isPending } = authClient.useSession();
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setAnswer(null);
    try {
      setAnswer(await api<Answer>("/api/ai/assistant", { method: "POST", body: JSON.stringify({ question }) }));
    } catch (err) {
      setError((err as Error).message);
      toast.error((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-4 px-4 py-10">
      <h1 className="text-3xl font-bold">Harvest Assistant</h1>
      <p className="text-muted-foreground">Ask what is in season and which batch suits you.</p>

      {isPending ? (
        <div className="h-32 animate-pulse rounded-lg bg-muted" />
      ) : !session ? (
        <Link href="/login?redirect=/ai-assistant" className="inline-block rounded-lg bg-green-700 px-5 py-2 text-white">
          Login to ask
        </Link>
      ) : session.user.role !== "user" ? (
        <p>The assistant is for buyer accounts.</p>
      ) : (
        <form onSubmit={submit} className="space-y-3">
          <textarea value={question} onChange={(e) => setQuestion(e.target.value)} rows={3} maxLength={500} required
            placeholder="I need 10 kg of good mango in Dhaka this month"
            className="w-full rounded-lg border bg-background p-3" />
          <Button type="submit" disabled={busy || !question.trim()}>
            {busy ? "Thinking..." : "Ask"}
          </Button>
        </form>
      )}

      {busy && <div className="h-24 animate-pulse rounded-lg bg-muted" />}
      {error && <p className="rounded-lg border border-red-300 p-4 text-red-600">{error}</p>}
      {answer && (
        <div className="space-y-3 rounded-lg border p-4">
          <p className="whitespace-pre-wrap leading-7">{answer.reply}</p>
          {answer.batches.map((b) => (
            <Link key={b._id} href={`/batches/${b._id}`} className="block text-green-700 underline dark:text-green-400">
              View {b.title}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}