"use client";

import { useParams } from "next/navigation";
import { useAuthGuard } from "@/hooks/useAuthGuard";
import { useDashboardUser } from "@/hooks/useDashboardUser";
import { DashboardShell } from "@/components/dashboard/shell";
import { isValidRole } from "@/lib/dashboard-items";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const params = useParams();
  const role = params.role as string;

  // Validate role
  if (!isValidRole(role)) {
    return null; // or redirect, handled by next middleware
  }

  // Auth guard - check access token and role membership
  useAuthGuard({ requiredRole: role });

  // Fetch user data
  const { data: user, isLoading, error } = useDashboardUser();

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-surface-bg">
        <div className="space-y-4 text-center">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-border border-t-primary mx-auto" />
          <p className="text-sm text-text-secondary">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="flex h-screen items-center justify-center bg-surface-bg">
        <div className="space-y-4 text-center">
          <p className="text-sm text-error">Failed to load dashboard</p>
          <p className="text-xs text-text-secondary">
            Please refresh the page or log in again
          </p>
        </div>
      </div>
    );
  }

  // Check user holds the required role
  if (!user.roles.includes(role)) {
    return (
      <div className="flex h-screen items-center justify-center bg-surface-bg">
        <div className="space-y-4 text-center">
          <p className="text-sm text-error">
            You do not have access to this role
          </p>
        </div>
      </div>
    );
  }

  return (
    <DashboardShell
      role={role}
      userDisplayName={user.displayName || user.firstName}
      userPhotoUrl={user.photoUrl || undefined}
      availableRoles={user.roles}
    >
      {children}
    </DashboardShell>
  );
}
