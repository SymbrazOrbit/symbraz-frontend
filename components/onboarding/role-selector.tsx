"use client";

import { GraduationCap, Presentation, Briefcase, Check } from "lucide-react";
import { cn } from "@/lib/utils";

type Role = "learner" | "tutor" | "employer";

interface RoleSelectorProps {
  selectedRoles: Role[];
  onChange: (roles: Role[]) => void;
}

const ROLES = [
  {
    key: "learner" as const,
    title: "Learner",
    description: "Book tutors, join communities, track your progress.",
    icon: GraduationCap,
  },
  {
    key: "tutor" as const,
    title: "Tutor",
    description: "Teach, consult, and manage bookings and earnings.",
    icon: Presentation,
  },
  {
    key: "employer" as const,
    title: "Employer",
    description: "Post work, review experts, and hire with escrow.",
    icon: Briefcase,
  },
];

export function RoleSelector({ selectedRoles, onChange }: RoleSelectorProps) {
  function toggleRole(role: Role) {
    if (selectedRoles.includes(role)) {
      onChange(selectedRoles.filter((r) => r !== role));
    } else {
      onChange([...selectedRoles, role]);
    }
  }

  return (
    <div className="space-y-3">
      {ROLES.map((role) => {
        const isSelected = selectedRoles.includes(role.key);
        return (
          <button
            key={role.key}
            type="button"
            onClick={() => toggleRole(role.key)}
            aria-pressed={isSelected}
            className={cn(
              "flex w-full items-center gap-4 rounded-md border p-4 text-left transition-colors",
              isSelected
                ? "border-primary bg-primary/5"
                : "border-border bg-surface-card hover:border-primary-light"
            )}
          >
            {/* Checkbox circle */}
            <span
              className={cn(
                "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                isSelected
                  ? "border-primary bg-primary text-white"
                  : "border-border"
              )}
            >
              {isSelected && <Check className="h-3 w-3" />}
            </span>

            {/* Icon + text */}
            <span className="flex-1">
              <span
                className={cn(
                  "block text-sm font-semibold",
                  isSelected ? "text-primary" : "text-text-primary"
                )}
              >
                {role.title}
              </span>
              <span className="mt-0.5 block text-xs text-text-secondary">
                {role.description}
              </span>
            </span>

            {/* Role icon */}
            <role.icon
              className={cn(
                "h-5 w-5 shrink-0",
                isSelected ? "text-primary" : "text-text-secondary"
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
