// API-aligned mock availability data
// Shaped to match: { success, statusCode, data: {...}, meta: { timestamp } }
// TODO: Replace with real API calls to GET /tutors/{id}/availability

export interface TimeSlot {
  time: string; // HH:MM format
  available: boolean;
}

export interface AvailabilityDay {
  date: string; // YYYY-MM-DD format
  slots: TimeSlot[];
}

export interface GetAvailabilityResponse {
  success: boolean;
  statusCode: number;
  data: {
    availability: AvailabilityDay[];
  };
  meta: {
    timestamp: string;
  };
}

// Generate mock availability for next 7 days
export const generateMockAvailabilitySlots = (): TimeSlot[] => {
  const slots: TimeSlot[] = [];
  // Generate 30-minute slots from 9 AM to 6 PM
  for (let hour = 9; hour < 18; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {
      const time = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
      // Make 70% of slots available randomly
      slots.push({
        time,
        available: Math.random() > 0.3,
      });
    }
  }
  return slots;
};

// Mock get availability response - API-aligned
export const getMockAvailabilityResponse = (): GetAvailabilityResponse => {
  const availability: AvailabilityDay[] = [];
  const today = new Date();

  // Generate availability for next 7 days
  for (let i = 1; i <= 7; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() + i);

    // Skip weekends (optional)
    if (date.getDay() !== 0 && date.getDay() !== 6) {
      availability.push({
        date: date.toISOString().split("T")[0], // YYYY-MM-DD
        slots: generateMockAvailabilitySlots(),
      });
    }
  }

  return {
    success: true,
    statusCode: 200,
    data: {
      availability,
    },
    meta: {
      timestamp: new Date().toISOString(),
    },
  };
};
