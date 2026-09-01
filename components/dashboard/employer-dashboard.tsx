"use client";

import { Briefcase, Users, FileText, Clock, Plus } from "lucide-react";
import { StatCard } from "./stat-card";
import { WelcomeSection } from "./welcome-section";
import { QuickActions } from "./quick-actions";
import { RecentActivity } from "./recent-activity";
import { EmptyState } from "./empty-state";

interface EmployerDashboardProps {
  userName: string;
}

export function EmployerDashboard({ userName }: EmployerDashboardProps) {
  // TODO: Replace with real API data from GET /employer-profiles/me or similar
  const stats = {
    openPositions: 3,
    applications: 12,
    hired: 2,
    hiredThisMonth: 1,
  };

  // TODO: Replace with real data from GET /opportunities or /interviews
  const recentActivities = [
    {
      id: "1",
      title: "New application",
      description: "Sarah Chen applied for your Python Developer position",
      timestamp: "Just now",
      icon: <FileText className="h-5 w-5" />,
      status: "pending" as const,
    },
    {
      id: "2",
      title: "Interview scheduled",
      description: "Your interview with John Smith is tomorrow at 2 PM",
      timestamp: "2 hours ago",
      icon: <Clock className="h-5 w-5" />,
      status: "pending" as const,
    },
    {
      id: "3",
      title: "New hire confirmed",
      description: "Marcus Johnson accepted your offer",
      timestamp: "3 days ago",
      icon: <Users className="h-5 w-5" />,
      status: "success" as const,
    },
  ];

  const quickActions = [
    {
      label: "Post opportunity",
      description: "Create a new job or project",
      icon: <Plus className="h-5 w-5" />,
      href: "/employer/opportunities/new",
      variant: "primary" as const,
    },
    {
      label: "Find experts",
      description: "Search and browse expert profiles",
      icon: <Users className="h-5 w-5" />,
      href: "/employer/search",
    },
    {
      label: "View contracts",
      description: "Check your active contracts",
      icon: <FileText className="h-5 w-5" />,
      href: "/employer/contracts",
    },
  ];

  return (
    <div className="space-y-8">
      <WelcomeSection userName={userName} role="employer" />

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Open Positions"
          value={stats.openPositions}
          icon={<Briefcase className="h-5 w-5" />}
          color="blue"
          delay={0}
        />

        <StatCard
          label="Applications"
          value={stats.applications}
          subtext="Waiting for review"
          icon={<FileText className="h-5 w-5" />}
          color="purple"
          delay={0.05}
        />

        <StatCard
          label="Hired"
          value={stats.hired}
          trend="up"
          trendValue={`${stats.hiredThisMonth} this month`}
          icon={<Users className="h-5 w-5" />}
          color="green"
          delay={0.1}
        />

        <StatCard
          label="Pending Interviews"
          value="2"
          subtext="This week"
          icon={<Clock className="h-5 w-5" />}
          color="orange"
          delay={0.15}
        />
      </div>

      {/* Quick Actions */}
      <QuickActions actions={quickActions} delay={0.2} />

      {/* Active Projects - TODO: Replace with real data */}
      <div className="rounded-lg border border-border bg-surface-card p-6">
        <h2 className="mb-6 text-lg font-semibold text-text-primary">
          Active projects
        </h2>
        <EmptyState
          icon={<Briefcase className="h-12 w-12" />}
          title="No active projects yet"
          description="Create a new opportunity to start hiring experts for your projects."
          actionLabel="Post opportunity"
          actionHref="/employer/opportunities/new"
          delay={0.3}
        />
      </div>

      {/* Recent Activity */}
      <RecentActivity activities={recentActivities} delay={0.35} />
    </div>
  );
}
