// Mirrors the backend Booking schema (tag: "Learning Marketplace") exactly,
// confirmed from GET /docs-json on 2026-09-02. No mock data needed.

export type BookingStatus =
  | "pending_tutor_acceptance"
  | "confirmed"
  | "in_progress"
  | "completed"
  | "cancelled"
  | "declined"
  | "no_show"
  | "disputed";

export type BookingType =
  | "immediate"
  | "scheduled"
  | "recurring"
  | "corporate"
  | "group"
  | "mentorship";

export interface BookingUserSummary {
  id: string;
  displayName: string;
  firstName: string;
  lastName: string;
  photoUrl: string | null;
}

export interface BookingServiceListingSummary {
  id: string;
  title: string;
  category: string;
}

export interface TutorBooking {
  id: string;
  serviceListingId: string;
  serviceListing: BookingServiceListingSummary;
  learnerUserId: string;
  learnerUser: BookingUserSummary;
  tutorUserId: string;
  tutorUser: BookingUserSummary;
  bookingType: BookingType;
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
