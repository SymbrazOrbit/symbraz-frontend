"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import { getRoleLabel, type Role } from "@/lib/dashboard-items";
import { cn } from "@/lib/utils";

interface RoleSwitcherProps {
  currentRole: Role;
  availableRoles: Role[];
  isOpen: boolean;
  onClose: () => void;
}

export function RoleSwitcher({
  currentRole,
  availableRoles,
  isOpen,
  onClose,
}: RoleSwitcherProps) {
  const router = useRouter();

  function handleRoleSwitch(role: Role) {
    router.push(`/${role}/dashboard`);
    onClose();
  }

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-50 bg-black/50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed left-1/2 top-1/2 z-50 w-full max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-lg border border-border bg-surface-card shadow-lg">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h2 className="text-lg font-semibold text-text-primary">
            Switch Role
          </h2>
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-text-primary transition-colors"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-2 p-6">
          {availableRoles.length === 0 ? (
            <p className="text-sm text-text-secondary">
              No additional roles available.
            </p>
          ) : (
            availableRoles.map((role) => (
              <button
                key={role}
                onClick={() => handleRoleSwitch(role)}
                className={cn(
                  "w-full rounded-md border-2 px-4 py-3 text-left font-medium transition-all",
                  currentRole === role
                    ? "border-primary bg-primary/5 text-primary"
                    : "border-border text-text-primary hover:border-primary/50 hover:bg-surface-bg"
                )}
              >
                <div className="flex items-center gap-3">
                  <span className="inline-block h-3 w-3 rounded-full bg-current" />
                  {getRoleLabel(role)}
                </div>
                <p className="mt-1 text-xs text-text-secondary">
                  {currentRole === role && "Current role"}
                </p>
              </button>
            ))
          )}
        </div>
      </div>
    </>
  );
}
