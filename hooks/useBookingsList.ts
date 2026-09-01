"use client";

import { useState, useMemo } from "react";
import type {
  BookingWithTutor,
  BookingTab,
  SortOption,
} from "@/types/booking-dashboard";
import {
  getMockUpcomingBookings,
  getMockCompletedBookings,
  getMockCancelledBookings,
} from "@/lib/mock-data/bookings";

export function useBookingsList() {
  const [tab, setTab] = useState<BookingTab>("upcoming");
  const [sortBy, setSortBy] = useState<SortOption>("date");
  const [filterTutorId, setFilterTutorId] = useState<string | undefined>();

  // Get bookings based on tab
  const allBookings = useMemo(() => {
    switch (tab) {
      case "upcoming":
        return getMockUpcomingBookings();
      case "completed":
        return getMockCompletedBookings();
      case "cancelled":
        return getMockCancelledBookings();
      default:
        return [];
    }
  }, [tab]);

  // Filter by tutor if selected
  const filteredBookings = useMemo(() => {
    if (!filterTutorId) return allBookings;
    return allBookings.filter(b => b.tutorId === filterTutorId);
  }, [allBookings, filterTutorId]);

  // Sort bookings
  const sortedBookings = useMemo(() => {
    const bookings = [...filteredBookings];

    switch (sortBy) {
      case "date":
        bookings.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
        break;
      case "status":
        bookings.sort((a, b) => a.status.localeCompare(b.status));
        break;
      case "tutor":
        bookings.sort((a, b) => a.tutorName.localeCompare(b.tutorName));
        break;
      default:
        break;
    }

    return bookings;
  }, [filteredBookings, sortBy]);

  // Get unique tutor IDs for filter
  const uniqueTutors = useMemo(() => {
    const tutorMap = new Map<string, { id: string; name: string }>();
    allBookings.forEach(booking => {
      if (!tutorMap.has(booking.tutorId)) {
        tutorMap.set(booking.tutorId, {
          id: booking.tutorId,
          name: booking.tutorName,
        });
      }
    });
    return Array.from(tutorMap.values());
  }, [allBookings]);

  return {
    bookings: sortedBookings,
    tab,
    setTab,
    sortBy,
    setSortBy,
    filterTutorId,
    setFilterTutorId,
    uniqueTutors,
    totalCount: allBookings.length,
  };
}
