"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import { Loader2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useTutorDetail, useTutorReviews, useTutorPortfolio, useTutorAvailability } from "@/hooks/useTutorDetail";
import { TutorHero } from "@/components/tutor-detail/hero-section";
import { TutorAbout } from "@/components/tutor-detail/about-section";
import { TutorExpertise } from "@/components/tutor-detail/expertise-section";
import { TutorPricing } from "@/components/tutor-detail/pricing-section";
import { TutorPortfolio } from "@/components/tutor-detail/portfolio-section";
import { TutorReviews } from "@/components/tutor-detail/reviews-section";
import { TutorAvailability } from "@/components/tutor-detail/availability-section";
import { SimilarTutors } from "@/components/tutor-detail/similar-tutors";

// TODO: Replace with real similar tutors from API
const MOCK_SIMILAR_TUTORS = [
  {
    id: "2",
    userId: "user2",
    displayName: "Marcus Johnson",
    headline: "Data Science & Machine Learning",
    bio: "Data scientist with 5 years experience. Specializing in Python, SQL, and machine learning projects.",
    photoUrl: null,
    rating: 4.7,
    reviewCount: 98,
    hourlyRate: 55,
    experienceYears: 5,
    subjects: ["Data Science", "Programming", "Mathematics"],
    languages: ["English"],
    certifications: ["Machine Learning Specialization"],
    availability: "weekdays",
    country: "United States",
    responseTime: "2 hours",
    successRate: 93,
    studentsCount: 64,
    verificationStatus: "verified",
    badges: ["Expert"],
    deliveryMode: ["virtual"],
  },
  {
    id: "4",
    userId: "user4",
    displayName: "James Park",
    headline: "Mathematics Tutor - K-12 & College",
    bio: "Passionate about making mathematics accessible. Specialized in algebra, calculus, and test prep.",
    photoUrl: null,
    rating: 4.6,
    reviewCount: 87,
    hourlyRate: 40,
    experienceYears: 8,
    subjects: ["Mathematics", "Science"],
    languages: ["English", "Korean"],
    certifications: ["SAT Math Specialist"],
    availability: "flexible",
    country: "United States",
    responseTime: "1 hour",
    successRate: 91,
    studentsCount: 71,
    verificationStatus: "verified",
    badges: ["Expert"],
    deliveryMode: ["virtual"],
  },
  {
    id: "5",
    userId: "user5",
    displayName: "Lisa Rodriguez",
    headline: "UI/UX Design & Web Development",
    bio: "Designer and developer with 6 years experience. Teaching Figma, React, and modern web design.",
    photoUrl: null,
    rating: 4.9,
    reviewCount: 112,
    hourlyRate: 60,
    experienceYears: 6,
    subjects: ["Web Development", "Design"],
    languages: ["English", "Spanish"],
    certifications: ["Figma Expert", "Certified Web Developer"],
    availability: "flexible",
    country: "Spain",
    responseTime: "1 hour",
    successRate: 95,
    studentsCount: 78,
    verificationStatus: "verified",
    badges: ["Top Rated"],
    deliveryMode: ["virtual", "hybrid"],
  },
];

export default function TutorDetailPage() {
  const params = useParams();
  const tutorId = params.id as string;
  const [reviewPage, setReviewPage] = useState(1);
  const [reviewSort, setReviewSort] = useState<"recent" | "highest" | "helpful">("recent");

  // Fetch data
  const { data: tutor, isLoading: tutorLoading } = useTutorDetail(tutorId);
  const { data: reviews, isLoading: reviewsLoading } = useTutorReviews(tutorId, reviewPage, reviewSort);
  const { data: portfolio, isLoading: portfolioLoading } = useTutorPortfolio(tutorId);
  const { data: availability, isLoading: availabilityLoading } = useTutorAvailability(tutorId);

  if (tutorLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary mb-4" />
          <p className="text-text-secondary">Loading tutor profile...</p>
        </div>
      </div>
    );
  }

  if (!tutor) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <p className="text-lg font-semibold text-text-primary mb-4">
            Tutor not found
          </p>
          <Link
            href="/learner/search"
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
    <div className="min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <Link
          href="/learner/search"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to search
        </Link>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl space-y-8">
        {/* Hero */}
        <TutorHero tutor={tutor} />

        {/* Two Column Layout */}
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            {/* About */}
            <TutorAbout tutor={tutor} />

            {/* Expertise */}
            <TutorExpertise tutor={tutor} />

            {/* Portfolio */}
            <TutorPortfolio items={portfolio} isLoading={portfolioLoading} />

            {/* Reviews */}
            <TutorReviews
              data={reviews}
              isLoading={reviewsLoading}
              onSortChange={setReviewSort}
            />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Pricing - Sticky on Desktop */}
            <div className="lg:sticky lg:top-6">
              <TutorPricing tutor={tutor} delay={0} />
            </div>
          </div>
        </div>

        {/* Availability */}
        <TutorAvailability
          availability={availability}
          isLoading={availabilityLoading}
          tutorId={tutorId}
        />

        {/* Similar Tutors */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.45 }}
          className="border-t border-border pt-8"
        >
          <SimilarTutors tutors={MOCK_SIMILAR_TUTORS} />
        </motion.div>
      </div>

      {/* Sticky Book Now Button (Mobile) */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-surface-card p-4 shadow-lg lg:hidden"
      >
        <Link
          href={`/learner/booking/${tutorId}`}
          className="block w-full rounded-md bg-primary px-4 py-3 text-center font-medium text-white hover:bg-primary/90 transition-colors"
        >
          Book a Session
        </Link>
      </motion.div>

      {/* Spacer for mobile sticky button */}
      <div className="h-20 lg:hidden" />
    </div>
  );
}
