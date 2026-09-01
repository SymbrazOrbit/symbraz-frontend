"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { DollarSign, Check } from "lucide-react";
import type { TutorDetailProfile } from "@/types/tutor";

interface TutorPricingProps {
  tutor: TutorDetailProfile;
  delay?: number;
  tutorId?: string;
  role?: string;
}

// TODO: Replace with real pricing packages from API
const PRICING_PACKAGES = [
  {
    id: "1",
    name: "Single Session",
    duration: 60,
    price: 45,
    description: "Perfect for trying out a session",
  },
  {
    id: "2",
    name: "5 Sessions",
    duration: 300,
    price: 200,
    discount: 11,
    description: "Save 11% with package pricing",
  },
  {
    id: "3",
    name: "10 Sessions",
    duration: 600,
    price: 380,
    discount: 16,
    description: "Save 16% with package pricing",
  },
  {
    id: "4",
    name: "Monthly Subscription",
    duration: 2400,
    price: 750,
    discount: 25,
    description: "Unlimited sessions per month",
  },
];

export function TutorPricing({ tutor, delay = 0.2, tutorId = "", role = "learner" }: TutorPricingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="space-y-6 rounded-lg border border-border bg-surface-card p-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <DollarSign className="h-6 w-6 text-primary" />
        <h2 className="text-xl font-semibold text-text-primary">Pricing</h2>
      </div>

      {/* Hourly Rate */}
      <div className="rounded-md bg-primary/5 border border-primary/20 p-4">
        <p className="text-sm text-text-secondary mb-1">Base Hourly Rate</p>
        <p className="text-3xl font-bold text-primary">
          ${tutor.hourlyRate}
          <span className="text-lg font-normal text-text-secondary">/hour</span>
        </p>
      </div>

      {/* Session Duration Info */}
      <div className="text-sm text-text-secondary">
        <p>
          Minimum session duration:{" "}
          <span className="font-medium text-text-primary">
            {tutor.minSessionDuration} minutes
          </span>
        </p>
        <p className="mt-1">
          Maximum students per session:{" "}
          <span className="font-medium text-text-primary">
            {tutor.maxStudentsPerSession}
          </span>
        </p>
      </div>

      {/* Book a Session Button */}
      <motion.div
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: delay + 0.1 }}
      >
        <Link
          href={`/${role}/booking/${tutorId}`}
          className="block w-full rounded-md bg-primary px-4 py-3 text-center font-medium text-white hover:bg-primary/90 transition-colors"
        >
          Book a Session
        </Link>
      </motion.div>

      {/* Pricing Packages */}
      <div>
        <h3 className="mb-4 font-semibold text-text-primary">Package Options</h3>
        <div className="space-y-3">
          {PRICING_PACKAGES.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: delay + index * 0.05 }}
              className="flex items-center justify-between rounded-md border border-border bg-surface-bg p-4 hover:border-primary/30 transition-colors cursor-pointer"
            >
              <div className="flex-1">
                <p className="font-medium text-text-primary">{pkg.name}</p>
                <p className="text-xs text-text-secondary">{pkg.description}</p>
              </div>
              <div className="flex items-center gap-3">
                {pkg.discount && (
                  <span className="text-xs font-semibold text-success bg-success/10 px-2 py-1 rounded">
                    Save {pkg.discount}%
                  </span>
                )}
                <div className="text-right">
                  <p className="text-lg font-bold text-primary">${pkg.price}</p>
                  <p className="text-xs text-text-secondary">
                    ${(pkg.price / (pkg.duration / 60)).toFixed(2)}/hr
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Availability Note */}
      <div className="rounded-md border border-border bg-surface-bg p-4 space-y-2">
        <p className="font-medium text-text-primary flex items-center gap-2">
          <Check className="h-4 w-4 text-success" />
          Availability
        </p>
        <p className="text-sm text-text-secondary">
          This tutor is currently{" "}
          <span className="font-medium text-success">available</span> for new
          sessions. Check the calendar below to find the best time.
        </p>
      </div>
    </motion.div>
  );
}
