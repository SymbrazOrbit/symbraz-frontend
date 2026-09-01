"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, BookOpen } from "lucide-react";
import type { BookingTab } from "@/types/booking-dashboard";

interface EmptyStateProps {
  tab: BookingTab;
}

export function EmptyState({ tab }: EmptyStateProps) {
  const getEmptyState = (tab: BookingTab) => {
    switch (tab) {
      case "upcoming":
        return {
          icon: Calendar,
          title: "No Upcoming Bookings",
          description: "You haven't booked any sessions yet. Browse our tutors to get started!",
          buttonText: "Find a Tutor",
          buttonHref: "/learner/search",
        };
      case "completed":
        return {
          icon: BookOpen,
          title: "No Completed Sessions",
          description: "Once you complete a session with a tutor, it will appear here.",
          buttonText: "Book Your First Session",
          buttonHref: "/learner/search",
        };
      case "cancelled":
        return {
          icon: Calendar,
          title: "No Cancelled Bookings",
          description: "Your cancelled sessions will appear here.",
          buttonText: "Browse Tutors",
          buttonHref: "/learner/search",
        };
    }
  };

  const state = getEmptyState(tab);
  const Icon = state.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-16 px-4 text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.1 }}
        className="mb-4 p-4 rounded-full bg-primary/10"
      >
        <Icon className="h-8 w-8 text-primary" />
      </motion.div>

      <h3 className="text-lg font-semibold text-text-primary mb-2">
        {state.title}
      </h3>

      <p className="text-text-secondary text-sm mb-6 max-w-md">
        {state.description}
      </p>

      <Link
        href={state.buttonHref}
        className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium"
      >
        {state.buttonText}
      </Link>
    </motion.div>
  );
}
