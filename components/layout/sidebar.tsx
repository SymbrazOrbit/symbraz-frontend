"use client";

import * as React from "react";
import {
  LayoutDashboard,
  User,
  Wallet,
  BookOpen,
  Users,
  Briefcase,
  Store,
  MessageSquare,
  Video,
  Bell,
  Calendar,
  BarChart3,
  Settings,
  HelpCircle,
  LogOut,
  ChevronLeft,
} from "lucide-react";
import { NavItem } from "@/components/ui/nav-item";
import { cn } from "@/lib/utils";

const BASE_ITEMS = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "profile", label: "Profile", icon: User },
  { key: "wallet", label: "Wallet", icon: Wallet },
  { key: "bookings", label: "Bookings", icon: BookOpen },
  { key: "communities", label: "Communities", icon: Users },
  { key: "portfolio", label: "Portfolio", icon: Briefcase },
  { key: "marketplace", label: "Marketplace", icon: Store },
  { key: "messages", label: "Messages", icon: MessageSquare, badgeKey: "messages" as const },
  { key: "meetings", label: "Video meetings", icon: Video },
  { key: "notifications", label: "Notifications", icon: Bell, badgeKey: "notifications" as const },
  { key: "calendar", label: "Calendar", icon: Calendar },
  { key: "reports", label: "Reports", icon: BarChart3 },
] as const;

const FOOTER_ITEMS = [
  { key: "settings", label: "Settings", icon: Settings },
  { key: "help", label: "Help", icon: HelpCircle },
] as const;

export interface SidebarProps {
  activeKey: string;
  onNavigate: (key: string) => void;
  onLogout: () => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  badges?: Partial<Record<"messages" | "notifications", number>>;
  className?: string;
}

/**
 * Sidebar — base nav list from FRD section 5. Same 12 base items regardless
 * of active role; each dashboard adds its own role-specific sections inside
 * the main content area rather than growing this list, so the sidebar stays
 * legible instead of turning into a 25-item mega-menu.
 */
export function Sidebar({
  activeKey,
  onNavigate,
  onLogout,
  collapsed,
  onToggleCollapse,
  badges,
  className,
}: SidebarProps) {
  return (
    <aside
      className={cn(
        "flex h-[calc(100vh-4rem)] flex-col border-r border-border bg-surface-card transition-all",
        collapsed ? "w-16" : "w-64",
        className
      )}
    >
      <nav className="flex-1 space-y-0.5 overflow-y-auto p-2">
        {BASE_ITEMS.map((item) => (
          <NavItem
            key={item.key}
            icon={<item.icon className="h-[18px] w-[18px]" />}
            label={collapsed ? "" : item.label}
            active={activeKey === item.key}
            badge={"badgeKey" in item ? badges?.[item.badgeKey] : undefined}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(item.key);
            }}
            href="#"
            title={collapsed ? item.label : undefined}
          />
        ))}
      </nav>

      <div className="space-y-0.5 border-t border-border p-2">
        {FOOTER_ITEMS.map((item) => (
          <NavItem
            key={item.key}
            icon={<item.icon className="h-[18px] w-[18px]" />}
            label={collapsed ? "" : item.label}
            active={activeKey === item.key}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(item.key);
            }}
            href="#"
            title={collapsed ? item.label : undefined}
          />
        ))}
        <button
          type="button"
          onClick={onLogout}
          title={collapsed ? "Log out" : undefined}
          className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-error hover:bg-error/10"
        >
          <LogOut className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
          {!collapsed && "Log out"}
        </button>

        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="mt-1 hidden w-full items-center justify-center rounded-md py-1.5 text-text-secondary hover:bg-surface-bg lg:flex"
        >
          <ChevronLeft className={cn("h-4 w-4 transition-transform", collapsed && "rotate-180")} aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}
