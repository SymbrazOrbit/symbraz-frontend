"use client";

import { useState } from "react";
import { TopNav } from "./top-nav";
import { Sidebar } from "./sidebar";
import { type Role } from "@/lib/dashboard-items";

interface DashboardShellProps {
  role?: Role;
  userDisplayName?: string;
  userPhotoUrl?: string;
  walletBalance?: string;
  availableRoles?: Role[];
  showSidebar?: boolean;
  children: React.ReactNode;
}

export function DashboardShell({
  showSidebar = true,
  role = "learner",
  userDisplayName = "User",
  userPhotoUrl,
  walletBalance = "0.00",
  availableRoles = [],
  children,
}: DashboardShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen flex-col bg-surface-bg">
      {/* Top Navigation */}
      <TopNav
        role={role}
        userDisplayName={userDisplayName}
        userPhotoUrl={userPhotoUrl}
        walletBalance={walletBalance}
        availableRoles={availableRoles}
        onMenuClick={() => setSidebarOpen(!sidebarOpen)}
      />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        {showSidebar && (
          <Sidebar
            role={role}
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="px-4 py-6 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
