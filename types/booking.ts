// Local UI state for the date/time/duration pickers on the booking page.
// Not sent to the API directly - see CreateBookingPayload for that.
export interface BookingState {
  selectedDate: string | null;
  selectedTime: string | null;
  duration: 30 | 60 | 90;
  totalCost: number;
}

// Matches the backend's CreateBookingDto exactly.
export interface CreateBookingPayload {
  serviceListingId: string;
  bookingType: string;
  scheduledStartAt: string;
  scheduledEndAt: string;
}

export type BookingStatus =
  | "pending_tutor_acceptance"
  | "confirmed"
  | "in_progress"
  | "completed"
  | "declined"
  | "cancelled"
  | "no_show"
  | "disputed"
  | "in_progress";

export interface BookingParty {
  id: string;
  displayName: string;
  firstName?: string;
  lastName?: string;
  photoUrl: string | null;
}

export interface BookingListingSummary {
  id: string;
  title: string;
  category: string;
  deliveryMode: string;
  tutorProfileId: string;
}

// Matches the backend's live Booking schema exactly (confirmed from Swagger).
// Used by GET /bookings/me, GET /bookings/:id, and every accept/decline/
// cancel/complete/dispute action, they all return this same shape.
export interface Booking {
  id: string;
  serviceListingId: string;
  serviceListing: BookingListingSummary;
  learnerUserId: string;
  learnerUser: BookingParty;
  tutorUserId: string;
  tutorUser: BookingParty;
  bookingType: string;
  status: BookingStatus;
  scheduledStartAt: string;
  scheduledEndAt: string;
  timezone: string;
  price: string;
  currency: string;
  commissionPercent: string;
  escrowHoldId: string;
  cancellationReason: string | null;
  completedAt: string | null;
  learnerCompletionConfirmedAt: string | null;
  tutorCompletionConfirmedAt: string | null;
  cancelledAt: string | null;
  createdAt: string;
  updatedAt: string;
}