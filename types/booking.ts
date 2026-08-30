export interface BookingSlot {
  time: string; // "09:00", "09:30", etc.
  available: boolean;
}

export interface AvailabilityResponse {
  success: boolean;
  statusCode: number;
  data: {
    date: string;
    tutorTimezone: string;
    slots: BookingSlot[];
  };
  meta: {
    timestamp: string;
  };
}

export interface BookingRequest {
  tutorId: string;
  date: string; // "2024-09-15"
  time: string; // "14:00"
  duration: number; // 30, 60, or 90
  totalCost: number;
}

export interface BookingState {
  selectedDate: string | null;
  selectedTime: string | null;
  duration: 30 | 60 | 90;
  totalCost: number;
}
