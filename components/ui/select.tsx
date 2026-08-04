import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Native <select>, not a Base UI primitive. Your components.json points at
 * "base-nova" + @base-ui/react, and a real Base UI Select would likely be
 * the more consistent long-term choice (better custom styling, listbox
 * behavior) — but building that correctly without seeing your Base UI
 * version/conventions risks guessing wrong. This is a deliberately safe,
 * fully-functional placeholder; swap it for `npx shadcn add select` output
 * when you have a moment, and this file's usages won't need to change much.
 */
function Select({ className, children, ...props }: React.ComponentProps<"select">) {
  return (
    <div className="relative">
      <select
        data-slot="select"
        className={cn(
          "h-11 w-full appearance-none rounded-md border border-border bg-surface-card px-3 pr-9 text-sm text-text-primary outline-none transition-colors disabled:cursor-not-allowed disabled:opacity-50",
          "focus-visible:border-primary",
          className
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary" />
    </div>
  );
}

export { Select };
