import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Badge — covers three FRD use cases with one component:
 * verification badges (profile), account status pills, and notification
 * counters. Pick the variant that matches the semantic meaning, not the color
 * you want.
 */
const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
  {
    variants: {
      variant: {
        neutral: "bg-surface-bg text-text-secondary border border-border",
        primary: "bg-primary/10 text-primary",
        accent: "bg-accent/10 text-accent-dark",
        success: "bg-success/10 text-success",
        warning: "bg-warning/10 text-[#8a6400]",
        error: "bg-error/10 text-error",
      },
    },
    defaultVariants: {
      variant: "neutral",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
