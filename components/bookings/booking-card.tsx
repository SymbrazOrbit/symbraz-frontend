"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Clock, DollarSign, MessageSquare } from "lucide-react";
import type { BookingWithTutor } from "@/types/booking-dashboard";
import { StatusBadge } from "./booking-card-status-badge";
import { canCancelBooking } from "@/lib/mock-data/bookings";

interface BookingCardProps {
  booking: BookingWithTutor;
  onSelectBooking: (booking: BookingWithTutor) => void;
  onCancelClick: (booking: BookingWithTutor) => void;
  onRateClick: (booking: BookingWithTutor) => void;
  index?: number;
}

export function BookingCard({
  booking,
  onSelectBooking,
  onCancelClick,
  onRateClick,
  index = 0,
}: BookingCardProps) {
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  };

  const formatTime = (timeString: string): string => {
    const [hours, minutes] = timeString.split(":");
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? "PM" : "AM";
    const hour12 = hour % 12 || 12;
    return `${hour12}:${minutes} ${ampm}`;
  };

  const canCancel = canCancelBooking(booking);
  const isUpcoming = booking.status === "confirmed" || booking.status === "pending";
  const isCompleted = booking.status === "completed";

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ scale: 1.02 }}
      onClick={() => onSelectBooking(booking)}
      className="rounded-lg border border-border bg-surface-card p-6 cursor-pointer transition-all hover:shadow-md hover:border-primary/50"
    >
      {/* Header: Tutor Info + Status */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex gap-3 flex-1">
          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
            <span className="font-bold text-primary">{booking.tutorAvatar}</span>
          </div>
          <div className="flex-1">
            <p className="font-semibold text-text-primary">{booking.tutorName}</p>
            <p className="text-xs text-text-secondary line-clamp-1">
              {booking.tutorHeadline}
            </p>
          </div>
        </div>
        <StatusBadge status={booking.status} />
      </div>

      {/* Session Details */}
      <div className="space-y-2 mb-4 pb-4 border-b border-border">
        <div className="flex items-center gap-2 text-sm text-text-secondary">
          <Calendar className="h-4 w-4" />
          <span>{formatDate(booking.date)}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-text-secondary">
          <Clock className="h-4 w-4" />
          <span>
            {formatTime(booking.time)} • {booking.duration} minutes
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm font-medium text-text-primary">
          <DollarSign className="h-4 w-4" />
          <span>${booking.totalCost.toFixed(2)}</span>
        </div>
      </div>

      {/* Status-Specific Info */}
      {booking.status === "pending" && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xs text-primary mb-4 p-2 rounded bg-primary/5"
        >
          ⏱ Tutor usually confirms within 24 hours
        </motion.p>
      )}

      {booking.status === "cancelled" && booking.refundStatus && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xs text-success mb-4 p-2 rounded bg-success/5"
        >
          ✓ Refund: {booking.refundStatus}
        </motion.p>
      )}

      {isCompleted && booking.rating && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-4 p-2 rounded bg-primary/5"
        >
          <p className="text-xs text-primary font-medium">
            ★ You rated {booking.rating.stars}/5
          </p>
        </motion.div>
      )}

      {/* Action Buttons */}
      <div className="space-y-2">
        {isUpcoming && booking.status === "confirmed" && (
          <Link
            href={`/learner/session/${booking.bookingId}`}
            onClick={e => e.stopPropagation()}
            className="block w-full bg-primary text-white text-center py-2 rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium"
          >
            Join Session
          </Link>
        )}

        {isUpcoming && (
          <div className="flex gap-2">
            {booking.status === "confirmed" && (
              <>
                <button
                  onClick={e => {
                    e.stopPropagation();
                    onCancelClick(booking);
                  }}
                  disabled={!canCancel}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                    canCancel
                      ? "text-error border border-error/30 hover:bg-error/5"
                      : "text-text-secondary/40 border border-border/30 cursor-not-allowed"
                  }`}
                >
                  {canCancel ? "Cancel" : "Cannot cancel"}
                </button>
              </>
            )}
            {booking.status === "pending" && (
              <button
                onClick={e => {
                  e.stopPropagation();
                  onCancelClick(booking);
                }}
                className="flex-1 py-2 rounded-lg text-sm font-medium text-error border border-error/30 hover:bg-error/5 transition-colors"
              >
                Cancel
              </button>
            )}
          </div>
        )}

        {isCompleted && (
          <div className="flex gap-2">
            {!booking.rating && (
              <button
                onClick={e => {
                  e.stopPropagation();
                  onRateClick(booking);
                }}
                className="flex-1 bg-primary text-white py-2 rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium"
              >
                Rate & Review
              </button>
            )}
            <Link
              href={`/learner/booking/${booking.tutorId}`}
              onClick={e => e.stopPropagation()}
              className="flex-1 text-center text-primary border border-primary/30 py-2 rounded-lg hover:bg-primary/5 transition-colors text-sm font-medium"
            >
              Book Again
            </Link>
          </div>
        )}

        {booking.status === "cancelled" && (
          <Link
            href={`/learner/booking/${booking.tutorId}`}
            onClick={e => e.stopPropagation()}
            className="block w-full bg-primary text-white text-center py-2 rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium"
          >
            Book Again
          </Link>
        )}
      </div>
    </motion.div>
  );
}
