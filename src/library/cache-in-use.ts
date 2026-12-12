import { useEffect, useState } from "react";

export const cacheLock = "repoacademy:study-cache";

export function useStudyCacheLock() {
  const [ready, setReady] = useState(() => !navigator.locks);
  useEffect(() => {
    if (!navigator.locks) return;
    const waiting = new AbortController();
    let release: () => void = () => undefined;
    const held = new Promise<void>((resolve) => {
      release = resolve;
    });
    void navigator.locks
      .request(cacheLock, { mode: "shared", signal: waiting.signal }, () => {
        setReady(true);
        return held;
      })
      .catch(() => {
        if (!waiting.signal.aborted) setReady(true);
      });
    return () => {
      waiting.abort();
      release();
    };
  }, []);
  return ready;
}
