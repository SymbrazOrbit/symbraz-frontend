"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import type { BookingWithTutor } from "@/types/booking-dashboard";
import { useBookingsList } from "@/hooks/useBookingsList";
import { useCancelBooking } from "@/hooks/useCancelBooking";
import { BookingCard } from "@/components/bookings/booking-card";
import { BookingFilters } from "@/components/bookings/booking-filters";
import { BookingSort } from "@/components/bookings/booking-sort";
import { EmptyState } from "@/components/bookings/empty-state";
import { BookingDetailsModal } from "@/components/bookings/booking-details-modal";
import { CancelBookingModal } from "@/components/bookings/cancel-booking-modal";
import { RateBookingModal } from "@/components/bookings/rate-booking-modal";

export default function BookingsPage() {
  const bookingsList = useBookingsList();
  const { getCancellationDeadlineText } = useCancelBooking();

  const [selectedBooking, setSelectedBooking] = useState<BookingWithTutor | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [cancelBookingData, setCancelBookingData] = useState<BookingWithTutor | null>(null);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [rateBookingData, setRateBookingData] = useState<BookingWithTutor | null>(null);
  const [rateOpen, setRateOpen] = useState(false);

  const handleSelectBooking = (booking: BookingWithTutor) => {
    setSelectedBooking(booking);
    setDetailsOpen(true);
  };

  const handleCancelClick = (booking: BookingWithTutor) => {
    setCancelBookingData(booking);
    setCancelOpen(true);
  };

  const handleRateClick = (booking: BookingWithTutor) => {
    setRateBookingData(booking);
    setRateOpen(true);
  };

  const handleCancelSuccess = () => {
    // In real app, would refresh bookings list
    // For now, just close the modal
  };

  const handleRateSuccess = () => {
    // In real app, would update booking with rating
  };

  return (
    <div className="min-h-screen bg-surface-bg py-8 px-4">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-text-primary mb-2">
            My Bookings
          </h1>
          <p className="text-text-secondary">
            Manage your tutoring sessions
          </p>
        </motion.div>

        {/* Filters and Sort */}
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

        {/* Bookings Grid */}
        {bookingsList.bookings.length > 0 ? (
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
                onRateClick={handleRateClick}
                index={index}
              />
            ))}
          </motion.div>
        ) : (
          <EmptyState tab={bookingsList.tab} />
        )}
      </div>

      {/* Modals */}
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

      <RateBookingModal
        booking={rateBookingData}
        isOpen={rateOpen}
        onClose={() => setRateOpen(false)}
        onConfirm={handleRateSuccess}
      />
    </div>
  );
}
