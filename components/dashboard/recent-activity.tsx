"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ActivityItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  icon: ReactNode;
  status?: "success" | "pending" | "warning";
}

interface RecentActivityProps {
  activities: ActivityItem[];
  emptyMessage?: string;
  delay?: number;
}

export function RecentActivity({
  activities,
  emptyMessage = "No recent activity yet",
  delay = 0.2,
}: RecentActivityProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="rounded-lg border border-border bg-surface-card p-6"
    >
      <h2 className="mb-6 text-lg font-semibold text-text-primary">
        Recent activity
      </h2>

      {activities.length === 0 ? (
        <div className="flex items-center justify-center py-12">
          <p className="text-sm text-text-secondary">{emptyMessage}</p>
        </div>
      ) : (
        <div className="space-y-4">
          {activities.map((activity, index) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: delay + index * 0.05 }}
              className="flex gap-4 pb-4 last:border-0 last:pb-0 border-b border-border"
            >
              <div
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-lg shrink-0",
                  activity.status === "success" && "bg-success/10 text-success",
                  activity.status === "pending" && "bg-warning/10 text-warning",
                  activity.status === "warning" && "bg-error/10 text-error",
                  !activity.status && "bg-primary/10 text-primary"
                )}
              >
                {activity.icon}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-text-primary">{activity.title}</p>
                <p className="mt-0.5 text-sm text-text-secondary">
                  {activity.description}
                </p>
                <p className="mt-1 text-xs text-text-secondary">
                  {activity.timestamp}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
