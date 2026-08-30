export type BookingStatus = "confirmed" | "pending" | "completed" | "cancelled";
export type CancelledBy = "learner" | "tutor";
export type RefundStatus = "processed" | "pending" | "failed";

export interface Rating {
  stars: 1 | 2 | 3 | 4 | 5;
  review: string;
  dimensions?: {
    knowledge?: 1 | 2 | 3 | 4 | 5;
    communication?: 1 | 2 | 3 | 4 | 5;
    punctuality?: 1 | 2 | 3 | 4 | 5;
    teachingQuality?: 1 | 2 | 3 | 4 | 5;
  };
  submittedAt?: string;
}

export interface BookingWithTutor {
  id: string;
  bookingId: string;
  tutorId: string;
  tutorName: string;
  tutorHeadline: string;
  tutorAvatar: string;
  date: string;
  time: string;
  duration: number;
  totalCost: number;
  status: BookingStatus;
  createdAt: string;
  cancellationDeadline: string;
  rating: Rating | null;
  cancelledBy: CancelledBy | null;
  cancelledAt: string | null;
  refundStatus: RefundStatus | null;
}

export type BookingTab = "upcoming" | "completed" | "cancelled";
export type SortOption = "date" | "status" | "tutor";

export interface BookingsFilter {
  tab: BookingTab;
  sort: SortOption;
  tutorId?: string;
}
