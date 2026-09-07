"use client";

import { motion } from "framer-motion";
import { Clock } from "lucide-react";

interface DurationSelectorProps {
  duration: 30 | 60 | 90;
  hourlyRate: number;
  onSelectDuration: (duration: 30 | 60 | 90) => void;
}

const DURATIONS = [
  { value: 30 as const, label: "30 minutes" },
  { value: 60 as const, label: "60 minutes" },
  { value: 90 as const, label: "90 minutes" },
];

export function DurationSelector({
  duration,
  hourlyRate,
  onSelectDuration,
}: DurationSelectorProps) {
  const calculateCost = (mins: number) => {
    return Math.round((hourlyRate / 60) * mins * 100) / 100;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.3 }}
      className="rounded-lg border border-border bg-surface-card p-6"
    >
      <div className="flex items-center gap-2 mb-6">
        <Clock className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold text-text-primary">Session Duration</h3>
      </div>

      <div className="space-y-3">
        {DURATIONS.map((option, index) => {
          const cost = calculateCost(option.value);
          const isSelected = duration === option.value;

          return (
            <motion.button
              key={option.value}
              onClick={() => onSelectDuration(option.value)}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`
                w-full rounded-lg border-2 p-4 text-left transition-all
                ${isSelected
                  ? "border-primary bg-primary/5"
                  : "border-border bg-surface-bg hover:border-primary/50"
                }
              `}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-text-primary">{option.label}</p>
                  <p className="text-sm text-text-secondary">
                    ${cost.toFixed(2)}
                  </p>
                </div>
                <div
                  className={`
                    h-5 w-5 rounded-full border-2 transition-all
                    ${isSelected
                      ? "border-primary bg-primary"
                      : "border-text-secondary/30"
                    }
                  `}
                />
              </div>
            </motion.button>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-6 p-4 rounded-lg bg-success/5 border border-success/20"
      >
        <p className="text-sm text-text-secondary">
          Estimated cost for{" "}
          <span className="font-semibold text-text-primary">
            {duration} minutes
          </span>
          : 
        </p>
        <p className="text-2xl font-bold text-success mt-1">
          ${calculateCost(duration).toFixed(2)}
        </p>
      </motion.div>
    </motion.div>
  );
}
