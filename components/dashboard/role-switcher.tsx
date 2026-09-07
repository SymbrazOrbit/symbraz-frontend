"use client";

import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { getRoleLabel, type Role } from "@/lib/dashboard-items";
import { cn } from "@/lib/utils";

interface RoleSwitcherProps {
  currentRole: Role;
  availableRoles: Role[];
  onSwitch?: () => void;
}

/**
 * Dropdown panel listing every role on the account. Meant to be rendered
 * inside a positioned wrapper (see TopNav) that handles open/close state
 * and click-outside dismissal.
 */
export function RoleSwitcher({
  currentRole,
  availableRoles,
  onSwitch,
}: RoleSwitcherProps) {
  const router = useRouter();

  function handleRoleSwitch(role: Role) {
    if (role === currentRole) {
      onSwitch?.();
      return;
    }
    router.push(`/${role}/dashboard`);
    onSwitch?.();
  }

  return (
    <div className="w-56 overflow-hidden rounded-md border border-border bg-surface-card shadow-lg">
      <div className="border-b border-border px-3 py-2">
        <p className="text-xs font-medium text-text-secondary">
          Switch dashboard
        </p>
      </div>

      <div className="py-1">
        {availableRoles.map((role) => {
          const isActive = role === currentRole;

          return (
            <button
              key={role}
              onClick={() => handleRoleSwitch(role)}
              className={cn(
                "flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-sm transition-colors",
                isActive
                  ? "bg-primary/5 text-primary font-medium"
                  : "text-text-primary hover:bg-surface-bg"
              )}
            >
              <span className="flex items-center gap-2">
                <span
                  className={cn(
                    "inline-block h-2 w-2 rounded-full",
                    isActive ? "bg-primary" : "bg-text-secondary/40"
                  )}
                />
                {getRoleLabel(role)}
              </span>

              {isActive && <Check className="h-4 w-4 text-primary" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
