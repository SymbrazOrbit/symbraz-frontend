"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = [
  { number: 1, label: "Basics" },
  { number: 2, label: "Format & Pricing" },
  { number: 3, label: "Scheduling" },
  { number: 4, label: "Resources" },
  { number: 5, label: "Review" },
];

export function ProgressSteps({ currentStep }: { currentStep: number }) {
  return (
    <nav aria-label="Progress" className="mb-8">
      <ol className="flex items-center">
        {STEPS.map((step, index) => {
          const isComplete = step.number < currentStep;
          const isActive = step.number === currentStep;

          return (
            <li
              key={step.number}
              className={cn(
                "flex items-center",
                index !== STEPS.length - 1 && "flex-1"
              )}
            >
              <div className="flex flex-col items-center gap-1.5">
                <div
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-xs font-semibold transition-colors",
                    isComplete && "border-primary bg-primary text-white",
                    isActive &&
                      "border-primary bg-primary/5 text-primary",
                    !isComplete &&
                      !isActive &&
                      "border-border text-text-secondary"
                  )}
                >
                  {isComplete ? <Check className="h-4 w-4" /> : step.number}
                </div>
                <span
                  className={cn(
                    "hidden text-xs font-medium sm:block",
                    isActive || isComplete
                      ? "text-text-primary"
                      : "text-text-secondary"
                  )}
                >
                  {step.label}
                </span>
              </div>

              {index !== STEPS.length - 1 && (
                <div
                  className={cn(
                    "mx-2 h-0.5 flex-1 transition-colors",
                    isComplete ? "bg-primary" : "bg-border"
                  )}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
