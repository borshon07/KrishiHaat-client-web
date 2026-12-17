"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export function useApi<T>(path: string) {
  const [result, setResult] = useState<{ path: string; data?: T; error?: string }>();

  useEffect(() => {
    let ignore = false;
    api<T>(path)
      .then((data) => !ignore && setResult({ path, data }))
      .catch((e: Error) => !ignore && setResult({ path, error: e.message }));
    return () => {
      ignore = true;
    };
  }, [path]);

  const current = result?.path === path ? result : undefined;
  return { data: current?.data, error: current?.error };
}