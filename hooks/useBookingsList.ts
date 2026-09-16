"use client";

import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { listMyBookings } from "@/lib/api/bookings";
import type { Booking, BookingStatus } from "@/types/booking";
import type { BookingTab, SortOption } from "@/types/booking-dashboard";

const TAB_STATUSES: Record<BookingTab, BookingStatus[]> = {
  upcoming: ["pending_tutor_acceptance", "confirmed", "in_progress"],
  completed: ["completed"],
  // "disputed" has no clean home in a 3-tab view - it's not a normal
  // successful completion, so it's grouped here rather than invented a
  // fourth tab for what should be a rare state.
  cancelled: ["cancelled", "declined", "no_show", "disputed"],
};

export function useBookingsList() {
  const [tab, setTab] = useState<BookingTab>("upcoming");
  const [sortBy, setSortBy] = useState<SortOption>("date");
  const [filterTutorId, setFilterTutorId] = useState<string | undefined>();

  const { data: allBookings, isLoading, isError, refetch } = useQuery({
    queryKey: ["my-bookings"],
    queryFn: listMyBookings,
    staleTime: 60 * 1000,
  });

  const tabBookings = useMemo(() => {
    if (!allBookings) return [];
    const statuses = TAB_STATUSES[tab];
    return allBookings.filter((b) => statuses.includes(b.status));
  }, [allBookings, tab]);

  const filteredBookings = useMemo(() => {
    if (!filterTutorId) return tabBookings;
    return tabBookings.filter((b) => b.tutorUserId === filterTutorId);
  }, [tabBookings, filterTutorId]);

  const sortedBookings = useMemo(() => {
    const bookings = [...filteredBookings];

    switch (sortBy) {
      case "date":
        bookings.sort(
          (a, b) => new Date(a.scheduledStartAt).getTime() - new Date(b.scheduledStartAt).getTime()
        );
        break;
      case "status":
        bookings.sort((a, b) => a.status.localeCompare(b.status));
        break;
      case "tutor":
        bookings.sort((a, b) => a.tutorUser.displayName.localeCompare(b.tutorUser.displayName));
        break;
    }

    return bookings;
  }, [filteredBookings, sortBy]);

  const uniqueTutors = useMemo(() => {
    const tutorMap = new Map<string, { id: string; name: string }>();
    tabBookings.forEach((booking: Booking) => {
      if (!tutorMap.has(booking.tutorUserId)) {
        tutorMap.set(booking.tutorUserId, {
          id: booking.tutorUserId,
          name: booking.tutorUser.displayName,
        });
      }
    });
    return Array.from(tutorMap.values());
  }, [tabBookings]);

  return {
    bookings: sortedBookings,
    isLoading,
    isError,
    refetch,
    tab,
    setTab,
    sortBy,
    setSortBy,
    filterTutorId,
    setFilterTutorId,
    uniqueTutors,
    totalCount: tabBookings.length,
  };
}