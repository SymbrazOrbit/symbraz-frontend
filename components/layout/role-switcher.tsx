"use client";

import * as React from "react";
import { ChevronDown, GraduationCap, Briefcase, Users } from "lucide-react";
import { cn } from "@/lib/utils";

export type Role = "learner" | "tutor" | "employer";

const ROLE_META: Record<Role, { label: string; icon: React.ElementType }> = {
  learner: { label: "Learner", icon: GraduationCap },
  tutor: { label: "Tutor", icon: Users },
  employer: { label: "Employer", icon: Briefcase },
};

export interface RoleSwitcherProps {
  activeRole: Role;
  availableRoles: Role[];
  onChange: (role: Role) => void;
}

/**
 * RoleSwitcher — FRD 1/5: a user can be Learner+Tutor+Employer on one
 * account; this only swaps which dashboard context is active, never logs
 * out or changes account. Only roles the user actually has appear here.
 */
export function RoleSwitcher({ activeRole, availableRoles, onChange }: RoleSwitcherProps) {
  const [open, setOpen] = React.useState(false);
  const ActiveIcon = ROLE_META[activeRole].icon;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex h-9 items-center gap-2 rounded-md border border-border bg-surface-card px-3 text-sm font-medium text-text-primary hover:bg-surface-bg"
      >
        <ActiveIcon className="h-4 w-4 text-primary" aria-hidden="true" />
        {ROLE_META[activeRole].label}
        <ChevronDown className="h-3.5 w-3.5 text-text-secondary" aria-hidden="true" />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute right-0 z-20 mt-1 w-44 rounded-md border border-border bg-surface-raised py-1 shadow-raised"
        >
          {availableRoles.map((role) => {
            const Icon = ROLE_META[role].icon;
            const selected = role === activeRole;
            return (
              <li key={role}>
                <button
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    onChange(role);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex w-full items-center gap-2 px-3 py-2 text-sm hover:bg-surface-bg",
                    selected ? "text-primary font-medium" : "text-text-primary"
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {ROLE_META[role].label}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
