"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { MOCK_TUTORS } from "@/lib/mock-data/tutors";
import { getMockAvailabilitySlots } from "@/lib/mock-data/booking";
import { useBookingForm } from "@/hooks/useBookingForm";
import { useState, useMemo } from "react";
import { TutorSummary } from "@/components/booking/tutor-summary";
import { CalendarSelector } from "@/components/booking/calendar-selector";
import { TimeSlotSelector } from "@/components/booking/time-slot-selector";
import { DurationSelector } from "@/components/booking/duration-selector";
import { BookingSummary } from "@/components/booking/booking-summary";

export default function BookingPage() {
  const params = useParams();
  const tutorId = (params?.tutorId as string) || "";
  const role = "learner";

  // Get tutor data
  const tutor = tutorId ? MOCK_TUTORS[tutorId] : null;

  // Initialize booking form state
  const bookingForm = useBookingForm(tutor?.hourlyRate || 0);

  // Get availability slots for selected date
  const [isLoadingSlots, setIsLoadingSlots] = useState(false);
  const availabilitySlots = useMemo(() => {
    if (!bookingForm.state.selectedDate) return null;
    
    setIsLoadingSlots(true);
    // Simulate network delay
    setTimeout(() => setIsLoadingSlots(false), 300);
    
    const response = getMockAvailabilitySlots(tutorId, bookingForm.state.selectedDate);
    return response.data.slots;
  }, [bookingForm.state.selectedDate, tutorId]);

  // Error state: tutor not found
  if (!tutor) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-2xl font-bold text-text-primary mb-4">
            Tutor not found
          </h1>
          <p className="text-text-secondary mb-6">
            The tutor you're looking for doesn't exist.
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
        {/* Back Link */}
        <motion.div
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link
            href={`/${role}/tutors/${tutorId}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to tutor profile
          </Link>
        </motion.div>

        {/* Page Title */}
        <motion.h1
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-text-primary mb-8"
        >
          Book a Session with {tutor.displayName}
        </motion.h1>

        {/* Main Layout */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Form Column */}
          <div className="lg:col-span-2 space-y-6">
            <TutorSummary tutor={tutor} role={role} />
            <CalendarSelector
              selectedDate={bookingForm.state.selectedDate}
              onSelectDate={bookingForm.setSelectedDate}
            />

            {bookingForm.state.selectedDate && (
              <>
                <TimeSlotSelector
                  slots={availabilitySlots}
                  isLoading={isLoadingSlots}
                  selectedTime={bookingForm.state.selectedTime}
                  onSelectTime={bookingForm.setSelectedTime}
                />
              </>
            )}

            <DurationSelector
              duration={bookingForm.state.duration}
              hourlyRate={tutor.hourlyRate}
              onSelectDuration={bookingForm.setDuration}
            />
          </div>

          {/* Summary Column */}
          <div className="lg:col-span-1">
            <BookingSummary
              tutor={tutor}
              selectedDate={bookingForm.state.selectedDate}
              selectedTime={bookingForm.state.selectedTime}
              duration={bookingForm.state.duration}
              totalCost={bookingForm.state.totalCost}
              tutorId={tutorId}
              isComplete={bookingForm.isComplete()}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
