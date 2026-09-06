"use client";

import { motion } from "framer-motion";
import { MapPin, GraduationCap, CheckCircle } from "lucide-react";
import type { TutorPublicProfile } from "@/types/tutor";

interface TutorHeroProps {
  tutor: TutorPublicProfile;
}

export function TutorHero({ tutor }: TutorHeroProps) {
  const isVerified = tutor.kycStatus === "verified";

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <div className="grid gap-6 sm:grid-cols-3 lg:grid-cols-4">
        <div className="sm:col-span-1">
          <div className="relative mx-auto h-40 w-40 overflow-hidden rounded-lg bg-primary/10">
            {tutor.user.photoUrl ? (
              <img
                src={tutor.user.photoUrl}
                alt={tutor.user.displayName}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-5xl font-semibold text-primary">
                {tutor.user.displayName.charAt(0)}
              </div>
            )}
          </div>
        </div>

        <div className="sm:col-span-2 lg:col-span-3 space-y-4">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <h1 className="text-3xl font-bold text-text-primary">
                {tutor.user.displayName}
              </h1>
              {isVerified && <CheckCircle className="h-6 w-6 text-success" />}
            </div>
            <p className="text-lg text-text-secondary">
              {tutor.user.headline ?? tutor.headline}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {tutor.user.country && (
              <div className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-sm">
                <MapPin className="h-4 w-4 text-primary" />
                <span className="text-text-primary">{tutor.user.country}</span>
              </div>
            )}
            <div className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-sm">
              <GraduationCap className="h-4 w-4 text-primary" />
              <span className="text-text-primary">
                {tutor.yearsExperience} years experience
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}