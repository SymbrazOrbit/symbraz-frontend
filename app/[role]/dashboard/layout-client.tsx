
"use client";

import { useParams, usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuthGuard } from "@/hooks/useAuthGuard";
import { useDashboardUser } from "@/hooks/useDashboardUser";
import { DashboardShell } from "@/components/dashboard/shell";
import { isValidRole } from "@/lib/dashboard-items";

// The role-neutral part of the Paystack callback path.
const WALLET_CALLBACK_SUFFIX = "/wallet/deposit/callback";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const params = useParams();
  const router = useRouter();
  const pathname = usePathname();
  const role = params.role as string;

  // All hooks must run before any conditional return.
  useAuthGuard();

  const { data: user, isLoading, error } = useDashboardUser();

  // Validate the user's role after loading.
  useEffect(() => {
    if (!isValidRole(role) || isLoading) return;

    if (!user) {
      router.replace("/login");
      return;
    }

    if (!user.roles.includes(role)) {
      // Paystack returns users to a fixed callback URL under /learner/...
      // Redirect users to a role they actually hold.
      if (pathname.endsWith(WALLET_CALLBACK_SUFFIX)) {
        const target = user.primaryRole ?? user.roles[0];

        if (target) {
          router.replace(
            `/${target}${WALLET_CALLBACK_SUFFIX}${window.location.search}`
          );
          return;
        }
      }

      router.replace("/login");
    }
  }, [isLoading, user, role, router, pathname]);

  // Conditional returns come after all hooks.
  if (!isValidRole(role)) {
    return null;
  }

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
