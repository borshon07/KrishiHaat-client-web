"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  Apple,
  ArrowRight,
  Leaf,
  MapPin,
  RotateCcw,
  SendHorizontal,
  Sparkles,
  Truck,
  Wheat,
} from "lucide-react";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

type Answer = { reply: string; batches: { _id: string; title: string }[] };

type Msg =
  | { id: number; role: "user"; text: string }
  | { id: number; role: "ai"; text: string; batches: Answer["batches"] }
  | { id: number; role: "error"; text: string };

const suggestions = [
  [Apple, "What fruits are in season right now?"],
  [MapPin, "10 kg Dinajpur mango batches"],
  [Wheat, "Best rice batches under ৳100/kg"],
  [Truck, "Which verified farms deliver to Dhaka?"],
] as const;

const WELCOME =
  "Hi! I am your KrishiHaat harvest assistant. Tell me what you want to buy, how many kg and where you live, and I will find matching open batches.";

/* Renders **bold** and "* bullet" lines from the model without using innerHTML */
function RichText({ text }: { text: string }) {
  return (
    <div className="space-y-2 text-sm leading-7">
      {text.split("\n").map((line, i) => {
        if (!line.trim()) return null;
        const bullet = /^\s*[*-]\s+/.test(line);
        const content = line.replace(/^\s*[*-]\s+/, "");
        const nodes = content.split(/\*\*(.+?)\*\*/g).map((part, j) =>
          j % 2 ? (
            <strong key={j} className="font-semibold">
              {part}
            </strong>
          ) : (
            <span key={j}>{part}</span>
          ),
        );
        return bullet ? (
          <p key={i} className="flex gap-2">
            <span
              aria-hidden="true"
              className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[#27834C]"
            />
            <span>{nodes}</span>
          </p>
        ) : (
          <p key={i}>{nodes}</p>
        );
      })}
    </div>
  );
}

function AiAvatar({ small }: { small?: boolean }) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#27834C] to-[#173F2A] text-white ${
        small ? "size-8" : "size-10"
      }`}
    >
      <Sparkles size={small ? 15 : 18} />
    </span>
  );
}

export default function AssistantPage() {
  const { data: session, isPending } = authClient.useSession();
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const nextId = useRef(0);
  const lastQuestion = useRef("");
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, busy]);

  async function run(q: string) {
    lastQuestion.current = q;
    setBusy(true);
    try {
      const data = await api<Answer>("/api/ai/assistant", {
        method: "POST",
        body: JSON.stringify({ question: q }),
      });
      setMessages((m) => [
        ...m,
        {
          id: nextId.current++,
          role: "ai",
          text: data.reply,
          batches: data.batches,
        },
      ]);
    } catch (err) {
      setMessages((m) => [
        ...m,
        {
          id: nextId.current++,
          role: "error",
          text:
            (err as Error).message || "Something went wrong. Please try again.",
        },
      ]);
    } finally {
      setBusy(false);
    }
  }

  function ask(text: string) {
    const q = text.trim();
    if (!q || busy) return;
    setInput("");
    setMessages((m) => [...m, { id: nextId.current++, role: "user", text: q }]);
    void run(q);
  }

  function retry() {
    if (busy) return;
    setMessages((m) => m.filter((x) => x.role !== "error"));
    void run(lastQuestion.current);
  }

  function reset() {
    if (busy) return;
    setMessages([]);
    setInput("");
  }

  const isBuyer = session?.user.role === "user";
  const started = messages.length > 0;

  return (
    <div className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-24 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-[#DDEBDD]/80 blur-3xl dark:bg-emerald-900/25" />
        <div className="absolute top-40 -right-24 size-72 rounded-full bg-[#F6E7BE]/50 blur-3xl dark:bg-amber-900/10" />
      </div>

      <div className="mx-auto max-w-5xl px-4 py-10 sm:py-14">
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 text-center"
        >
          <span className="relative mx-auto mb-4 flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#27834C] to-[#173F2A] text-white shadow-lg shadow-green-900/20">
            <Sparkles size={28} />
            <span className="absolute -top-1 -right-1 size-3 animate-ping rounded-full bg-[#F4B740]" />
            <span className="absolute -top-1 -right-1 size-3 rounded-full bg-[#F4B740]" />
          </span>
          <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#D5E3D3] bg-white/70 px-3 py-1 text-xs font-semibold text-[#267344] backdrop-blur dark:border-emerald-900/60 dark:bg-white/[0.04] dark:text-[#A5D6A7]">
            <Leaf size={13} />
            Powered by Google Gemini
          </span>
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            Harvest Assistant
          </h1>
          <p className="mx-auto mt-2 max-w-md text-muted-foreground">
            Ask what is in season and which batch suits you. Answers use today’s
            open batches.
          </p>
        </motion.header>

        {isPending ? (
          <div className="h-[28rem] animate-pulse rounded-3xl bg-muted" />
        ) : !session ? (
          <div className="mx-auto max-w-md rounded-3xl border border-border bg-card p-8 text-center shadow-[var(--kh-shadow-soft)]">
            <AiAvatar />
            <p className="mt-4 mb-5 text-muted-foreground">
              Login with a buyer account to ask the assistant.
            </p>
            <Link
              href="/login?redirect=/ai-assistant"
              className="inline-block rounded-full bg-[#1D6038] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#174B2C]"
            >
              Login to ask
            </Link>
          </div>
        ) : !isBuyer ? (
          <p className="mx-auto max-w-md rounded-3xl border border-dashed p-8 text-center text-muted-foreground">
            The assistant is for buyer accounts.
          </p>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr_17rem]">
            {/* chat */}
            <div className="flex h-[70vh] min-h-[30rem] flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--kh-shadow-soft)]">
              <div className="flex items-center gap-3 border-b border-border px-4 py-3">
                <AiAvatar />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">KrishiHaat Assistant</p>
                  <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <span className="size-1.5 rounded-full bg-emerald-500" />
                    Online
                  </p>
                </div>
                <button
                  type="button"
                  onClick={reset}
                  disabled={!started || busy}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-40"
                >
                  <RotateCcw size={13} />
                  New chat
                </button>
              </div>

              <div
                ref={listRef}
                className="flex-1 space-y-4 overflow-y-auto px-4 py-5"
                aria-live="polite"
              >
                <div className="flex gap-3">
                  <AiAvatar small />
                  <div className="max-w-[85%] rounded-2xl rounded-tl-md bg-muted px-4 py-3 text-sm leading-7">
                    {WELCOME}
                  </div>
                </div>

                {!started && (
                  <div className="grid gap-2.5 pl-11 sm:grid-cols-2">
                    {suggestions.map(([Icon, text], i) => (
                      <motion.button
                        key={text}
                        type="button"
                        onClick={() => ask(text)}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 + i * 0.07 }}
                        className="group flex items-center gap-2.5 rounded-2xl border border-border bg-background p-3 text-left text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-[#27834C]"
                      >
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#EAF3E9] text-[#27834C] dark:bg-white/5 dark:text-[#A5C96B]">
                          <Icon size={16} />
                        </span>
                        <span className="flex-1">{text}</span>
                      </motion.button>
                    ))}
                  </div>
                )}

                {messages.map((m) =>
                  m.role === "user" ? (
                    <motion.div
                      key={m.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-[#1D6038] px-4 py-3 text-sm leading-7 text-white"
                    >
                      {m.text}
                    </motion.div>
                  ) : m.role === "ai" ? (
                    <motion.div
                      key={m.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex gap-3"
                    >
                      <AiAvatar small />
                      <div className="min-w-0 max-w-[85%] rounded-2xl rounded-tl-md bg-muted px-4 py-3">
                        <RichText text={m.text} />
                        {m.batches.length > 0 && (
                          <div className="mt-3 border-t border-border pt-3">
                            <p className="mb-2 text-xs font-medium text-muted-foreground">
                              Matching batches
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {m.batches.map((b) => (
                                <Link
                                  key={b._id}
                                  href={`/batches/${b._id}`}
                                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D5E3D3] bg-background px-3 py-1.5 text-xs font-semibold text-[#245C38] transition-colors hover:border-[#27834C] hover:bg-[#EAF3E9] dark:border-white/10 dark:text-[#B5D99B] dark:hover:bg-white/5"
                                >
                                  <Leaf size={12} />
                                  {b.title}
                                  <ArrowRight size={12} />
                                </Link>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ) : (
                    <div key={m.id} className="flex gap-3">
                      <AiAvatar small />
                      <div className="max-w-[85%] rounded-2xl rounded-tl-md border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm">
                        <p className="text-destructive">{m.text}</p>
                        <button
                          type="button"
                          onClick={retry}
                          disabled={busy}
                          className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-foreground hover:underline disabled:opacity-50"
                        >
                          <RotateCcw size={12} />
                          Try again
                        </button>
                      </div>
                    </div>
                  ),
                )}

                {busy && (
                  <div
                    className="flex gap-3"
                    aria-label="Assistant is thinking"
                  >
                    <AiAvatar small />
                    <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-md bg-muted px-4 py-4">
                      {[0, 1, 2].map((n) => (
                        <span
                          key={n}
                          className="size-2 animate-bounce rounded-full bg-[#27834C]"
                          style={{ animationDelay: `${n * 0.15}s` }}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  ask(input);
                }}
                className="border-t border-border p-3"
              >
                <div className="relative">
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        ask(input);
                      }
                    }}
                    rows={2}
                    maxLength={500}
                    aria-label="Your question"
                    placeholder="I need 10 kg of good mango in Dhaka this month"
                    className="w-full resize-none rounded-2xl border border-input bg-background py-3 pr-14 pl-4 text-sm outline-none focus:border-[#27834C] focus:ring-2 focus:ring-[#27834C]/20"
                  />
                  <button
                    type="submit"
                    disabled={busy || !input.trim()}
                    aria-label="Send"
                    className="absolute right-3 bottom-3 flex size-9 items-center justify-center rounded-full bg-[#1D6038] text-white transition-colors hover:bg-[#174B2C] disabled:opacity-40"
                  >
                    <SendHorizontal size={16} />
                  </button>
                </div>
                <p className="mt-1.5 flex justify-between px-1 text-[11px] text-muted-foreground">
                  <span>Enter to send, Shift + Enter for a new line</span>
                  <span>{input.length}/500</span>
                </p>
              </form>
            </div>

            {/* side panel */}
            <aside className="hidden h-fit space-y-4 lg:block">
              <div className="rounded-3xl border border-border bg-card p-5 shadow-[var(--kh-shadow-soft)]">
                <h2 className="mb-3 text-sm font-semibold">
                  I can help you with
                </h2>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  {[
                    [Apple, "What is in season"],
                    [MapPin, "Batches in your district"],
                    [Wheat, "Price per kg comparisons"],
                    [Truck, "Farms that deliver to you"],
                  ].map(([Icon, label]) => {
                    const I = Icon as typeof Apple;
                    return (
                      <li
                        key={label as string}
                        className="flex items-center gap-2.5"
                      >
                        <span className="flex size-7 items-center justify-center rounded-lg bg-[#EAF3E9] text-[#27834C] dark:bg-white/5 dark:text-[#A5C96B]">
                          <I size={14} />
                        </span>
                        {label as string}
                      </li>
                    );
                  })}
                </ul>
              </div>
              <p className="rounded-3xl bg-[#173F2A] p-5 text-sm leading-6 text-white/85">
                I only see batches that are open right now. For the final price
                and stock, always check the batch page.
              </p>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
