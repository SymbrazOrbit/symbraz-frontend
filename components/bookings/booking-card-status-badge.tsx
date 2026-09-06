"use client";

import type { BookingStatus } from "@/types/booking";

interface StatusBadgeProps {
  status: BookingStatus;
  showLabel?: boolean;
}

const STATUS_STYLES: Record<
  BookingStatus,
  { bg: string; border: string; text: string; label: string }
> = {
  pending_tutor_acceptance: {
    bg: "bg-primary/10",
    border: "border-primary/20",
    text: "text-primary",
    label: "Awaiting tutor",
  },
  confirmed: {
    bg: "bg-success/10",
    border: "border-success/20",
    text: "text-success",
    label: "Confirmed",
  },
  in_progress: {
    bg: "bg-primary/10",
    border: "border-primary/20",
    text: "text-primary",
    label: "In progress",
  },
  completed: {
    bg: "bg-primary/10",
    border: "border-primary/20",
    text: "text-primary",
    label: "Completed",
  },
  cancelled: {
    bg: "bg-error/10",
    border: "border-error/20",
    text: "text-error",
    label: "Cancelled",
  },
  declined: {
    bg: "bg-error/10",
    border: "border-error/20",
    text: "text-error",
    label: "Declined by tutor",
  },
  no_show: {
    bg: "bg-warning/10",
    border: "border-warning/20",
    text: "text-warning",
    label: "No show",
  },
  disputed: {
    bg: "bg-warning/10",
    border: "border-warning/20",
    text: "text-warning",
    label: "Disputed",
  },
};

export function StatusBadge({ status, showLabel = true }: StatusBadgeProps) {
  const styles = STATUS_STYLES[status];

  return (
    <div
      className={`
        inline-flex items-center gap-2 px-3 py-1.5 rounded-full
        border ${styles.bg} ${styles.border}
      `}
    >
      <div className={`w-2 h-2 rounded-full ${styles.text}`} />
      {showLabel && (
        <span className={`text-xs font-medium ${styles.text}`}>{styles.label}</span>
      )}
    </div>
  );
}