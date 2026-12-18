"use client";

export default function ErrorPage() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-3xl font-bold">Something went wrong</h1>
      <p className="text-muted-foreground">Please try again.</p>
      <button
        onClick={() => window.location.reload()}
        className="rounded-lg bg-green-700 px-5 py-2 text-white"
      >
        Try again
      </button>
    </div>
  );
}
