// TutorBooking has been consolidated into the single canonical Booking
// type in types/booking.ts, this file is kept only so existing imports
// of TutorBooking (tutor-dashboard.tsx, useTutorBookings.ts) keep working
// without needing to touch those files too.
export type { Booking as TutorBooking } from "./booking";