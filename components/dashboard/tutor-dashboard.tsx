"use client";

import { Users, DollarSign, Star, Calendar, Plus, Check, X, ShieldAlert, Briefcase } from "lucide-react";
import Link from "next/link";
import { StatCard } from "./stat-card";
import { WelcomeSection } from "./welcome-section";
import { QuickActions } from "./quick-actions";
import { EmptyState } from "./empty-state";
import { useDashboardUser } from "@/hooks/useDashboardUser";
import {
  useTutorBookings,
  useAcceptBooking,
  useDeclineBooking,
  useMonthlyEarnings,
} from "@/hooks/useTutorBookings";
import { useMyTutorProfile } from "@/hooks/useTutorKyc";
import type { TutorBooking } from "@/types/tutor-booking";

interface TutorDashboardProps {
  userName: string;
}

function formatSessionTime(booking: TutorBooking) {
  const start = new Date(booking.scheduledStartAt);
  return start.toLocaleString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function PendingBookingRow({ booking }: { booking: TutorBooking }) {
  const acceptBooking = useAcceptBooking();
  const declineBooking = useDeclineBooking();
  const isBusy = acceptBooking.isPending || declineBooking.isPending;

  return (
    <div className="flex flex-col gap-3 border-b border-border py-4 last:border-0 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm font-medium text-text-primary">
          {booking.learnerUser.displayName}
        </p>
        <p className="text-xs text-text-secondary">
          {booking.serviceListing.title} - {formatSessionTime(booking)}
        </p>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => acceptBooking.mutate(booking.id)}
          disabled={isBusy}
          className="flex items-center gap-1 rounded-md bg-success/10 px-3 py-1.5 text-xs font-medium text-success transition-colors hover:bg-success/20 disabled:opacity-50"
        >
          <Check className="h-3.5 w-3.5" />
          Accept
        </button>
        <button
          onClick={() => declineBooking.mutate({ id: booking.id })}
          disabled={isBusy}
          className="flex items-center gap-1 rounded-md bg-error/10 px-3 py-1.5 text-xs font-medium text-error transition-colors hover:bg-error/20 disabled:opacity-50"
        >
          <X className="h-3.5 w-3.5" />
          Decline
        </button>
      </div>
    </div>
  );
}

function UpcomingSessionRow({ booking }: { booking: TutorBooking }) {
  return (
    <div className="flex items-center justify-between border-b border-border py-4 last:border-0">
      <div>
        <p className="text-sm font-medium text-text-primary">
          {booking.learnerUser.displayName}
        </p>
        <p className="text-xs text-text-secondary">
          {booking.serviceListing.title} - {formatSessionTime(booking)}
        </p>
      </div>
      <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
        {booking.status === "in_progress" ? "In progress" : "Confirmed"}
      </span>
    </div>
  );
}

export function TutorDashboard({ userName }: TutorDashboardProps) {
  const { data: user } = useDashboardUser();
  const {
    pending,
    upcoming,
    isLoading: bookingsLoading,
    activeStudentCount,
  } = useTutorBookings(user?.id);
  const { monthlyTotal, isLoading: earningsLoading } = useMonthlyEarnings();
  const { data: tutorProfile } = useMyTutorProfile();

  // No backend endpoint yet for tutor rating/review aggregation
  const rating = null;

  const quickActions = [
    {
      label: "Create listing",
      description: "Launch a new tutoring service for learners",
      icon: <Plus className="h-5 w-5" />,
      href: "/tutor/listings/new",
      variant: "primary" as const,
    },
    {
      label: "Browse Opportunities",
      description: "Find and view available consulting opportunities",
      icon: <Briefcase className="h-5 w-5" />,
      href: "/tutor/opportunities",
    },
    {
      label: "View portfolio",
      description: "Manage your portfolio and expertise",
      icon: <Users className="h-5 w-5" />,
      href: "#",
    },
  ];

  return (
    <div className="space-y-8">
      <WelcomeSection userName={userName} role="tutor" />

      {/* KYC verification banner */}
      {tutorProfile && tutorProfile.kycStatus !== "verified" && (
        <div className="flex flex-col gap-3 rounded-lg border border-warning/30 bg-warning/5 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <ShieldAlert className="h-5 w-5 shrink-0 text-warning" />
            <div>
              <p className="text-sm font-medium text-text-primary">
                Verification required
              </p>
              <p className="text-xs text-text-secondary">
                You must complete identity verification before you can
                publish listings or receive payments.
              </p>
            </div>
          </div>
          <Link
            href="/tutor/verification"
            className="shrink-0 rounded-md bg-warning px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-warning/90 text-center"
          >
            Complete verification
          </Link>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Active Students"
          value={bookingsLoading ? "-" : activeStudentCount}
          icon={<Users className="h-5 w-5" />}
          color="blue"
          delay={0}
        />

        <StatCard
          label="Monthly Earnings"
          value={earningsLoading ? "-" : `$${monthlyTotal.toFixed(2)}`}
          icon={<DollarSign className="h-5 w-5" />}
          color="green"
          delay={0.05}
        />

        <StatCard
          label="Your Rating"
          value={rating ?? "N/A"}
          subtext="Rating data coming soon"
          icon={<Star className="h-5 w-5" />}
          color="yellow"
          delay={0.1}
        />

        <StatCard
          label="Pending Requests"
          value={bookingsLoading ? "-" : pending.length}
          icon={<Users className="h-5 w-5" />}
          color="purple"
          delay={0.15}
        />
      </div>

      {/* Quick Actions */}
      <QuickActions actions={quickActions} delay={0.2} />

      {/* Pending booking requests */}
      {pending.length > 0 && (
        <div className="rounded-lg border border-border bg-surface-card p-6">
          <h2 className="mb-2 text-lg font-semibold text-text-primary">
            Booking requests awaiting your response
          </h2>
          <div>
            {pending.map((booking) => (
              <PendingBookingRow key={booking.id} booking={booking} />
            ))}
          </div>
        </div>
      )}

      {/* Upcoming Sessions */}
      <div className="rounded-lg border border-border bg-surface-card p-6">
        <h2 className="mb-6 text-lg font-semibold text-text-primary">
          Upcoming sessions
        </h2>

        {bookingsLoading ? (
          <div className="flex items-center justify-center py-8">
            <div className="h-6 w-6 animate-spin rounded-full border-4 border-border border-t-primary" />
          </div>
        ) : upcoming.length > 0 ? (
          <div>
            {upcoming.map((booking) => (
              <UpcomingSessionRow key={booking.id} booking={booking} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<Calendar className="h-12 w-12" />}
            title="No sessions scheduled"
            description="Your upcoming tutoring sessions will appear here."
            delay={0.3}
          />
        )}
      </div>
    </div>
  );
}
