"use client";

import { useCallback, useSyncExternalStore } from "react";

export type Remaining = { days: number; hours: number; minutes: number; seconds: number };

function subscribe(onChange: () => void): () => void {
  const id = window.setInterval(onChange, 1000);
  return () => window.clearInterval(id);
}

/**
 * Time left until `target` (ISO 8601 with offset), to the second.
 *
 * Null on the server and during hydration: the two clocks differ, so reading
 * one during render would guarantee a mismatch.
 */
export function useCountdown(target: string): Remaining | null {
  const at = Date.parse(target);
  const read = useCallback(() => Math.max(0, Math.floor((at - Date.now()) / 1000)), [at]);
  const left = useSyncExternalStore<number | null>(subscribe, read, () => null);
  if (left === null) return null;
  return {
    days: Math.floor(left / 86400),
    hours: Math.floor((left % 86400) / 3600),
    minutes: Math.floor((left % 3600) / 60),
    seconds: left % 60,
  };
}

export const twoDigits = (n: number): string => String(n).padStart(2, "0");
