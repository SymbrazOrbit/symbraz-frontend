"use client";

import * as React from "react";
import { TopNav } from "./top-nav";
import { Sidebar } from "./sidebar";
import type { Role } from "./role-switcher";
import { cn } from "@/lib/utils";

export interface DashboardShellProps {
  children: React.ReactNode;
  activeRole: Role;
  availableRoles: Role[];
  onRoleChange: (role: Role) => void;
  activeNavKey: string;
  onNavigate: (key: string) => void;
  onLogout: () => void;
  walletBalance: string;
  notificationCount?: number;
  messageCount?: number;
}

/**
 * DashboardShell — FRD 5: "Top nav bar + collapsible left sidebar + main
 * content + optional footer. Fully responsive (desktop/tablet/mobile)."
 *
 * Behavior split: sidebar *collapses* to icon-only on desktop/tablet
 * (persistent, user-toggled), but becomes an off-canvas drawer on mobile
 * (hidden by default, opened via the hamburger in TopNav) — collapsing a
 * 64px-wide icon rail on a 375px screen still isn't usable, so mobile gets
 * an overlay instead of a squeeze.
 */
export function DashboardShell({
  children,
  activeRole,
  availableRoles,
  onRoleChange,
  activeNavKey,
  onNavigate,
  onLogout,
  walletBalance,
  notificationCount,
  messageCount,
}: DashboardShellProps) {
  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-surface-bg">
      <TopNav
        onToggleSidebar={() => setMobileOpen((v) => !v)}
        activeRole={activeRole}
        availableRoles={availableRoles}
        onRoleChange={onRoleChange}
        walletBalance={walletBalance}
        notificationCount={notificationCount}
        messageCount={messageCount}
      />

      <div className="flex">
        {/* Desktop/tablet: persistent, collapsible */}
        <Sidebar
          className="hidden lg:flex"
          activeKey={activeNavKey}
          onNavigate={onNavigate}
          onLogout={onLogout}
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed((v) => !v)}
          badges={{ messages: messageCount, notifications: notificationCount }}
        />

        {/* Mobile: off-canvas drawer */}
        {mobileOpen && (
          <div className="fixed inset-0 z-40 lg:hidden" onClick={() => setMobileOpen(false)}>
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute inset-y-0 left-0" onClick={(e) => e.stopPropagation()}>
              <Sidebar
                activeKey={activeNavKey}
                onNavigate={(key) => {
                  onNavigate(key);
                  setMobileOpen(false);
                }}
                onLogout={onLogout}
                collapsed={false}
                onToggleCollapse={() => {}}
                badges={{ messages: messageCount, notifications: notificationCount }}
              />
            </div>
          </div>
        )}

        <main className={cn("flex-1 p-4 md:p-6")}>{children}</main>
      </div>
    </div>
  );
}
