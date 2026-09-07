"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { DollarSign, Loader2 } from "lucide-react";
import type { ServiceListingSearchItem } from "@/types/tutor";

interface TutorPricingProps {
  listings: ServiceListingSearchItem[] | undefined;
  isLoading?: boolean;
  delay?: number;
  tutorId?: string;
  role?: string;
}

export function TutorPricing({
  listings,
  isLoading = false,
  delay = 0.2,
  tutorId = "",
  role = "learner",
}: TutorPricingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="space-y-6 rounded-lg border border-border bg-surface-card p-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <DollarSign className="h-6 w-6 text-primary" />
        <h2 className="text-xl font-semibold text-text-primary">Services & Pricing</h2>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-8">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>
      ) : !listings || listings.length === 0 ? (
        <p className="text-sm text-text-secondary">
          This tutor doesn&apos;t have any published services right now.
        </p>
      ) : (
        <>
          <div className="space-y-3">
            {listings.map((listing) => (
              <div
                key={listing.id}
                className="rounded-md border border-border bg-surface-bg p-4"
              >
                <p className="font-medium text-text-primary">{listing.title}</p>
                <p className="mt-1 text-xs text-text-secondary capitalize">
                  {listing.deliveryMode} &middot; {listing.engagementType.replace(/_/g, " ")}
                </p>
                <p className="mt-2 text-lg font-bold text-primary">
                  {listing.currency} {listing.price}
                  <span className="text-sm font-normal text-text-secondary capitalize">
                    {" "}
                    / {listing.pricingModel}
                  </span>
                </p>
              </div>
            ))}
          </div>

          <Link
            href={`/${role}/booking/${tutorId}`}
            className="block w-full rounded-md bg-primary px-4 py-3 text-center font-medium text-white hover:bg-primary/90 transition-colors"
          >
            Book a Session
          </Link>
        </>
      )}
    </motion.div>
  );
}