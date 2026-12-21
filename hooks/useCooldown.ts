"use client";

import { useEffect, useState } from "react";

/**
 * Counts down from `durationSeconds` after start() is called. Used to stop
 * users from requesting verification codes faster than the backend allows.
 */
export function useCooldown(durationSeconds: number) {
  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  return {
    secondsLeft,
    isCoolingDown: secondsLeft > 0,
    start: () => setSecondsLeft(durationSeconds),
  };
}
