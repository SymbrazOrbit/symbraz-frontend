"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle, AlertCircle, Loader2, Wallet } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { createBooking } from "@/lib/api/bookings";
import { getBookingErrorMessage } from "@/lib/get-error-message";
import { useWalletBalances } from "@/hooks/useWallet";
import { findBalance } from "@/lib/wallet-utils";
import {
  compareDecimal,
  formatMoney,
  maxDecimal,
  minDecimal,
  subtractDecimal,
} from "@/lib/money";
import type { TutorPublicProfile, ServiceListingSearchItem, AvailabilitySlot } from "@/types/tutor";

interface BookingSummaryProps {
  tutor: TutorPublicProfile;
  listing: ServiceListingSearchItem;
  selectedDate: string | null;
  selectedSlot: AvailabilitySlot | null;
  duration: number;
  totalCost: number;
  tutorId: string;
  isComplete: boolean;
}

export function BookingSummary({
  tutor,
  listing,
  selectedDate,
  selectedSlot,
  duration,
  totalCost,
  tutorId,
  isComplete,
}: BookingSummaryProps) {
  const router = useRouter();

  // Wallet check. The booking is paid from the wallet balance, so compare
  // before submitting instead of waiting for the API to reject it.
  // totalCost is a client-side estimate that is only exact for hourly
  // listings, so the base listing price and the estimate bracket the real
  // charge: below the lower figure the booking can't succeed (blocked);
  // between the two it might not (warned, not blocked).
  const { data: balances } = useWalletBalances();
  const estimate = totalCost.toFixed(2);
  const lowCost = minDecimal(estimate, listing.price);
  const highCost = maxDecimal(estimate, listing.price);
  const available = findBalance(balances, listing.currency)?.balance ?? "0";
  const walletLoaded = balances !== undefined;
  const definitelyShort =
    walletLoaded && compareDecimal(available, lowCost) < 0;
  const possiblyShort =
    walletLoaded && !definitelyShort && compareDecimal(available, highCost) < 0;
  const shortfall = subtractDecimal(highCost, available);
  const addFundsHref = `/learner/wallet?fund=1&currency=${encodeURIComponent(
    listing.currency
  )}&amount=${encodeURIComponent(shortfall)}&returnTo=${encodeURIComponent(
    `/learner/booking/${tutorId}`
  )}`;

  const mutation = useMutation({
    mutationFn: () => {
      if (!selectedSlot) {
        throw new Error("No time slot selected");
      }
      return createBooking({
        serviceListingId: listing.id,
        bookingType: "scheduled",
        scheduledStartAt: selectedSlot.startAt,
        scheduledEndAt: selectedSlot.endAt,
      });
    },
    onSuccess: (booking) => {
      router.push(`/learner/checkout/${booking.id}`);
    },
  });

  const formatDate = (dateString: string | null): string => {
    if (!dateString) return "Not selected";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  };

  const formatTime = (iso: string | null): string => {
    if (!iso) return "Not selected";
    return new Date(iso).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="rounded-lg border border-border bg-surface-card p-6 space-y-6 md:sticky md:top-6"
    >
      <h2 className="text-lg font-semibold text-text-primary">Booking Summary</h2>

      <div className="pb-4 border-b border-border">
        <p className="text-sm text-text-secondary mb-2">With</p>
        <p className="font-semibold text-text-primary">{tutor.user.displayName}</p>
        <p className="text-sm text-text-secondary">{listing.title}</p>
      </div>

      <div className="space-y-3 pb-4 border-b border-border">
        <div>
          <p className="text-xs uppercase tracking-wide text-text-secondary mb-1">Date</p>
          <p className="font-medium text-text-primary">
            {formatDate(selectedDate)}
            {isComplete && selectedDate && (
              <CheckCircle className="h-4 w-4 text-success inline ml-2" />
            )}
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wide text-text-secondary mb-1">Time</p>
          <p className="font-medium text-text-primary">
            {formatTime(selectedSlot?.startAt ?? null)}
            {isComplete && selectedSlot && (
              <CheckCircle className="h-4 w-4 text-success inline ml-2" />
            )}
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wide text-text-secondary mb-1">Duration</p>
          <p className="font-medium text-text-primary">{duration} minutes</p>
        </div>
      </div>

      <div className="space-y-2 pb-4 border-b border-border">
        <div className="flex justify-between text-sm">
          <span className="text-text-secondary">
            {listing.currency} {listing.price}/{listing.pricingModel} &times; {duration} minutes
          </span>
          <span className="font-medium text-text-primary">
            {listing.currency} {totalCost.toFixed(2)}
          </span>
        </div>
        <p className="text-xs text-text-secondary">
          Charged from your wallet balance when you confirm - there&apos;s no separate card step.
        </p>
      </div>

      <motion.div
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.3 }}
        className="rounded-lg bg-primary/10 border border-primary/20 p-4"
      >
        <p className="text-sm text-text-secondary mb-1">Total</p>
        <p className="text-3xl font-bold text-primary">
          {listing.currency} {totalCost.toFixed(2)}
        </p>
      </motion.div>

      {(definitelyShort || possiblyShort) && (
        <div
          role="status"
          className="flex items-start gap-2 rounded-md border border-warning/30 bg-warning/5 px-4 py-3 text-sm"
        >
          <Wallet className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
          <div>
            <p className="font-medium text-text-primary">
              {definitelyShort
                ? "Your wallet balance is too low for this booking"
                : "Your wallet balance may not cover this booking"}
            </p>
            <p className="mt-0.5 text-xs text-text-secondary">
              Available: {formatMoney(available, listing.currency)}. You need
              about {formatMoney(highCost, listing.currency)}.
            </p>
            <Link
              href={addFundsHref}
              className="mt-2 inline-block text-xs font-medium text-primary hover:underline"
            >
              Add funds and come back to this booking
            </Link>
          </div>
        </div>
      )}

      <AnimatePresence>
        {mutation.isError && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            role="alert"
            aria-live="assertive"
            className="flex items-start gap-2 overflow-hidden rounded-md border border-error/30 bg-error/5 px-4 py-3 text-sm text-error"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              {getBookingErrorMessage(mutation.error)}
              {/insufficient|balance|fund/i.test(
                getBookingErrorMessage(mutation.error)
              ) && (
                <>
                  {" "}
                  <Link href={addFundsHref} className="font-medium underline">
                    Add funds
                  </Link>
                </>
              )}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-2 pt-2">
        <button
          type="button"
          disabled={!isComplete || mutation.isPending || definitelyShort}
          onClick={() => mutation.mutate()}
          className={`
            flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 font-medium transition-all
            ${
              isComplete && !mutation.isPending && !definitelyShort
                ? "bg-primary text-white hover:bg-primary/90 cursor-pointer"
                : "bg-text-secondary/10 text-text-secondary/50 cursor-not-allowed"
            }
          `}
        >
          {mutation.isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Confirming...
            </>
          ) : (
            <>
              Confirm & Book
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>

        <Link
          href={`/learner/tutors/${tutorId}`}
          className="block text-center rounded-lg px-4 py-3 font-medium text-text-primary border border-border hover:bg-surface-bg transition-colors"
        >
          Cancel
        </Link>
      </div>

      {!isComplete && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="p-3 rounded-lg bg-warning/5 border border-warning/20"
        >
          <p className="text-xs text-text-secondary">
            Please select a date, time, and duration to continue
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}