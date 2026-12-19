// A deposit reference is saved in sessionStorage when a deposit is initiated,
// so the callback page can still verify it if Paystack omits the query
// parameters, and the wallet page can offer to resume a payment that was
// interrupted. It is cleared once that same deposit reaches a final state.
//
// Reads go through an external-store subscription (see usePendingDeposit) so
// sessionStorage is only touched in the browser, after hydration.

const PENDING_DEPOSIT_KEY = "symbraz_pending_deposit";

export interface PendingDeposit {
  reference: string;
  /** Same-origin path to send the user back to after a successful deposit. */
  returnTo?: string;
  createdAt: string;
}

function isBrowser() {
  return typeof window !== "undefined";
}

const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

/** Subscribe to changes made through this module (same tab). */
export function subscribePendingDeposit(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/**
 * Raw stored value. Returns a string (a stable primitive) so it can be used
 * as a useSyncExternalStore snapshot; parse it with parsePendingDeposit.
 */
export function getPendingDepositSnapshot(): string | null {
  if (!isBrowser()) return null;
  try {
    return sessionStorage.getItem(PENDING_DEPOSIT_KEY);
  } catch {
    return null;
  }
}

export function parsePendingDeposit(raw: string | null): PendingDeposit | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<PendingDeposit>;
    if (typeof parsed.reference !== "string" || !parsed.reference) return null;
    return {
      reference: parsed.reference,
      returnTo: sanitizeReturnTo(parsed.returnTo),
      createdAt: parsed.createdAt ?? "",
    };
  } catch {
    return null;
  }
}

/**
 * Only same-origin, path-only values are allowed, so a crafted ?returnTo=
 * can never turn the callback page into an open redirect.
 */
export function sanitizeReturnTo(
  value: string | null | undefined
): string | undefined {
  if (!value) return undefined;
  if (!value.startsWith("/") || value.startsWith("//")) return undefined;
  if (value.includes("\\")) return undefined;
  for (let i = 0; i < value.length; i += 1) {
    if (value.charCodeAt(i) < 32) return undefined;
  }
  return value;
}

export function savePendingDeposit(deposit: {
  reference: string;
  returnTo?: string;
}) {
  if (!isBrowser()) return;
  try {
    const data: PendingDeposit = {
      reference: deposit.reference,
      returnTo: sanitizeReturnTo(deposit.returnTo),
      createdAt: new Date().toISOString(),
    };
    sessionStorage.setItem(PENDING_DEPOSIT_KEY, JSON.stringify(data));
    notifyListeners();
  } catch {
    // Storage can be unavailable (private mode, quota). The reference also
    // arrives in the callback URL, so this is only a fallback.
  }
}

export function getPendingDeposit(): PendingDeposit | null {
  return parsePendingDeposit(getPendingDepositSnapshot());
}

/**
 * Remove the saved pending deposit.
 *
 * With a reference, it is only removed if it is the one that is saved, so
 * finishing one deposit can never discard a different pending deposit that
 * was started since. Without a reference it is removed unconditionally
 * (used on logout).
 */
export function clearPendingDeposit(reference?: string) {
  if (!isBrowser()) return;
  try {
    if (reference !== undefined) {
      const stored = getPendingDeposit();
      if (!stored || stored.reference !== reference) return;
    }
    sessionStorage.removeItem(PENDING_DEPOSIT_KEY);
    notifyListeners();
  } catch {
    // ignore
  }
}
