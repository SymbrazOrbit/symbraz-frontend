"use client";

import { useCallback, useRef } from "react";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  getMyWalletBalances,
  getMyWalletTransactions,
  initiateDeposit,
  verifyDeposit,
  type InitiateDepositPayload,
  type TransactionFilters,
} from "@/lib/api/wallet";
import type { DepositVerification } from "@/types/wallet";

export const WALLET_BALANCES_KEY = ["wallet-balances"];
// Prefix shared with useMonthlyEarnings (hooks/useTutorBookings.ts), so one
// invalidation refreshes every transaction query.
export const WALLET_TRANSACTIONS_KEY = ["wallet-transactions"];

/** One entry per currency the wallet holds: balance and heldBalance (escrow). */
export function useWalletBalances() {
  return useQuery({
    queryKey: WALLET_BALANCES_KEY,
    queryFn: getMyWalletBalances,
    staleTime: 60 * 1000,
  });
}

export function useWalletTransactions(filters: TransactionFilters) {
  return useQuery({
    queryKey: [...WALLET_TRANSACTIONS_KEY, "list", filters],
    queryFn: () => getMyWalletTransactions(filters),
    staleTime: 30 * 1000,
  });
}

export function useInitiateDeposit() {
  return useMutation({
    mutationFn: (payload: InitiateDepositPayload) => initiateDeposit(payload),
  });
}

export function useInvalidateWallet() {
  const queryClient = useQueryClient();
  return useCallback(() => {
    queryClient.invalidateQueries({ queryKey: WALLET_BALANCES_KEY });
    queryClient.invalidateQueries({ queryKey: WALLET_TRANSACTIONS_KEY });
  }, [queryClient]);
}

export const DEPOSIT_POLL_INTERVAL_MS = 3000;
// 10 checks x 3s = about 30s of automatic polling.
export const DEPOSIT_MAX_CHECKS = 10;

type VerificationResult = DepositVerification & { check: number };

/**
 * Verifies a deposit through the backend and, while it is still pending,
 * re-checks every few seconds up to a limit. After that the caller can offer
 * a manual re-check (recheck()).
 */
export function useDepositVerification(reference: string | null) {
  // Counts completed checks; reset by recheck().
  const checks = useRef(0);

  const query = useQuery<VerificationResult>({
    queryKey: ["wallet-deposit-verify", reference],
    queryFn: async () => {
      const result = await verifyDeposit(reference as string);
      checks.current += 1;
      return { ...result, check: checks.current };
    },
    enabled: !!reference,
    retry: false,
    gcTime: 0,
    staleTime: 0,
    refetchOnWindowFocus: false,
    refetchInterval: (q) => {
      const data = q.state.data;
      if (!data || data.status !== "pending") return false;
      return data.check >= DEPOSIT_MAX_CHECKS ? false : DEPOSIT_POLL_INTERVAL_MS;
    },
  });

  const status = query.data?.status;
  const timedOut =
    status === "pending" && (query.data?.check ?? 0) >= DEPOSIT_MAX_CHECKS;

  function recheck() {
    checks.current = 0;
    void query.refetch();
  }

  return {
    status,
    transaction: query.data?.transaction ?? null,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
    timedOut,
    recheck,
  };
}
