"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import {
  opportunitySchema,
  OPPORTUNITY_STEP_FIELDS,
  type OpportunityFormValues,
} from "@/schemas/opportunity.schema";
import { useCreateOpportunity, usePublishOpportunity } from "@/hooks/useOpportunities";
import { getApiErrorMessage } from "@/lib/get-api-error-message";
import { Button } from "@/components/ui/button";
import { OpportunityProgressSteps } from "@/components/opportunities/progress-steps";
import { StepOpportunityBasics } from "@/components/opportunities/step-basics";
import { StepBudgetTimeline } from "@/components/opportunities/step-budget-timeline";
import { StepLocationRequirements } from "@/components/opportunities/step-location-requirements";
import { StepTerms } from "@/components/opportunities/step-terms";
import { StepOpportunityReview } from "@/components/opportunities/step-review";

const TOTAL_STEPS = 5;

export default function NewOpportunityPage() {
  const params = useParams();
  const router = useRouter();
  const role = params.role as string;

  const [step, setStep] = useState(1);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const createOpportunity = useCreateOpportunity();
  const publishOpportunity = usePublishOpportunity();

  const form = useForm<OpportunityFormValues>({
    resolver: zodResolver(opportunitySchema),
    mode: "onChange",
    defaultValues: {
      requiredSkills: [],
      languageRequirements: [],
      numberOfExpertsNeeded: 1,
    },
  });

  async function goNext() {
    const fields = OPPORTUNITY_STEP_FIELDS[step];
    const isValid = await form.trigger(fields as (keyof OpportunityFormValues)[]);
    if (!isValid) return;
    setStep((s) => Math.min(s + 1, TOTAL_STEPS));
  }

  function goBack() {
    setStep((s) => Math.max(s - 1, 1));
  }

  function buildPayload(values: OpportunityFormValues) {
    return {
      ...values,
      // Optional select/text fields fall back to "" in the DOM when left
      // blank, the backend rejects "" for anything with real validation.
      // Same lesson learned from the listing wizard, convert to undefined
      // so the field is simply omitted instead of sent as an empty string.
      objectives: values.objectives || undefined,
      industry: values.industry || undefined,
      budgetMin: values.budgetMin || undefined,
      budgetMax: values.budgetMax || undefined,
      timeline: values.timeline || undefined,
      deadline: values.deadline || undefined,
      location: values.location || undefined,
      experienceRequirement: values.experienceRequirement || undefined,
      educationRequirement: values.educationRequirement || undefined,
      evaluationCriteria: values.evaluationCriteria || undefined,
      numberOfExpertsNeeded: Number(values.numberOfExpertsNeeded),
    };
  }

  async function handleSaveDraft() {
    setSubmitError(null);
    const values = form.getValues();
    try {
      await createOpportunity.mutateAsync(buildPayload(values));
      router.push(`/${role}/opportunities`);
    } catch (err) {
      setSubmitError(getApiErrorMessage(err, "Failed to save draft. Please try again."));
    }
  }

  async function handlePublish() {
    setSubmitError(null);
    const values = form.getValues();
    try {
      const opportunity = await createOpportunity.mutateAsync(buildPayload(values));
      try {
        await publishOpportunity.mutateAsync(opportunity.id);
        router.push(`/${role}/opportunities`);
      } catch (publishErr) {
        setSubmitError(
          `${getApiErrorMessage(publishErr)} Your opportunity was saved as a draft, you can publish it from My Opportunities once resolved.`
        );
      }
    } catch (err) {
      setSubmitError(getApiErrorMessage(err, "Failed to create opportunity. Please try again."));
    }
  }

  const isSubmitting = createOpportunity.isPending || publishOpportunity.isPending;

  return (
    <div className="mx-auto mt-6 mb-10 max-w-3xl">
      <button
        onClick={() => router.push(`/${role}/opportunities`)}
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-text-secondary hover:text-text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to My Opportunities
      </button>

      <h1 className="mb-1 text-2xl font-bold text-text-primary">
        Post an opportunity
      </h1>
      <p className="mb-8 text-sm text-text-secondary">
        This becomes visible to experts once published.
      </p>

      <OpportunityProgressSteps currentStep={step} />

      <div className="rounded-lg border border-border bg-surface-card p-6 sm:p-8">
        {step === 1 && <StepOpportunityBasics form={form} />}
        {step === 2 && <StepBudgetTimeline form={form} />}
        {step === 3 && <StepLocationRequirements form={form} />}
        {step === 4 && <StepTerms form={form} />}
        {step === 5 && <StepOpportunityReview form={form} />}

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
                {createOpportunity.isPending && !publishOpportunity.isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : null}
                Save as draft
              </Button>

              <Button type="button" onClick={handlePublish} disabled={isSubmitting}>
                {publishOpportunity.isPending || createOpportunity.isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : null}
                Publish opportunity
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
