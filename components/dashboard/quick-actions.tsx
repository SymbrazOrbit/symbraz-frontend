"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface QuickAction {
  label: string;
  description: string;
  icon: ReactNode;
  href: string;
  variant?: "primary" | "secondary";
}

interface QuickActionsProps {
  actions: QuickAction[];
  delay?: number;
}

export function QuickActions({ actions, delay = 0.1 }: QuickActionsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="space-y-3"
    >
      <h2 className="text-lg font-semibold text-text-primary">Quick actions</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {actions.map((action, index) => (
          <motion.div
            key={action.href}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: delay + index * 0.05 }}
            whileHover={{ y: -2 }}
          >
            <Link
              href={action.href}
              className={cn(
                "group relative block rounded-lg border p-4 transition-all duration-200",
                action.variant === "primary"
                  ? "border-primary/20 bg-primary/5 hover:border-primary/40 hover:bg-primary/10"
                  : "border-border bg-surface-card hover:border-primary/30 hover:bg-surface-raised"
              )}
            >
              <div className="flex items-start justify-between">
                <div className="space-y-1 flex-1">
                  <p className="font-medium text-text-primary">{action.label}</p>
                  <p className="text-xs text-text-secondary">
                    {action.description}
                  </p>
                </div>
                <div className="text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
              <div
                className={cn(
                  "absolute right-4 top-4 rounded-md p-2",
                  action.variant === "primary"
                    ? "bg-primary/10 text-primary"
                    : "bg-surface-bg text-text-secondary group-hover:bg-primary/10 group-hover:text-primary"
                )}
              >
                {action.icon}
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
