// View-layer types for the "My Bookings" dashboard. The actual booking data
// shape lives in types/booking.ts (Booking, BookingStatus) and matches the
// real backend response - this file only holds UI concerns like which tab
// or sort order is selected.
export type BookingTab = "upcoming" | "completed" | "cancelled";
export type SortOption = "date" | "status" | "tutor";