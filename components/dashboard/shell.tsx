"use client";

import { useState } from "react";
import { TopNav } from "./top-nav";
import { Sidebar } from "./sidebar";
import { RoleSwitcher } from "./role-switcher";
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
  role,
  userDisplayName = "User",
  userPhotoUrl,
  walletBalance = "0.00",
  availableRoles = [],
  children,
}: DashboardShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [roleSwitcherOpen, setRoleSwitcherOpen] = useState(false);

  // Filter out current role from switcher
  const otherRoles = availableRoles.filter((r) => r !== role);

  return (
    <div className="flex h-screen flex-col bg-surface-bg">
      {/* Top Navigation */}
      <TopNav
        role={role}
        userDisplayName={userDisplayName}
        userPhotoUrl={userPhotoUrl}
        walletBalance={walletBalance}
        onRoleSwitchClick={() => setRoleSwitcherOpen(true)}
        onMenuClick={() => setSidebarOpen(!sidebarOpen)}
      />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        {showSidebar && (  // ✅ Only renders when true
          <Sidebar
          role={role}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        )}
        {/* <Sidebar
          role={role}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        /> */}

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="px-4 py-6 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </div>

      {/* Role Switcher Modal */}
      {otherRoles.length > 0 && (
        <RoleSwitcher
          currentRole={role}
          availableRoles={otherRoles}
          isOpen={roleSwitcherOpen}
          onClose={() => setRoleSwitcherOpen(false)}
        />
      )}
    </div>
  );
}
