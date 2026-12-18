"use client";
import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Apple, ArrowRight, MapPin, RotateCcw, SendHorizontal, Sparkles, Truck, Wheat } from "lucide-react";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

type Answer = { reply: string; batches: { _id: string; title: string }[] };

const suggestions = [
  [Apple, "What fruits are in season right now?"],
  [MapPin, "10 kg Dinajpur mango batches"],
  [Wheat, "Best rice batches under ৳100/kg"],
  [Truck, "Which verified farms deliver to Dhaka?"],
] as const;

export default function AssistantPage() {
  const { data: session, isPending } = authClient.useSession();
  const [question, setQuestion] = useState("");
  const [asked, setAsked] = useState("");
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function ask(text: string) {
    const q = text.trim();
    if (!q || busy) return;
    setQuestion("");
    setAsked(q);
    setAnswer(null);
    setError("");
    setBusy(true);
    try {
      setAnswer(await api<Answer>("/api/ai/assistant", { method: "POST", body: JSON.stringify({ question: q }) }));
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  function reset() {
    setAsked("");
    setAnswer(null);
    setError("");
  }

  const isBuyer = session?.user.role === "user";

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
      <header className="mb-8 text-center">
        <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1D6038] text-white shadow-lg shadow-green-900/15">
          <Sparkles size={26} />
        </span>
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Harvest Assistant</h1>
        <p className="mt-2 text-muted-foreground">Ask what is in season and which batch suits you.</p>
      </header>

      {isPending ? (
        <div className="h-40 animate-pulse rounded-2xl bg-muted" />
      ) : !session ? (
        <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-[var(--kh-shadow-soft)]">
          <p className="mb-4 text-muted-foreground">Login with a buyer account to ask the assistant.</p>
          <Link href="/login?redirect=/ai-assistant"
            className="inline-block rounded-full bg-[#1D6038] px-7 py-3 text-sm font-semibold text-white hover:bg-[#174B2C]">
            Login to ask
          </Link>
        </div>
      ) : !isBuyer ? (
        <p className="rounded-2xl border border-dashed p-8 text-center text-muted-foreground">
          The assistant is for buyer accounts.
        </p>
      ) : (
        <div className="space-y-6">
          {!asked ? (
            <div>
              <p className="mb-3 text-sm font-medium text-muted-foreground">Try asking</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {suggestions.map(([Icon, text], i) => (
                  <motion.button
                    key={text}
                    type="button"
                    onClick={() => ask(text)}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.07 }}
                    className="group flex items-center gap-3 rounded-2xl border border-border bg-card p-4 text-left shadow-[var(--kh-shadow-soft)] transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                      <Icon size={18} />
                    </span>
                    <span className="flex-1 text-sm font-medium">{text}</span>
                    <ArrowRight size={16} className="shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
                  </motion.button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-[#1D6038] px-4 py-3 text-sm text-white">
                {asked}
              </div>

              <div className="flex gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  <Sparkles size={16} />
                </span>
                <div className="min-w-0 flex-1 rounded-2xl rounded-tl-md border border-border bg-card px-4 py-3 shadow-[var(--kh-shadow-soft)]">
                  {busy && (
                    <div className="flex items-center gap-1.5 py-2" aria-label="Thinking">
                      {[0, 1, 2].map((n) => (
                        <span key={n} className="h-2 w-2 animate-bounce rounded-full bg-emerald" style={{ animationDelay: `${n * 0.15}s` }} />
                      ))}
                    </div>
                  )}
                  {error && <p className="text-sm text-destructive">{error}</p>}
                  {answer && (
                    <div className="space-y-3">
                      <p className="whitespace-pre-wrap text-sm leading-7">{answer.reply}</p>
                      {answer.batches.length > 0 && (
                        <div className="flex flex-wrap gap-2 border-t border-border pt-3">
                          {answer.batches.map((b) => (
                            <Link key={b._id} href={`/batches/${b._id}`}
                              className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1.5 text-xs font-semibold text-accent-foreground hover:bg-secondary">
                              {b.title} <ArrowRight size={13} />
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {!busy && (
                <button type="button" onClick={reset}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground">
                  <RotateCcw size={14} /> Start over
                </button>
              )}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(question);
            }}
            className="relative"
          >
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  ask(question);
                }
              }}
              rows={2}
              maxLength={500}
              placeholder="I need 10 kg of good mango in Dhaka this month"
              className="w-full resize-none rounded-2xl border border-input bg-card py-3 pl-4 pr-14 text-sm outline-none focus:border-emerald focus:ring-2 focus:ring-emerald/20"
            />
            <button type="submit" disabled={busy || !question.trim()} aria-label="Send"
              className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#1D6038] text-white transition-colors hover:bg-[#174B2C] disabled:opacity-40">
              <SendHorizontal size={16} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}