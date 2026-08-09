"use client";

import { motion } from "framer-motion";
import { Star, MapPin, Users, Clock, CheckCircle } from "lucide-react";
import type { TutorDetailProfile } from "@/types/tutor";

interface TutorHeroProps {
  tutor: TutorDetailProfile;
}

export function TutorHero({ tutor }: TutorHeroProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <div className="grid gap-6 sm:grid-cols-3 lg:grid-cols-4">
        {/* Avatar */}
        <div className="sm:col-span-1">
          <div className="relative mx-auto h-40 w-40 overflow-hidden rounded-lg bg-primary/10">
            {tutor.photoUrl ? (
              <img
                src={tutor.photoUrl}
                alt={tutor.displayName}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-5xl font-semibold text-primary">
                {tutor.displayName.charAt(0)}
              </div>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="sm:col-span-2 lg:col-span-3 space-y-4">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <h1 className="text-3xl font-bold text-text-primary">
                {tutor.displayName}
              </h1>
              {tutor.verificationStatus === "verified" && (
                <CheckCircle className="h-6 w-6 text-success" />
              )}
            </div>
            <p className="text-lg text-text-secondary">{tutor.headline}</p>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                <span className="text-xl font-bold text-text-primary">
                  {tutor.rating.toFixed(1)}
                </span>
              </div>
              <span className="text-sm text-text-secondary">
                {tutor.reviewCount} reviews
              </span>
            </div>
          </div>

          {/* Quick Info Pills */}
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-sm">
              <MapPin className="h-4 w-4 text-primary" />
              <span className="text-text-primary">{tutor.country}</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-sm">
              <Users className="h-4 w-4 text-primary" />
              <span className="text-text-primary">{tutor.studentsCount} students</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-sm">
              <Clock className="h-4 w-4 text-primary" />
              <span className="text-text-primary">
                Responds in {tutor.responseTime}
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
