"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";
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
  const router = useRouter();
  const role = params.role as string;

  // Validate role is a valid role type
  if (!isValidRole(role)) {
    return null;
  }

  // Auth guard - only checks for access token presence
  useAuthGuard();

  // Fetch user data from /users/me (fresh data with current roles)
  const { data: user, isLoading, error } = useDashboardUser();

  // Role validation against fresh /users/me data (not stale JWT)
  useEffect(() => {
    if (!isLoading && user && !user.roles.includes(role)) {
      router.push("/login");
    }
  }, [user, role, isLoading, router]);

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

  // User holds the required role (validated above in useEffect)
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
