// Real date/pricing helpers shared by the booking flow.

/** Format a "HH:mm" 24-hour string as 12-hour, e.g. "14:30" -> "2:30 PM". */
export function formatTime12Hour(time24: string): string {
  const [hours, minutes] = time24.split(":");
  const hour = parseInt(hours, 10);
  const ampm = hour >= 12 ? "PM" : "AM";
  const hour12 = hour % 12 || 12;
  return `${hour12}:${minutes} ${ampm}`;
}

/** Format an ISO timestamp as a local 12-hour clock time, e.g. "2:30 PM". */
export function formatIsoTime12Hour(iso: string): string {
  return new Date(iso).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

export function getDateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * A date is bookable if it isn't in the past. The old mock implementation
 * enforced a fake "7 to 60 days in advance" window with no basis in any
 * backend rule - the real constraint is just the tutor's own weekly
 * schedule, which the availability endpoint already accounts for.
 */
export function isValidBookingDate(date: Date): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const targetDate = new Date(date);
  targetDate.setHours(0, 0, 0, 0);
  return targetDate.getTime() >= today.getTime();
}

export function getBookingDateRange(): { start: Date; end: Date } {
  const start = new Date();
  const end = new Date();
  end.setDate(end.getDate() + 90);
  return { start, end };
}

/**
 * Approximate cost for a session. Only exact for hourly-priced listings -
 * fixed/package/negotiable pricing models don't scale linearly with
 * duration, so this is a best-effort estimate for the picker UI, not the
 * authoritative price (the backend prices the booking off the listing
 * itself when it's created).
 */
export function calculateSessionCost(hourlyRate: number, durationMinutes: number): number {
  return Math.round((hourlyRate / 60) * durationMinutes * 100) / 100;
}

// A booking can only be cancelled while it's still awaiting the tutor's
// acceptance or already confirmed - this mirrors the exact check the
// backend enforces in BookingLifecycleProvider.cancel(). There is no
// time-based cutoff (no "24 hours before" rule) and no partial-refund
// tiering on the backend: cancelling a cancellable booking always refunds
// the full escrowed amount back to the wallet.
export function canCancelBooking(status: string): boolean {
  return status === "pending_tutor_acceptance" || status === "confirmed";
}