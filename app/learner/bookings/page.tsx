"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import type { Booking } from "@/types/booking";
import { useBookingsList } from "@/hooks/useBookingsList";
import { BookingCard } from "@/components/bookings/booking-card";
import { BookingFilters } from "@/components/bookings/booking-filters";
import { BookingSort } from "@/components/bookings/booking-sort";
import { EmptyState } from "@/components/bookings/empty-state";
import { BookingDetailsModal } from "@/components/bookings/booking-details-modal";
import { CancelBookingModal } from "@/components/bookings/cancel-booking-modal";

export default function BookingsPage() {
  const bookingsList = useBookingsList();

  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [cancelBookingData, setCancelBookingData] = useState<Booking | null>(null);
  const [cancelOpen, setCancelOpen] = useState(false);

  const handleSelectBooking = (booking: Booking) => {
    setSelectedBooking(booking);
    setDetailsOpen(true);
  };

  const handleCancelClick = (booking: Booking) => {
    setCancelBookingData(booking);
    setCancelOpen(true);
  };

  const handleCancelSuccess = () => {
    bookingsList.refetch();
  };

  return (
    <div className="min-h-screen bg-surface-bg py-8 px-4">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-text-primary mb-2">My Bookings</h1>
          <p className="text-text-secondary">Manage your tutoring sessions</p>
        </motion.div>

        <div className="mb-8 space-y-4">
          <BookingFilters
            tab={bookingsList.tab}
            onTabChange={bookingsList.setTab}
            tutorId={bookingsList.filterTutorId}
            onTutorChange={bookingsList.setFilterTutorId}
            tutorOptions={bookingsList.uniqueTutors}
            bookingCount={bookingsList.bookings.length}
          />

          {bookingsList.bookings.length > 0 && (
            <div className="flex justify-end">
              <BookingSort
                sortBy={bookingsList.sortBy}
                onSortChange={bookingsList.setSortBy}
              />
            </div>
          )}
        </div>

        {bookingsList.isLoading ? (
          <p className="text-text-secondary">Loading bookings...</p>
        ) : bookingsList.bookings.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
          >
            {bookingsList.bookings.map((booking, index) => (
              <BookingCard
                key={booking.id}
                booking={booking}
                onSelectBooking={handleSelectBooking}
                onCancelClick={handleCancelClick}
                index={index}
              />
            ))}
          </motion.div>
        ) : (
          <EmptyState tab={bookingsList.tab} />
        )}
      </div>

      <BookingDetailsModal
        booking={selectedBooking}
        isOpen={detailsOpen}
        onClose={() => setDetailsOpen(false)}
      />

      <CancelBookingModal
        booking={cancelBookingData}
        isOpen={cancelOpen}
        onClose={() => setCancelOpen(false)}
        onConfirm={handleCancelSuccess}
      />
    </div>
  );
}