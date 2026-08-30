"use client";

import type { BookingStatus } from "@/types/booking-dashboard";

interface StatusBadgeProps {
  status: BookingStatus;
  showLabel?: boolean;
}

export function StatusBadge({ status, showLabel = true }: StatusBadgeProps) {
  const getStatusStyles = (status: BookingStatus) => {
    switch (status) {
      case "confirmed":
        return {
          bg: "bg-success/10",
          border: "border-success/20",
          text: "text-success",
          label: "Confirmed",
        };
      case "pending":
        return {
          bg: "bg-primary/10",
          border: "border-primary/20",
          text: "text-primary",
          label: "Pending Confirmation",
        };
      case "completed":
        return {
          bg: "bg-primary/10",
          border: "border-primary/20",
          text: "text-primary",
          label: "Completed",
        };
      case "cancelled":
        return {
          bg: "bg-error/10",
          border: "border-error/20",
          text: "text-error",
          label: "Cancelled",
        };
      default:
        return {
          bg: "bg-text-secondary/10",
          border: "border-text-secondary/20",
          text: "text-text-secondary",
          label: "Unknown",
        };
    }
  };

  const styles = getStatusStyles(status);

  return (
    <div
      className={`
        inline-flex items-center gap-2 px-3 py-1.5 rounded-full
        border ${styles.bg} ${styles.border}
      `}
    >
      <div className={`w-2 h-2 rounded-full ${styles.text}`} />
      {showLabel && (
        <span className={`text-xs font-medium ${styles.text}`}>
          {styles.label}
        </span>
      )}
    </div>
  );
}
