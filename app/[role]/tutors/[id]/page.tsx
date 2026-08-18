"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { TutorHero } from "@/components/tutor-detail/hero-section";
import { TutorAbout } from "@/components/tutor-detail/about-section";
import { TutorExpertise } from "@/components/tutor-detail/expertise-section";
import { TutorPricing } from "@/components/tutor-detail/pricing-section";
import { TutorPortfolio } from "@/components/tutor-detail/portfolio-section";
import { TutorReviews } from "@/components/tutor-detail/reviews-section";
import { TutorAvailability } from "@/components/tutor-detail/availability-section";
import { SimilarTutors } from "@/components/tutor-detail/similar-tutors";
import { MOCK_TUTORS, getMockSimilarTutorsResponse } from "@/lib/mock-data/tutors";

export default function TutorDetailPage() {
  const params = useParams();
  const role = (params?.role as string) || "learner";
  const tutorId = (params?.id as string) || "";
  const [reviewSort, setReviewSort] = useState<"recent" | "highest" | "helpful">("recent");

  const tutor = tutorId ? MOCK_TUTORS[tutorId] : null;
  const similarResponse = tutorId ? getMockSimilarTutorsResponse(tutorId) : null;
  const similarTutors = similarResponse?.data.tutors || [];

  if (!tutor) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <p className="text-lg font-semibold text-text-primary mb-4">
            Tutor not found
          </p>
          <Link
            href={`/${role}/search`}
            className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to search
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20 lg:pb-0">
      <div className="mb-8">
        <Link
          href={`/${role}/search`}
          className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to search
        </Link>
      </div>

      <div className="max-w-4xl mx-auto space-y-8">
        <TutorHero tutor={tutor} />

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            <TutorAbout tutor={tutor} />
            <TutorExpertise tutor={tutor} />
            <TutorPortfolio items={undefined} isLoading={false} />
            <TutorReviews data={undefined} isLoading={false} onSortChange={setReviewSort} />
          </div>

          <div className="space-y-6">
            <div className="lg:sticky lg:top-6">
              <TutorPricing tutor={tutor} delay={0} tutorId={tutorId} role={role} />
            </div>
          </div>
        </div>

        <TutorAvailability availability={undefined} isLoading={false} tutorId={tutorId} />

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.45 }}
          className="border-t border-border pt-8"
        >
          <SimilarTutors tutors={similarTutors} />
        </motion.div>
      </div>

      {/* <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-surface-card p-4 shadow-lg md:hidden"
      >
        <Link
          href={`/${role}/booking/${tutorId}`}
          className="block w-full rounded-md bg-primary px-4 py-3 text-center font-medium text-white hover:bg-primary/90 transition-colors"
        >
          Book a Session
        </Link>
      </motion.div> */}
    </div>
  );
}
