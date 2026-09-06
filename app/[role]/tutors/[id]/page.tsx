"use client";

import { useParams } from "next/navigation";
import { Loader2, ArrowLeft, AlertCircle } from "lucide-react";
import Link from "next/link";
import { TutorHero } from "@/components/tutor-detail/hero-section";
import { TutorAbout } from "@/components/tutor-detail/about-section";
import { TutorExpertise } from "@/components/tutor-detail/expertise-section";
import { TutorPricing } from "@/components/tutor-detail/pricing-section";
import { TutorPortfolio } from "@/components/tutor-detail/portfolio-section";
import { TutorReviews } from "@/components/tutor-detail/reviews-section";
import { useTutorDetail, useTutorListings } from "@/hooks/useTutorDetail";

export default function TutorDetailPage() {
  const params = useParams();
  const role = (params?.role as string) || "learner";
  const tutorId = (params?.id as string) || "";

  const { data: tutor, isLoading: tutorLoading, isError: tutorError } = useTutorDetail(tutorId);
  const { data: listings, isLoading: listingsLoading } = useTutorListings(tutorId);

  if (tutorLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (tutorError || !tutor) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="text-center">
          <AlertCircle className="mx-auto mb-4 h-8 w-8 text-error" />
          <p className="text-lg font-semibold text-text-primary mb-4">Tutor not found</p>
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
            <TutorPortfolio items={tutor.portfolioItems} />
            <TutorReviews />
          </div>

          <div className="space-y-6">
            <div className="lg:sticky lg:top-6">
              <TutorPricing
                listings={listings}
                isLoading={listingsLoading}
                tutorId={tutorId}
                role={role}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}