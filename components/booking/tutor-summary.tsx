"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import type { TutorPublicProfile, ServiceListingSearchItem } from "@/types/tutor";

interface TutorSummaryProps {
  tutor: TutorPublicProfile;
  listing: ServiceListingSearchItem;
  role: string;
}

export function TutorSummary({ tutor, listing, role }: TutorSummaryProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mb-6 rounded-lg border border-border bg-surface-card p-4"
    >
      <Link
        href={`/${role}/tutors/${tutor.id}`}
        className="inline-flex items-center gap-2 text-sm text-primary hover:underline mb-4"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to tutor profile
      </Link>

      <div className="flex gap-4">
        <div className="h-16 w-16 shrink-0 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
          {tutor.user.photoUrl ? (
            <img
              src={tutor.user.photoUrl}
              alt={tutor.user.displayName}
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="text-2xl font-bold text-primary">
              {tutor.user.displayName.charAt(0)}
            </span>
          )}
        </div>

        <div className="flex-1">
          <h2 className="text-lg font-semibold text-text-primary">{tutor.user.displayName}</h2>
          <p className="text-sm text-text-secondary">{listing.title}</p>

          <div className="mt-2 text-sm font-semibold text-primary">
            {listing.currency} {listing.price}
            <span className="text-text-secondary font-normal capitalize"> / {listing.pricingModel}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}