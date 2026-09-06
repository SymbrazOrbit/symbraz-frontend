"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Clock, DollarSign } from "lucide-react";
import type { Booking } from "@/types/booking";
import { StatusBadge } from "./booking-card-status-badge";
import { canCancelBooking } from "@/lib/booking-utils";

interface BookingCardProps {
  booking: Booking;
  onSelectBooking: (booking: Booking) => void;
  onCancelClick: (booking: Booking) => void;
  index?: number;
}

export function BookingCard({
  booking,
  onSelectBooking,
  onCancelClick,
  index = 0,
}: BookingCardProps) {
  const formatDate = (iso: string): string => {
    return new Date(iso).toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  };

  const formatTime = (iso: string): string => {
    return new Date(iso).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  };

  const durationMinutes = Math.round(
    (new Date(booking.scheduledEndAt).getTime() - new Date(booking.scheduledStartAt).getTime()) /
      60000
  );

  const canCancel = canCancelBooking(booking.status);
  const isUpcoming = ["pending_tutor_acceptance", "confirmed", "in_progress"].includes(
    booking.status
  );
  const isCompleted = booking.status === "completed";
  const isCancelledLike = ["cancelled", "declined", "no_show", "disputed"].includes(
    booking.status
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ scale: 1.02 }}
      onClick={() => onSelectBooking(booking)}
      className="rounded-lg border border-border bg-surface-card p-6 cursor-pointer transition-all hover:shadow-md hover:border-primary/50"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex gap-3 flex-1">
          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 overflow-hidden">
            {booking.tutorUser.photoUrl ? (
              <img
                src={booking.tutorUser.photoUrl}
                alt={booking.tutorUser.displayName}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="font-bold text-primary">
                {booking.tutorUser.displayName.charAt(0)}
              </span>
            )}
          </div>
          <div className="flex-1">
            <p className="font-semibold text-text-primary">{booking.tutorUser.displayName}</p>
            <p className="text-xs text-text-secondary line-clamp-1">
              {booking.serviceListing.title}
            </p>
          </div>
        </div>
        <StatusBadge status={booking.status} />
      </div>

      <div className="space-y-2 mb-4 pb-4 border-b border-border">
        <div className="flex items-center gap-2 text-sm text-text-secondary">
          <Calendar className="h-4 w-4" />
          <span>{formatDate(booking.scheduledStartAt)}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-text-secondary">
          <Clock className="h-4 w-4" />
          <span>
            {formatTime(booking.scheduledStartAt)} &middot; {durationMinutes} minutes
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm font-medium text-text-primary">
          <DollarSign className="h-4 w-4" />
          <span>
            {booking.currency} {booking.price}
          </span>
        </div>
      </div>

      {booking.status === "pending_tutor_acceptance" && (
        <p className="text-xs text-primary mb-4 p-2 rounded bg-primary/5">
          Waiting for the tutor to accept this request
        </p>
      )}

      {isCancelledLike && booking.cancellationReason && (
        <p className="text-xs text-text-secondary mb-4 p-2 rounded bg-surface-bg line-clamp-2">
          {booking.cancellationReason}
        </p>
      )}

      <div className="space-y-2">
        {isUpcoming && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onCancelClick(booking);
            }}
            disabled={!canCancel}
            className={`w-full py-2 rounded-lg text-sm font-medium transition-colors ${
              canCancel
                ? "text-error border border-error/30 hover:bg-error/5"
                : "text-text-secondary/40 border border-border/30 cursor-not-allowed"
            }`}
          >
            {canCancel ? "Cancel" : "Cannot cancel"}
          </button>
        )}

        {isCompleted && (
          <Link
            href={`/learner/booking/${booking.serviceListing.tutorProfileId}`}
            onClick={(e) => e.stopPropagation()}
            className="block w-full text-center text-primary border border-primary/30 py-2 rounded-lg hover:bg-primary/5 transition-colors text-sm font-medium"
          >
            Book Again
          </Link>
        )}

        {isCancelledLike && (
          <Link
            href={`/learner/booking/${booking.serviceListing.tutorProfileId}`}
            onClick={(e) => e.stopPropagation()}
            className="block w-full bg-primary text-white text-center py-2 rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium"
          >
            Book Again
          </Link>
        )}
      </div>
    </motion.div>
  );
}