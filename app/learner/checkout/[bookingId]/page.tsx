"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, Loader2, AlertCircle, Clock } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getBooking } from "@/lib/api/bookings";

// The backend has no separate card/bank/crypto checkout step - creating a
// booking (on the previous page) already debits the learner's wallet balance
// into escrow. This page is a receipt/confirmation for the booking that was
// just created (or any booking id, really), not a payment form.
export default function BookingConfirmationPage() {
  const params = useParams();
  const bookingId = (params?.bookingId as string) || "";

  const { data: booking, isLoading, isError } = useQuery({
    queryKey: ["booking", bookingId],
    queryFn: () => getBooking(bookingId),
    enabled: !!bookingId,
  });

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface-bg">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (isError || !booking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface-bg px-4">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md text-center"
        >
          <AlertCircle className="mx-auto mb-4 h-8 w-8 text-error" />
          <h1 className="mb-4 text-2xl font-bold text-text-primary">Booking not found</h1>
          <p className="mb-6 text-text-secondary">
            We couldn&apos;t find that booking. It may not exist, or you may not have access to it.
          </p>
          <Link
            href="/learner/search"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-white hover:bg-primary/90 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to search
          </Link>
        </motion.div>
      </div>
    );
  }

  const isPending = booking.status === "pending_tutor_acceptance";

  return (
    <div className="min-h-screen bg-surface-bg py-8 px-4">
      <div className="mx-auto max-w-2xl">
        <motion.div initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="mb-8">
          <Link
            href="/learner/bookings"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to my bookings
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-lg border border-border bg-surface-card p-8 text-center"
        >
          {isPending ? (
            <Clock className="mx-auto mb-4 h-12 w-12 text-warning" />
          ) : (
            <CheckCircle2 className="mx-auto mb-4 h-12 w-12 text-success" />
          )}

          <h1 className="mb-2 text-2xl font-bold text-text-primary">
            {isPending ? "Booking request sent" : "Booking confirmed"}
          </h1>
          <p className="mb-6 text-text-secondary">
            {isPending
              ? `${booking.price} ${booking.currency} has been held in escrow while ${booking.tutorUser.displayName} reviews your request.`
              : `Your session with ${booking.tutorUser.displayName} is booked.`}
          </p>

          <div className="mb-6 space-y-3 rounded-lg border border-border bg-surface-bg p-4 text-left">
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">Service</span>
              <span className="font-medium text-text-primary">{booking.serviceListing.title}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">Date & time</span>
              <span className="font-medium text-text-primary">
                {new Date(booking.scheduledStartAt).toLocaleString("en-US", {
                  weekday: "short",
                  month: "short",
                  day: "numeric",
                  hour: "numeric",
                  minute: "2-digit",
                })}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">Amount</span>
              <span className="font-medium text-text-primary">
                {booking.currency} {booking.price}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">Status</span>
              <span className="font-medium capitalize text-text-primary">
                {booking.status.replace(/_/g, " ")}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/learner/bookings"
              className="flex-1 rounded-lg bg-primary px-4 py-3 font-medium text-white hover:bg-primary/90 transition-colors"
            >
              View my bookings
            </Link>
            <Link
              href="/learner/search"
              className="flex-1 rounded-lg border border-border px-4 py-3 font-medium text-text-primary hover:bg-surface-bg transition-colors"
            >
              Book another tutor
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}