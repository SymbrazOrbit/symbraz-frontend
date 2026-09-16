"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Loader2, AlertCircle } from "lucide-react";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTutorDetail, useTutorListings } from "@/hooks/useTutorDetail";
import { getListingAvailability } from "@/lib/api/tutors";
import { useBookingForm } from "@/hooks/useBookingForm";
import { TutorSummary } from "@/components/booking/tutor-summary";
import { CalendarSelector } from "@/components/booking/calendar-selector";
import { TimeSlotSelector } from "@/components/booking/time-slot-selector";
import { DurationSelector } from "@/components/booking/duration-selector";
import { BookingSummary } from "@/components/booking/booking-summary";
import type { AvailabilitySlot } from "@/types/tutor";

// The URL param here is the tutor's profile id, not a specific listing -
// a tutor can publish several listings. This picks their first published
// one to book against. If a tutor ever has more than one, this page should
// grow a listing picker; out of scope for now (backend has no notion of a
// "default" listing to pick from otherwise).
export default function BookingPage() {
  const params = useParams();
  const tutorId = (params?.tutorId as string) || "";
  const role = "learner";

  const { data: tutor, isLoading: tutorLoading } = useTutorDetail(tutorId);
  const { data: listings, isLoading: listingsLoading } = useTutorListings(tutorId);
  const listing = listings?.[0];

  const bookingForm = useBookingForm(listing ? Number(listing.price) : 0);
  const [selectedSlot, setSelectedSlot] = useState<AvailabilitySlot | null>(null);

  const { data: availability, isLoading: isLoadingSlots } = useQuery({
    queryKey: ["listing-availability", listing?.id, bookingForm.state.selectedDate, bookingForm.state.duration],
    queryFn: () =>
      getListingAvailability(listing!.id, bookingForm.state.selectedDate!, bookingForm.state.duration),
    enabled: !!listing && !!bookingForm.state.selectedDate,
  });

  const handleSelectDate = (date: string | null) => {
    bookingForm.setSelectedDate(date);
    setSelectedSlot(null);
  };

  const isComplete =
    !!bookingForm.state.selectedDate && !!selectedSlot && bookingForm.state.duration > 0;

  if (tutorLoading || listingsLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!tutor || !listing) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <AlertCircle className="mx-auto mb-4 h-8 w-8 text-error" />
          <h1 className="text-2xl font-bold text-text-primary mb-4">
            {!tutor ? "Tutor not found" : "No bookable services"}
          </h1>
          <p className="text-text-secondary mb-6">
            {!tutor
              ? "The tutor you're looking for doesn't exist."
              : "This tutor doesn't have any published services to book right now."}
          </p>
          <Link
            href={`/${role}/search`}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-white hover:bg-primary/90 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to search
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-bg py-8 px-4">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="mb-8">
          <Link
            href={`/${role}/tutors/${tutorId}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to tutor profile
          </Link>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-text-primary mb-8"
        >
          Book a Session with {tutor.user.displayName}
        </motion.h1>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <TutorSummary tutor={tutor} listing={listing} role={role} />
            <CalendarSelector
              selectedDate={bookingForm.state.selectedDate}
              onSelectDate={handleSelectDate}
            />

            {bookingForm.state.selectedDate && (
              <TimeSlotSelector
                slots={availability?.slots}
                isLoading={isLoadingSlots}
                selectedStartAt={selectedSlot?.startAt ?? null}
                onSelectSlot={setSelectedSlot}
              />
            )}

            <DurationSelector
              duration={bookingForm.state.duration}
              hourlyRate={Number(listing.price)}
              onSelectDuration={(duration) => {
                bookingForm.setDuration(duration);
                setSelectedSlot(null);
              }}
            />
          </div>

          <div className="lg:col-span-1">
            <BookingSummary
              tutor={tutor}
              listing={listing}
              selectedDate={bookingForm.state.selectedDate}
              selectedSlot={selectedSlot}
              duration={bookingForm.state.duration}
              totalCost={bookingForm.state.totalCost}
              tutorId={tutorId}
              isComplete={isComplete}
            />
          </div>
        </div>
      </div>
    </div>
  );
}