"use client";

export const dynamic = "force-static";
export const dynamicParams = false;

import { useParams } from "next/navigation";
import { useDashboardUser } from "@/hooks/useDashboardUser";
import { isValidRole } from "@/lib/dashboard-items";
import { LearnerDashboard } from "@/components/dashboard/learner-dashboard";
import { TutorDashboard } from "@/components/dashboard/tutor-dashboard";
import { EmployerDashboard } from "@/components/dashboard/employer-dashboard";

export default function DashboardHome() {
  const params = useParams();
  const role = params.role as string;
  const { data: user, isLoading } = useDashboardUser();

  if (!isValidRole(role)) {
    return null;
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-border border-t-primary" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-text-secondary">Failed to load dashboard</p>
      </div>
    );
  }

  const renderDashboard = () => {
    const userName = user.displayName || user.firstName;

    switch (role) {
      case "learner":
        return <LearnerDashboard userName={userName} />;
      case "tutor":
        return <TutorDashboard userName={userName} />;
      case "employer":
        return <EmployerDashboard userName={userName} />;
      default:
        return null;
    }
  };

  return renderDashboard();
}

