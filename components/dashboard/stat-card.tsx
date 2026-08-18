"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string | number;
  subtext?: string;
  subtitle?: string;
  icon?: ReactNode;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  delay?: number;
  color: string
}

export function StatCard({
  label,
  value,
  subtext,
  subtitle,
  icon,
  trend,
  trendValue,
  delay = 0,
  color,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="rounded-lg border border-border bg-surface-card p-6"
    >
      <div className="flex items-start justify-between">
        <div className="space-y-3 flex-1">
          <p className="text-sm font-medium text-text-secondary">{label}</p>
          <p className="text-2xl font-bold text-text-primary">{value}</p>
          {subtitle && (
            <p className="text-lg font-semibold text-text-primary">{subtitle}</p>
          )}
          {(subtext || trendValue) && (
            <div className="flex items-center gap-2">
              {subtext && (
                <p className="text-xs text-text-secondary">{subtext}</p>
              )}
              {trend && trendValue && (
                <span
                  className={cn(
                    "text-xs font-medium",
                    trend === "up" && "text-success",
                    trend === "down" && "text-error",
                    trend === "neutral" && "text-text-secondary"
                  )}
                >
                  {trend === "up" && "↑"} {trend === "down" && "↓"}{" "}
                  {trendValue}
                </span>
              )}
            </div>
          )}
        </div>
        {icon && (
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
            {icon}
          </div>
        )}
      </div>
    </motion.div>
  );
}
