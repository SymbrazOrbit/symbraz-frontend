import type { AvailabilityResponse, BookingSlot } from "@/types/booking";

// Generate time slots from 9 AM to 6 PM in 30-minute increments
function generateTimeSlots(): BookingSlot[] {
  const slots: BookingSlot[] = [];
  for (let hour = 9; hour <= 17; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {
      const time = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
      // Mock: randomly mark some slots as booked (30% chance)
      const available = Math.random() > 0.3;
      slots.push({ time, available });
    }
  }
  return slots;
}

// Get availability for a specific tutor and date
export function getMockAvailabilitySlots(
  tutorId: string,
  date: string
): AvailabilityResponse {
  return {
    success: true,
    statusCode: 200,
    data: {
      date,
      tutorTimezone: "America/New_York",
      slots: generateTimeSlots(),
    },
    meta: {
      timestamp: new Date().toISOString(),
    },
  };
}

// Helper to format time as 12-hour format
export function formatTime12Hour(time24: string): string {
  const [hours, minutes] = time24.split(":");
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? "PM" : "AM";
  const hour12 = hour % 12 || 12;
  return `${hour12}:${minutes} ${ampm}`;
}

// Helper to get date string in YYYY-MM-DD format
export function getDateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// Helper to check if date is at least 7 days in the future
export function isValidBookingDate(date: Date): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const targetDate = new Date(date);
  targetDate.setHours(0, 0, 0, 0);
  
  const daysInFuture = Math.floor((targetDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  return daysInFuture >= 7;
}

// Helper to get date range for calendar (7 days to 60 days from now)
export function getBookingDateRange(): { start: Date; end: Date } {
  const start = new Date();
  start.setDate(start.getDate() + 7);
  
  const end = new Date();
  end.setDate(end.getDate() + 60);
  
  return { start, end };
}

// Helper to calculate cost
export function calculateSessionCost(hourlyRate: number, duration: number): number {
  return Math.round((hourlyRate / 60) * duration * 100) / 100;
}
