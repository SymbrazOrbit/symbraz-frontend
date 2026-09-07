"use client";

import { motion } from "framer-motion";
import { MessageSquareOff } from "lucide-react";

// There is no reviews/ratings system on the backend yet (no entity, no
// endpoints). Rather than show fabricated stars and review text, this is an
// honest "not available yet" placeholder. Swap this out once a real reviews
// API exists.
interface TutorReviewsProps {
  delay?: number;
}

export function TutorReviews({ delay = 0.3 }: TutorReviewsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="rounded-lg border border-border bg-surface-card p-6"
    >
      <h2 className="mb-4 text-xl font-semibold text-text-primary">Reviews</h2>
      <div className="flex flex-col items-center gap-2 py-8 text-center">
        <MessageSquareOff className="h-8 w-8 text-text-secondary" />
        <p className="text-text-secondary">Reviews aren&apos;t available yet</p>
        <p className="text-xs text-text-secondary">
          We&apos;re still building this feature - check back soon.
        </p>
      </div>
    </motion.div>
  );
}