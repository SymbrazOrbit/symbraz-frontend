"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Star } from "lucide-react";
import type { TutorData } from "@/lib/mock-data/tutors";

interface TutorSummaryProps {
  tutor: TutorData;
  role: string;
}

export function TutorSummary({ tutor, role }: TutorSummaryProps) {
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
        {/* Avatar */}
        <div className="h-16 w-16 shrink-0 rounded-full bg-primary/10 flex items-center justify-center">
          <span className="text-2xl font-bold text-primary">
            {tutor.displayName.charAt(0)}
          </span>
        </div>

        {/* Info */}
        <div className="flex-1">
          <h2 className="text-lg font-semibold text-text-primary">
            {tutor.displayName}
          </h2>
          <p className="text-sm text-text-secondary">{tutor.headline}</p>
          
          <div className="mt-2 flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium text-text-primary">
                {tutor.rating}
              </span>
            </div>
            <div className="text-sm font-semibold text-primary">
              ${tutor.hourlyRate}
              <span className="text-text-secondary font-normal">/hour</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
