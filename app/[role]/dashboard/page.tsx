"use client";

import { useParams } from "next/navigation";
import { getRoleLabel, isValidRole } from "@/lib/dashboard-items";

export default function DashboardHome() {
  const params = useParams();
  const role = params.role as string;

  if (!isValidRole(role)) {
    return null;
  }

  const roleLabel = getRoleLabel(role);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">
          Welcome back to {roleLabel} Dashboard
        </h1>
        <p className="mt-2 text-text-secondary">
          Here is an overview of your {roleLabel} account
        </p>
      </div>

      {/* Placeholder Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="rounded-lg border border-border bg-surface-card p-6"
          >
            <div className="h-4 w-24 rounded bg-border" />
            <div className="mt-3 h-8 w-16 rounded bg-border" />
          </div>
        ))}
      </div>

      {/* Placeholder Content Section */}
      <div className="rounded-lg border border-border bg-surface-card p-6">
        <h2 className="text-lg font-semibold text-text-primary">
          Recent Activity
        </h2>
        <p className="mt-4 text-sm text-text-secondary">
          Your recent activity will appear here
        </p>
      </div>
    </div>
  );
}
