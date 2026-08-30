import type { BookingWithTutor } from "@/types/booking-dashboard";
import { MOCK_TUTORS } from "@/lib/mock-data/tutors";

const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(tomorrow.getDate() + 1);

const futureDate1 = new Date(today);
futureDate1.setDate(futureDate1.getDate() + 7);

const futureDate2 = new Date(today);
futureDate2.setDate(futureDate2.getDate() + 14);

const futureDate3 = new Date(today);
futureDate3.setDate(futureDate3.getDate() + 21);  http://localhost:3000/learner/checkout/1-2026-09-10-13-30

const pastDate1 = new Date(today);
pastDate1.setDate(pastDate1.getDate() - 7);

const pastDate2 = new Date(today);
pastDate2.setDate(pastDate2.getDate() - 14);

const formatDate = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const getCancellationDeadline = (date: Date): string => {
  const deadline = new Date(date);
  deadline.setDate(deadline.getDate() - 1);
  return deadline.toISOString();
};

// Mock bookings with mix of statuses
export const MOCK_USER_BOOKINGS: BookingWithTutor[] = [
  // UPCOMING - CONFIRMED
  {
    id: "booking-1",
    bookingId: "1-" + formatDate(futureDate1) + "-14-00",
    tutorId: "1",
    tutorName: "Sarah Chen",
    tutorHeadline: "Python & Web Development Expert",
    tutorAvatar: "S",
    date: formatDate(futureDate1),
    time: "14:00",
    duration: 60,
    totalCost: 45.0,
    status: "confirmed",
    createdAt: new Date().toISOString(),
    cancellationDeadline: getCancellationDeadline(futureDate1),
    rating: null,
    cancelledBy: null,
    cancelledAt: null,
    refundStatus: null,
  },

  // UPCOMING - CONFIRMED
  {
    id: "booking-2",
    bookingId: "2-" + formatDate(futureDate2) + "-10-00",
    tutorId: "2",
    tutorName: "Marcus Johnson",
    tutorHeadline: "Data Science & Machine Learning",
    tutorAvatar: "M",
    date: formatDate(futureDate2),
    time: "10:00",
    duration: 90,
    totalCost: 67.5,
    status: "confirmed",
    createdAt: new Date().toISOString(),
    cancellationDeadline: getCancellationDeadline(futureDate2),
    rating: null,
    cancelledBy: null,
    cancelledAt: null,
    refundStatus: null,
  },

  // UPCOMING - PENDING CONFIRMATION
  {
    id: "booking-3",
    bookingId: "3-" + formatDate(futureDate3) + "-15-30",
    tutorId: "3",
    tutorName: "James Park",
    tutorHeadline: "Math Tutor - All Levels",
    tutorAvatar: "J",
    date: formatDate(futureDate3),
    time: "15:30",
    duration: 60,
    totalCost: 40.0,
    status: "pending",
    createdAt: new Date().toISOString(),
    cancellationDeadline: getCancellationDeadline(futureDate3),
    rating: null,
    cancelledBy: null,
    cancelledAt: null,
    refundStatus: null,
  },

  // COMPLETED - RATED
  {
    id: "booking-4",
    bookingId: "4-" + formatDate(pastDate1) + "-11-00",
    tutorId: "4",
    tutorName: "Lisa Rodriguez",
    tutorHeadline: "UI/UX Design & Figma Master",
    tutorAvatar: "L",
    date: formatDate(pastDate1),
    time: "11:00",
    duration: 60,
    totalCost: 50.0,
    status: "completed",
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    cancellationDeadline: getCancellationDeadline(pastDate1),
    rating: {
      stars: 5,
      review: "Amazing session! Sarah really helped me understand web development concepts. Very patient and clear explanations.",
      dimensions: {
        knowledge: 5,
        communication: 5,
        punctuality: 5,
        teachingQuality: 5,
      },
      submittedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    },
    cancelledBy: null,
    cancelledAt: null,
    refundStatus: null,
  },

  // COMPLETED - NOT RATED
  {
    id: "booking-5",
    bookingId: "5-" + formatDate(pastDate2) + "-09-00",
    tutorId: "5",
    tutorName: "Elena Volkov",
    tutorHeadline: "English & IELTS Preparation",
    tutorAvatar: "E",
    date: formatDate(pastDate2),
    time: "09:00",
    duration: 60,
    totalCost: 35.0,
    status: "completed",
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    cancellationDeadline: getCancellationDeadline(pastDate2),
    rating: null,
    cancelledBy: null,
    cancelledAt: null,
    refundStatus: null,
  },

  // CANCELLED - BY LEARNER
  {
    id: "booking-6",
    bookingId: "6-2024-08-20-16-00",
    tutorId: "6",
    tutorName: "David Kim",
    tutorHeadline: "Music Theory & Piano Lessons",
    tutorAvatar: "D",
    date: "2024-08-20",
    time: "16:00",
    duration: 45,
    totalCost: 30.0,
    status: "cancelled",
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    cancellationDeadline: getCancellationDeadline(new Date("2024-08-20")),
    rating: null,
    cancelledBy: "learner",
    cancelledAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString(),
    refundStatus: "processed",
  },
];

// Get all bookings
export function getMockUserBookings(): BookingWithTutor[] {
  return MOCK_USER_BOOKINGS;
}

// Get bookings by status
export function getMockBookingsByStatus(
  status: "confirmed" | "pending" | "completed" | "cancelled"
): BookingWithTutor[] {
  if (status === "confirmed" || status === "pending") {
    return MOCK_USER_BOOKINGS.filter(b => b.status === status);
  }
  return MOCK_USER_BOOKINGS.filter(b => b.status === status);
}

// Get all upcoming bookings (confirmed + pending)
export function getMockUpcomingBookings(): BookingWithTutor[] {
  return MOCK_USER_BOOKINGS.filter(b => b.status === "confirmed" || b.status === "pending");
}

// Get completed bookings
export function getMockCompletedBookings(): BookingWithTutor[] {
  return MOCK_USER_BOOKINGS.filter(b => b.status === "completed");
}

// Get cancelled bookings
export function getMockCancelledBookings(): BookingWithTutor[] {
  return MOCK_USER_BOOKINGS.filter(b => b.status === "cancelled");
}

// Check if cancellation is allowed (more than 24h before)
export function canCancelBooking(booking: BookingWithTutor): boolean {
  if (booking.status !== "confirmed" && booking.status !== "pending") return false;
  
  const now = new Date();
  const deadline = new Date(booking.cancellationDeadline);
  return now < deadline;
}

// Get refund amount based on cancellation time
export function getRefundAmount(booking: BookingWithTutor): number {
  const now = new Date();
  const sessionDate = new Date(booking.date);
  const hoursBefore = (sessionDate.getTime() - now.getTime()) / (1000 * 60 * 60);

  if (hoursBefore > 24) {
    return booking.totalCost; // Full refund
  } else if (hoursBefore > 2) {
    return booking.totalCost * 0.5; // 50% refund
  }
  return 0; // No refund
}
