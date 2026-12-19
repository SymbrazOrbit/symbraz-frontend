"use client";

import { useMemo, useSyncExternalStore } from "react";
import {
  getPendingDepositSnapshot,
  parsePendingDeposit,
  subscribePendingDeposit,
} from "@/lib/wallet-storage";

const subscribeNoop = () => () => {};

/**
 * The deposit saved in sessionStorage, if any.
 *
 * Reads happen only in the browser: during server rendering and hydration the
 * server snapshot (null / not ready) is used, and React then re-renders with
 * the real value. This restores the stored data after mount without a
 * hydration mismatch and without calling setState inside an effect.
 */
export function usePendingDeposit() {
  const raw = useSyncExternalStore(
    subscribePendingDeposit,
    getPendingDepositSnapshot,
    () => null
  );
  const isReady = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );
  const pendingDeposit = useMemo(() => parsePendingDeposit(raw), [raw]);
  return { pendingDeposit, isReady };
}
