"use client";

export const dynamic = "force-static";
export const dynamicParams = false;

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import { listingSchema, STEP_FIELDS, type ListingFormValues } from "@/schemas/listing.schema";
import { useCreateListing, usePublishListing } from "@/hooks/useServiceListings";
import { getApiErrorMessage } from "@/lib/get-api-error-message";
import { Button } from "@/components/ui/button";
import { ProgressSteps } from "@/components/listings/progress-steps";
import { StepBasics } from "@/components/listings/step-basics";
import { StepFormatPricing } from "@/components/listings/step-format-pricing";
import { StepScheduling } from "@/components/listings/step-scheduling";
import { StepResources } from "@/components/listings/step-resources";
import { StepReview } from "@/components/listings/step-review";

const TOTAL_STEPS = 5;

export default function NewListingPage() {
  const params = useParams();
  const router = useRouter();
  const role = params.role as string;

  const [step, setStep] = useState(1);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const createListing = useCreateListing();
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
      // Optional select fields fall back to an empty string in the DOM
      // when left on their placeholder option. The backend's enum
      // validator rejects "" outright, so convert empty strings to
      // undefined (omitted) for every optional field before sending.
      difficulty: values.difficulty || undefined,
      subcategory: values.subcategory || undefined,
      prerequisites: values.prerequisites || undefined,
      price: values.pricingModel === "free" ? "0.00" : values.price,
      minStudents: Number(values.minStudents),
      maxStudents: Number(values.maxStudents),
      cancellationPolicy: values.cancellationPolicy
        ? {
            freeCancellationHours: Number(
              values.cancellationPolicy.freeCancellationHours
            ),
            lateCancelFeePercent: Number(
              values.cancellationPolicy.lateCancelFeePercent
            ),
            noShowPenaltyPercent: Number(
              values.cancellationPolicy.noShowPenaltyPercent
            ),
          }
        : undefined,
    };
  }

  async function handleSaveDraft() {
    setSubmitError(null);
    const values = form.getValues();
    try {
      await createListing.mutateAsync(buildPayload(values));
      router.push(`/${role}/listings`);
    } catch (err) {
      setSubmitError(getApiErrorMessage(err, "Failed to save draft. Please try again."));
    }
  }

  async function handlePublish() {
    setSubmitError(null);
    const values = form.getValues();
    try {
      const listing = await createListing.mutateAsync(buildPayload(values));
      try {
        await publishListing.mutateAsync(listing.id);
        router.push(`/${role}/listings`);
      } catch (publishErr) {
        // The listing was created successfully as a draft even though
        // publishing failed, e.g. KYC not verified yet, surface that
        // distinction instead of implying nothing was saved at all.
        setSubmitError(
          `${getApiErrorMessage(publishErr)} Your listing was saved as a draft, you can publish it from My Listings once resolved.`
        );
      }
    } catch (err) {
      setSubmitError(getApiErrorMessage(err, "Failed to create listing. Please try again."));
    }
  }

  const isSubmitting = createListing.isPending || publishListing.isPending;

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
        Create a listing
      </h1>
      <p className="mb-8 text-sm text-text-secondary">
        This becomes bookable by learners once published.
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

        <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
          <Button
            type="button"
            variant="ghost"
            onClick={goBack}
            disabled={step === 1 || isSubmitting}
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>

          {step < TOTAL_STEPS ? (
            <Button type="button" onClick={goNext}>
              Next
              <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={handleSaveDraft}
                disabled={isSubmitting}
              >
                {createListing.isPending && !publishListing.isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : null}
                Save as draft
              </Button>

              <Button type="button" onClick={handlePublish} disabled={isSubmitting}>
                {publishListing.isPending || createListing.isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : null}
                Publish listing
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}