"use client";

import { useState, useCallback, useMemo } from "react";
import type { BookingState } from "@/types/booking";
import { calculateSessionCost } from "@/lib/booking-utils";

interface BookingFormCore {
  selectedDate: string | null;
  selectedTime: string | null;
  duration: 30 | 60 | 90;
}

export function useBookingForm(hourlyRate: number) {
  const [core, setCore] = useState<BookingFormCore>({
    selectedDate: null,
    selectedTime: null,
    duration: 60,
  });

  // Derived, not stored: totalCost always tracks the current hourlyRate and
  // duration on every render, so there's no separate state to keep in sync
  // (hourlyRate itself arrives asynchronously once the listing loads).
  const totalCost = useMemo(
    () => calculateSessionCost(hourlyRate, core.duration),
    [hourlyRate, core.duration]
  );

  const state: BookingState = { ...core, totalCost };

  const setSelectedDate = useCallback((date: string | null) => {
    setCore((prev) => ({
      ...prev,
      selectedDate: date,
      selectedTime: null, // Reset time when date changes
    }));
  }, []);

  const setSelectedTime = useCallback((time: string | null) => {
    setCore((prev) => ({ ...prev, selectedTime: time }));
  }, []);

  const setDuration = useCallback((duration: 30 | 60 | 90) => {
    setCore((prev) => ({ ...prev, duration }));
  }, []);

  const isComplete = useCallback(() => {
    return !!core.selectedDate && !!core.selectedTime && core.duration > 0;
  }, [core.selectedDate, core.selectedTime, core.duration]);

  const reset = useCallback(() => {
    setCore({ selectedDate: null, selectedTime: null, duration: 60 });
  }, []);

  return {
    state,
    setSelectedDate,
    setSelectedTime,
    setDuration,
    isComplete,
    reset,
  };
}