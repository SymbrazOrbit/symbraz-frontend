"use client";

import { useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  listMyBookings,
  acceptBooking,
  declineBooking,
  completeBooking,
} from "@/lib/api/bookings";
import { getMyWalletBalances, getMyWalletTransactions } from "@/lib/api/wallet";
import type { TutorBooking } from "@/types/tutor-booking";
import type { WalletTransaction } from "@/types/wallet";

const BOOKINGS_KEY = ["tutor-bookings"];
const WALLET_BALANCES_KEY = ["wallet-balances"];
const WALLET_TRANSACTIONS_KEY = ["wallet-transactions"];

/**
 * All bookings the caller is party to, filtered client-side to the ones
 * where they are the tutor. GET /bookings/me returns both sides, the
 * backend has no tutor-only or learner-only query param.
 */
export function useTutorBookings(currentUserId?: string) {
  const query = useQuery({
    queryKey: BOOKINGS_KEY,
    queryFn: listMyBookings,
    enabled: !!currentUserId,
  });

  const tutorBookings = useMemo(() => {
    if (!query.data || !currentUserId || !Array.isArray(query.data)) return [];
    return query.data.filter((b) => b.tutorUserId === currentUserId);
  }, [query.data, currentUserId]);

  const pending = tutorBookings.filter(
    (b) => b.status === "pending_tutor_acceptance"
  );
  const upcoming = tutorBookings.filter(
    (b) => b.status === "confirmed" || b.status === "in_progress"
  );
  const completed = tutorBookings.filter((b) => b.status === "completed");

  // Unique learners across confirmed/in-progress/completed bookings
  const activeStudentIds = new Set(
    [...upcoming, ...completed].map((b) => b.learnerUserId)
  );

  return {
    ...query,
    allBookings: tutorBookings,
    pending,
    upcoming,
    completed,
    activeStudentCount: activeStudentIds.size,
  };
}

export function useAcceptBooking() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => acceptBooking(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: BOOKINGS_KEY });
    },
  });
}

export function useDeclineBooking() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, reason }: { id: string; reason?: string }) =>
      declineBooking(id, reason),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: BOOKINGS_KEY });
    },
  });
}

export function useCompleteBooking() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => completeBooking(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: BOOKINGS_KEY });
    },
  });
}

export function useWalletBalances() {
  return useQuery({
    queryKey: WALLET_BALANCES_KEY,
    queryFn: getMyWalletBalances,
  });
}

const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

/**
 * Total of completed transactions created in the last 30 days. Kept outside
 * the hook because it reads the clock (Date.now() is impure, and React's
 * purity rule disallows calling it directly in a component or hook body).
 */
function sumCompletedLast30Days(transactions: WalletTransaction[]): number {
  const cutoff = Date.now() - THIRTY_DAYS_MS;
  return transactions
    .filter(
      (t) =>
        t.status === "completed" && new Date(t.createdAt).getTime() >= cutoff
    )
    .reduce((sum, t) => sum + Number(t.amount), 0);
}

/** Sums completed earnings (escrow_release transactions) in the last 30 days. */
export function useMonthlyEarnings() {
  const query = useQuery({
    queryKey: WALLET_TRANSACTIONS_KEY,
    queryFn: () => getMyWalletTransactions({ type: "escrow_release" }),
  });

  // Not memoized: it is a cheap filter/reduce over a small list.
  const monthlyTotal = Array.isArray(query.data)
    ? sumCompletedLast30Days(query.data)
    : 0;

  return { ...query, monthlyTotal };
}

export type { TutorBooking };