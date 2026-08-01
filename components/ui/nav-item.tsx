import * as React from "react";
import { cn } from "@/lib/utils";

export interface NavItemProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  badge?: number;
}

/**
 * NavItem — sidebar entry (FRD 5: Dashboard, Profile, Wallet, Bookings...).
 * Signature detail: the active-state indicator is a small solid dot, not a
 * bar or full-row fill — a quiet callback to the satellite dot in the mark,
 * used exactly once per screen (the active item), not scattered decoration.
 */
export const NavItem = React.forwardRef<HTMLAnchorElement, NavItemProps>(
  ({ className, icon, label, active, badge, ...props }, ref) => {
    return (
      <a
        ref={ref}
        aria-current={active ? "page" : undefined}
        className={cn(
          "group relative flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
          active
            ? "bg-primary/10 text-primary"
            : "text-text-secondary hover:bg-surface-card hover:text-text-primary",
          className
        )}
        {...props}
      >
        <span
          className={cn(
            "absolute left-0 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-accent transition-opacity",
            active ? "opacity-100" : "opacity-0"
          )}
          aria-hidden="true"
        />
        <span className="ml-1 shrink-0" aria-hidden="true">
          {icon}
        </span>
        <span className="flex-1 truncate">{label}</span>
        {typeof badge === "number" && badge > 0 && (
          <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1.5 text-[11px] font-semibold text-text-on-orange">
            {badge > 99 ? "99+" : badge}
          </span>
        )}
      </a>
    );
  }
);
NavItem.displayName = "NavItem";
