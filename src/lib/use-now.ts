import { useEffect, useState } from "react";

/**
 * Current time in ms, refreshed every `intervalMs`.
 * Returns null during server rendering and the first client render, so the
 * server and browser markup always match; the real time arrives right after load.
 */
export function useNow(intervalMs = 60_000): number | null {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);
  return now;
}
