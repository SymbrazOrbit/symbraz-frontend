"use client";

import { useState, useCallback } from "react";
import type { BookingState } from "@/types/booking";
import { calculateSessionCost } from "@/lib/mock-data/booking";

export function useBookingForm(hourlyRate: number) {
  const [state, setState] = useState<BookingState>({
    selectedDate: null,
    selectedTime: null,
    duration: 60,
    totalCost: 0,
  });

  const setSelectedDate = useCallback((date: string | null) => {
    setState(prev => ({
      ...prev,
      selectedDate: date,
      selectedTime: null, // Reset time when date changes
    }));
  }, []);

  const setSelectedTime = useCallback((time: string | null) => {
    setState(prev => ({
      ...prev,
      selectedTime: time,
    }));
  }, []);

  const setDuration = useCallback((duration: 30 | 60 | 90) => {
    const totalCost = calculateSessionCost(hourlyRate, duration);
    setState(prev => ({
      ...prev,
      duration,
      totalCost,
    }));
  }, [hourlyRate]);

  // Update total cost when hourly rate changes
  const updateCost = useCallback(() => {
    const totalCost = calculateSessionCost(hourlyRate, state.duration);
    setState(prev => ({
      ...prev,
      totalCost,
    }));
  }, [hourlyRate, state.duration]);

  const isComplete = useCallback(() => {
    return !!state.selectedDate && !!state.selectedTime && state.duration > 0;
  }, [state.selectedDate, state.selectedTime, state.duration]);

  const reset = useCallback(() => {
    setState({
      selectedDate: null,
      selectedTime: null,
      duration: 60,
      totalCost: 0,
    });
  }, []);

  return {
    state,
    setSelectedDate,
    setSelectedTime,
    setDuration,
    updateCost,
    isComplete,
    reset,
  };
}
