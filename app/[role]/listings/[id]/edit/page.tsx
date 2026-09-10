"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import {
  listingSchema,
  STEP_FIELDS,
  type ListingFormValues,
} from "@/schemas/listing.schema";
import {
  useServiceListing,
  useUpdateListing,
  usePublishListing,
} from "@/hooks/useServiceListings";
import { getApiErrorMessage } from "@/lib/get-api-error-message";
import { Button } from "@/components/ui/button";
import { ProgressSteps } from "@/components/listings/progress-steps";
import { StepBasics } from "@/components/listings/step-basics";
import { StepFormatPricing } from "@/components/listings/step-format-pricing";
import { StepScheduling } from "@/components/listings/step-scheduling";
import { StepResources } from "@/components/listings/step-resources";
import { StepReview } from "@/components/listings/step-review";

const TOTAL_STEPS = 5;

export default function EditListingPage() {
  const params = useParams();
  const router = useRouter();
  const role = params.role as string;
  const listingId = params.id as string;

  const [step, setStep] = useState(1);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    data: listing,
    isLoading: listingLoading,
    error: loadError,
  } = useServiceListing(listingId);
  const updateListing = useUpdateListing(listingId);
  const publishListing = usePublishListing();

  const form = useForm<ListingFormValues>({
    resolver: zodResolver(listingSchema),
    mode: "onChange",
    defaultValues: {
      tags: [],
      languages: [],
      includedResources: [],
      minStudents: 1,
      maxStudents: 1,
    },
  });

  // Pre-fill the form once the existing listing loads
  useEffect(() => {
    if (listing) {
      form.reset({
        title: listing.title,
        shortDescription: listing.shortDescription,
        detailedDescription: listing.detailedDescription,
        category: listing.category,
        subcategory: listing.subcategory ?? undefined,
        tags: listing.tags ?? [],
        difficulty: listing.difficulty,
        prerequisites: listing.prerequisites ?? undefined,
        engagementType: listing.engagementType,
        deliveryMode: listing.deliveryMode,
        pricingModel: listing.pricingModel,
        price: listing.price,
        currency: listing.currency,
        timezone: listing.timezone,
        minStudents: listing.minStudents,
        maxStudents: listing.maxStudents,
        languages: listing.languages ?? [],
        includedResources: listing.includedResources ?? [],
        cancellationPolicy: listing.cancellationPolicy,
      });
    }
  }, [listing, form]);

  async function goNext() {
    const fields = STEP_FIELDS[step];
    const isValid = await form.trigger(fields as (keyof ListingFormValues)[]);
    if (!isValid) return;
    setStep((s) => Math.min(s + 1, TOTAL_STEPS));
  }

  function goBack() {
    setStep((s) => Math.max(s - 1, 1));
  }

  function buildPayload(values: ListingFormValues) {
    return {
      ...values,
      difficulty: values.difficulty || undefined,
      subcategory: values.subcategory || undefined,
      prerequisites: values.prerequisites || undefined,
      price: values.pricingModel === "free" ? "0.00" : values.price,
      minStudents: Number(values.minStudents),
      maxStudents: Number(values.maxStudents),
      cancellationPolicy: values.cancellationPolicy
        ? {
            freeCancellationHours: Number(
              values.cancellationPolicy.freeCancellationHours,
            ),
            lateCancelFeePercent: Number(
              values.cancellationPolicy.lateCancelFeePercent,
            ),
            noShowPenaltyPercent: Number(
              values.cancellationPolicy.noShowPenaltyPercent,
            ),
          }
        : undefined,
    };
  }

  async function handleSaveChanges() {
    setSubmitError(null);
    const values = form.getValues();
    try {
      await updateListing.mutateAsync(buildPayload(values));
      router.push(`/${role}/listings`);
    } catch (err) {
      setSubmitError(
        getApiErrorMessage(err, "Failed to save changes. Please try again."),
      );
    }
  }

  async function handleSaveAndPublish() {
    setSubmitError(null);
    const values = form.getValues();
    try {
      await updateListing.mutateAsync(buildPayload(values));
      try {
        await publishListing.mutateAsync(listingId);
        router.push(`/${role}/listings`);
      } catch (publishErr) {
        setSubmitError(
          `${getApiErrorMessage(publishErr)} Your changes were saved, you can publish once resolved.`,
        );
      }
    } catch (err) {
      setSubmitError(
        getApiErrorMessage(err, "Failed to save changes. Please try again."),
      );
    }
  }

  const isSubmitting = updateListing.isPending || publishListing.isPending;

  if (listingLoading) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-border border-t-primary" />
      </div>
    );
  }

  if (loadError || !listing) {
    return (
      <div className="mx-auto max-w-3xl py-12 text-center">
        <p className="text-sm text-error">
          Couldn&apos;t load this listing. It may have been removed.
        </p>
        <Button
          className="mt-4"
          onClick={() => router.push(`/${role}/listings`)}
        >
          Back to My Listings
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <button
        onClick={() => router.push(`/${role}/listings`)}
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-text-secondary hover:text-text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to My Listings
      </button>

      <h1 className="mb-1 text-2xl font-bold text-text-primary">
        Edit listing
      </h1>
      <p className="mb-8 text-sm text-text-secondary">
        Editing &quot;{listing.title}&quot; - currently {listing.status}.
      </p>

      <ProgressSteps currentStep={step} />

      <div className="rounded-lg border border-border bg-surface-card p-6 sm:p-8">
        {step === 1 && <StepBasics form={form} />}
        {step === 2 && <StepFormatPricing form={form} />}
        {step === 3 && <StepScheduling form={form} />}
        {step === 4 && <StepResources form={form} />}
        {step === 5 && <StepReview form={form} />}

        {submitError && (
          <p className="mt-6 rounded-md bg-error/10 px-3 py-2 text-sm text-error">
            {submitError}
          </p>
        )}

        <div className="mt-8 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-2">
            <Button
              type="button"
              variant="ghost"
              onClick={goBack}
              disabled={step === 1 || isSubmitting}
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>

            {step < TOTAL_STEPS && (
              <Button type="button" onClick={goNext} variant="ghost">
                Next
                <ArrowRight className="h-4 w-4" />
              </Button>
            )}
          </div>

          <div className="flex gap-3">
            {/* Available from every step, not just the last one - editing
                an existing listing shouldn't require walking through all
                5 steps just to fix one field. */}
            <Button
              type="button"
              variant="outline"
              onClick={handleSaveChanges}
              disabled={isSubmitting}
            >
              {updateListing.isPending && !publishListing.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : null}
              Save changes
            </Button>

            {listing.status !== "published" && (
              <Button
                type="button"
                onClick={handleSaveAndPublish}
                disabled={isSubmitting}
              >
                {publishListing.isPending || updateListing.isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : null}
                Save & publish
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
