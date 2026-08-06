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

  // Redirect to login if there's no access token
  useAuthGuard();

  // Validate URL role
  if (!isValidRole(role)) {
    return null;
  }

  // Fetch latest user data
  const { data: user, isLoading, error } = useDashboardUser();

  // Validate the user's role after loading
  useEffect(() => {
    if (isLoading) return;

    if (!user) {
      router.replace("/login");
      return;
    }

    if (!user.roles.includes(role)) {
      router.replace("/login");
    }
  }, [isLoading, user, role, router]);

  // Loading state
  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-surface-bg">
        <div className="space-y-4 text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-border border-t-primary" />
          <p className="text-sm text-text-secondary">
            Loading dashboard...
          </p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex h-screen items-center justify-center bg-surface-bg">
        <div className="space-y-4 text-center">
          <p className="text-sm text-error">
            Failed to load dashboard
          </p>
          <p className="text-xs text-text-secondary">
            Please refresh the page or log in again.
          </p>
        </div>
      </div>
    );
  }

  // Prevent rendering while redirecting
  if (!user || !user.roles.includes(role)) {
    return null;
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