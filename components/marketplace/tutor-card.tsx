"use client";

import { motion } from "framer-motion";
import {
  Star,
  MapPin,
  CheckCircle,
  Clock,
  Users,
} from "lucide-react";
import Link from "next/link";
import type { TutorProfile } from "@/types/tutor";

interface TutorCardProps {
  tutor: TutorProfile;
  role?: string;
  delay?: number;
}

export function TutorCard({
  tutor,
  role = "learner",
  delay = 0,
}: TutorCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
      whileHover={{ y: -4 }}
      className="group"
    >
      <Link href={`/${role}/tutors/${tutor.id}`}>
        <div className="h-full rounded-lg border border-border bg-surface-card p-5 shadow-sm transition-shadow group-hover:shadow-md">
          {/* Header with Avatar and Status */}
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

                {tutor.verificationStatus === "verified" && (
                  <CheckCircle className="h-4 w-4 shrink-0 text-primary" />
                )}
              </div>

              <p className="mt-1 line-clamp-1 text-sm text-text-secondary">
                {tutor.headline}
              </p>
            </div>
          </div>

          {/* Rating */}
          <div className="mb-3 flex items-center gap-2">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-semibold text-text-primary">
                {tutor.rating.toFixed(1)}
              </span>
            </div>

            <span className="text-xs text-text-secondary">
              ({tutor.reviewCount} reviews)
            </span>
          </div>

          {/* Bio */}
          <p className="mb-4 line-clamp-2 text-sm text-text-secondary">
            {tutor.bio}
          </p>

          {/* Subjects */}
          <div className="mb-4">
            <div className="flex flex-wrap gap-2">
              {tutor.subjects.slice(0, 3).map((subject) => (
                <span
                  key={subject}
                  className="inline-block rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary"
                >
                  {subject}
                </span>
              ))}

              {tutor.subjects.length > 3 && (
                <span className="inline-block rounded-full bg-border px-2.5 py-1 text-xs font-medium text-text-secondary">
                  +{tutor.subjects.length - 3}
                </span>
              )}
            </div>
          </div>

          {/* Info Row */}
          <div className="mb-4 space-y-2 border-t border-border pt-4">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 text-text-secondary">
                <MapPin className="h-3.5 w-3.5" />
                {tutor.country}
              </div>

              <div className="flex items-center gap-1.5 text-text-secondary">
                <Users className="h-3.5 w-3.5" />
                {tutor.studentsCount} students
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 text-text-secondary">
                <Clock className="h-3.5 w-3.5" />
                Responds in {tutor.responseTime}
              </div>

              <div className="text-text-secondary">
                {tutor.experienceYears}y experience
              </div>
            </div>
          </div>

          {/* Price and CTA */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-lg font-bold text-primary">
                ${tutor.hourlyRate}
              </p>
              <p className="text-xs text-text-secondary">per hour</p>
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
