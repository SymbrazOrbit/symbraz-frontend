"use client";

import { Users, DollarSign, Star, Calendar, Plus } from "lucide-react";
import { StatCard } from "./stat-card";
import { WelcomeSection } from "./welcome-section";
import { QuickActions } from "./quick-actions";
import { RecentActivity } from "./recent-activity";
import { EmptyState } from "./empty-state";

interface TutorDashboardProps {
  userName: string;
}

export function TutorDashboard({ userName }: TutorDashboardProps) {
  // TODO: Replace with real API data from GET /tutor-profiles/me or similar
  const stats = {
    activeStudents: 8,
    monthlyEarnings: 1240,
    rating: 4.8,
    studentCount: 24,
  };

  // TODO: Replace with real data from GET /bookings or similar
  const recentActivities = [
    {
      id: "1",
      title: "New booking request",
      description: "Sarah requested a Python tutoring session for tomorrow",
      timestamp: "Just now",
      icon: <Calendar className="h-5 w-5" />,
      status: "pending" as const,
    },
    {
      id: "2",
      title: "Earnings updated",
      description: "You earned $75 from a completed session",
      timestamp: "3 hours ago",
      icon: <DollarSign className="h-5 w-5" />,
      status: "success" as const,
    },
    {
      id: "3",
      title: "New 5-star review",
      description: "Michael gave you a 5-star rating",
      timestamp: "Yesterday",
      icon: <Star className="h-5 w-5" />,
      status: "success" as const,
    },
  ];

  const quickActions = [
    {
      label: "Create course",
      description: "Launch a new course for learners",
      icon: <Plus className="h-5 w-5" />,
      href: "/tutor/courses/new",
      variant: "primary" as const,
    },
    {
      label: "View portfolio",
      description: "Manage your portfolio and expertise",
      icon: <Users className="h-5 w-5" />,
      href: "/tutor/portfolio",
    },
    {
      label: "Analytics",
      description: "Check your performance metrics",
      icon: <Star className="h-5 w-5" />,
      href: "/tutor/analytics",
    },
  ];

  return (
    <div className="space-y-8">
      <WelcomeSection userName={userName} role="tutor" />

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Active Students"
          value={stats.activeStudents}
          icon={<Users className="h-5 w-5" />}
          delay={0}
        />
        <StatCard
          label="Monthly Earnings"
          value={`$${stats.monthlyEarnings}`}
          trend="up"
          trendValue="12% vs last month"
          icon={<DollarSign className="h-5 w-5" />}
          delay={0.05}
        />
        <StatCard
          label="Your Rating"
          value={stats.rating}
          subtext={`From ${stats.studentCount} reviews`}
          icon={<Star className="h-5 w-5" />}
          delay={0.1}
        />
        <StatCard
          label="Total Students"
          value={stats.studentCount}
          trend="up"
          trendValue="4 new this month"
          icon={<Users className="h-5 w-5" />}
          delay={0.15}
        />
      </div>

      {/* Quick Actions */}
      <QuickActions actions={quickActions} delay={0.2} />

      {/* Upcoming Sessions - TODO: Replace with real data */}
      <div className="rounded-lg border border-border bg-surface-card p-6">
        <h2 className="mb-6 text-lg font-semibold text-text-primary">
          Upcoming sessions
        </h2>
        <EmptyState
          icon={<Calendar className="h-12 w-12" />}
          title="No sessions scheduled"
          description="Your upcoming tutoring sessions will appear here."
          delay={0.3}
        />
      </div>

      {/* Recent Activity */}
      <RecentActivity activities={recentActivities} delay={0.35} />
    </div>
  );
}
