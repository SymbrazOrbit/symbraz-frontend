"use client";

import * as React from "react";
import {
  Menu,
  Search,
  Sparkles,
  Bell,
  MessageSquare,
  Calendar,
  Wallet,
  Globe,
  Settings,
  HelpCircle,
} from "lucide-react";
import { RoleSwitcher, type Role } from "./role-switcher";

export interface TopNavProps {
  onToggleSidebar: () => void;
  activeRole: Role;
  availableRoles: Role[];
  onRoleChange: (role: Role) => void;
  walletBalance: string;
  notificationCount?: number;
  messageCount?: number;
}

/**
 * TopNav — FRD 5: logo, global search, AI assistant entry, notifications,
 * messages, calendar, wallet balance, language selector, currency selector,
 * role switcher (no logout needed), avatar, settings, help.
 *
 * Layout call: with this many required slots, cramming all of them in at
 * full size reads as noise. Grouped into three zones (identity+search /
 * quick actions / account) with icon-only buttons for the secondary items
 * and a labeled search bar as the one dominant element — that's the
 * opinionated design decision here, not a literal one-to-one port of the
 * FRD's bullet list.
 */
export function TopNav({
  onToggleSidebar,
  activeRole,
  availableRoles,
  onRoleChange,
  walletBalance,
  notificationCount = 0,
  messageCount = 0,
}: TopNavProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-surface-card px-4">
      <button
        type="button"
        onClick={onToggleSidebar}
        aria-label="Toggle sidebar"
        className="flex h-9 w-9 items-center justify-center rounded-md text-text-secondary hover:bg-surface-bg lg:hidden"
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
      </button>

      <a href="/dashboard" className="flex items-center gap-2 shrink-0" aria-label="Symbraz Orbit home">
        <svg width="28" height="28" viewBox="0 0 60 60" aria-hidden="true">
          <circle cx="28" cy="28" r="14" fill="none" stroke="#0B117A" strokeWidth="6" />
          <ellipse cx="28" cy="28" rx="21" ry="8" fill="none" stroke="#F76206" strokeWidth="1.2" strokeDasharray="2 2" transform="rotate(-20 28 28)" />
          <circle cx="43" cy="21" r="2.4" fill="#F76206" />
        </svg>
        <span className="hidden font-display text-sm text-primary md:inline">ORBIT</span>
      </a>

      <div className="relative ml-2 flex-1 max-w-md">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary"
          aria-hidden="true"
        />
        <input
          type="search"
          placeholder="Search tutors, courses, jobs..."
          aria-label="Global search"
          className="h-9 w-full rounded-md border border-border bg-surface-bg pl-9 pr-14 text-sm text-text-primary placeholder:text-text-secondary focus-visible:outline-none"
        />
        <kbd className="absolute right-2 top-1/2 -translate-y-1/2 rounded border border-border bg-surface-card px-1.5 py-0.5 text-[10px] text-text-secondary">
          ⌘K
        </kbd>
      </div>

      <div className="ml-auto flex items-center gap-1">
        <button
          type="button"
          aria-label="AI assistant"
          className="flex h-9 w-9 items-center justify-center rounded-md text-primary hover:bg-surface-bg"
        >
          <Sparkles className="h-5 w-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          aria-label={`Notifications${notificationCount ? `, ${notificationCount} unread` : ""}`}
          className="relative flex h-9 w-9 items-center justify-center rounded-md text-text-secondary hover:bg-surface-bg"
        >
          <Bell className="h-5 w-5" aria-hidden="true" />
          {notificationCount > 0 && (
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-accent" />
          )}
        </button>

        <button
          type="button"
          aria-label={`Messages${messageCount ? `, ${messageCount} unread` : ""}`}
          className="relative flex h-9 w-9 items-center justify-center rounded-md text-text-secondary hover:bg-surface-bg"
        >
          <MessageSquare className="h-5 w-5" aria-hidden="true" />
          {messageCount > 0 && (
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-accent" />
          )}
        </button>

        <button
          type="button"
          aria-label="Calendar"
          className="hidden h-9 w-9 items-center justify-center rounded-md text-text-secondary hover:bg-surface-bg sm:flex"
        >
          <Calendar className="h-5 w-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          className="hidden h-9 items-center gap-1.5 rounded-md border border-border px-2.5 text-sm font-medium text-text-primary hover:bg-surface-bg sm:flex"
        >
          <Wallet className="h-4 w-4 text-primary" aria-hidden="true" />
          {walletBalance}
        </button>

        <button
          type="button"
          aria-label="Language and currency"
          className="hidden h-9 w-9 items-center justify-center rounded-md text-text-secondary hover:bg-surface-bg md:flex"
        >
          <Globe className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="mx-1 hidden h-6 w-px bg-border sm:block" aria-hidden="true" />

        <RoleSwitcher activeRole={activeRole} availableRoles={availableRoles} onChange={onRoleChange} />

        <button
          type="button"
          aria-label="Settings"
          className="hidden h-9 w-9 items-center justify-center rounded-md text-text-secondary hover:bg-surface-bg lg:flex"
        >
          <Settings className="h-5 w-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          aria-label="Help"
          className="hidden h-9 w-9 items-center justify-center rounded-md text-text-secondary hover:bg-surface-bg lg:flex"
        >
          <HelpCircle className="h-5 w-5" aria-hidden="true" />
        </button>

        <button type="button" aria-label="Account menu" className="ml-1 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-xs font-semibold text-text-on-navy">
          AL
        </button>
      </div>
    </header>
  );
}
