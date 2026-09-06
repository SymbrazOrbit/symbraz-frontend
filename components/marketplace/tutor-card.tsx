"use client";

import { motion } from "framer-motion";
import { MapPin, CheckCircle, GraduationCap } from "lucide-react";
import Link from "next/link";
import type { ServiceListingSearchItem } from "@/types/tutor";

interface TutorCardProps {
  listing: ServiceListingSearchItem;
  role?: string;
  delay?: number;
}

export function TutorCard({ listing, role = "learner", delay = 0 }: TutorCardProps) {
  const { tutor } = listing;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
      whileHover={{ y: -4 }}
      className="group"
    >
      {/* Every listing here came back from the search endpoint, which only
          returns KYC-verified tutors - so the verified badge is always true,
          not a per-card guess. */}
      <Link href={`/${role}/tutors/${tutor.id}`}>
        <div className="h-full rounded-lg border border-border bg-surface-card p-5 shadow-sm transition-shadow group-hover:shadow-md">
          <div className="mb-4 flex items-start gap-3">
            {tutor.photoUrl ? (
              <img
                src={tutor.photoUrl}
                alt={tutor.displayName}
                className="h-12 w-12 rounded-full object-cover"
              />
            ) : (
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-semibold text-white">
                {tutor.displayName.charAt(0).toUpperCase()}
              </div>
            )}

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <h3 className="truncate font-semibold text-text-primary">
                  {tutor.displayName}
                </h3>
                <CheckCircle className="h-4 w-4 shrink-0 text-primary" />
              </div>

              <p className="mt-1 line-clamp-1 text-sm text-text-secondary">
                {tutor.headline ?? listing.title}
              </p>
            </div>
          </div>

          <p className="mb-4 line-clamp-2 text-sm text-text-secondary">
            {listing.shortDescription}
          </p>

          <div className="mb-4">
            <div className="flex flex-wrap gap-2">
              {listing.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="inline-block rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary"
                >
                  {tag}
                </span>
              ))}

              {listing.tags.length > 3 && (
                <span className="inline-block rounded-full bg-border px-2.5 py-1 text-xs font-medium text-text-secondary">
                  +{listing.tags.length - 3}
                </span>
              )}
            </div>
          </div>

          <div className="mb-4 space-y-2 border-t border-border pt-4">
            <div className="flex items-center justify-between text-xs">
              {tutor.country && (
                <div className="flex items-center gap-1.5 text-text-secondary">
                  <MapPin className="h-3.5 w-3.5" />
                  {tutor.country}
                </div>
              )}

              <div className="flex items-center gap-1.5 text-text-secondary">
                <GraduationCap className="h-3.5 w-3.5" />
                {tutor.yearsExperience}y experience
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 text-xs text-text-secondary">
              {listing.deliveryMode}
              {listing.languages.length > 0 && (
                <span>&middot; {listing.languages.join(", ")}</span>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-lg font-bold text-primary">
                {listing.currency} {listing.price}
              </p>
              <p className="text-xs text-text-secondary capitalize">
                {listing.pricingModel}
              </p>
            </div>

            <span className="rounded-md bg-primary px-3 py-2 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
              View Profile
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}