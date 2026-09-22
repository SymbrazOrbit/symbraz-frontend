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
import {
  useOpportunity,
  useUpdateOpportunity,
  usePublishOpportunity,
} from "@/hooks/useOpportunities";
import { getApiErrorMessage } from "@/lib/get-api-error-message";
import { Button } from "@/components/ui/button";
import { OpportunityProgressSteps } from "@/components/opportunities/progress-steps";
import { StepOpportunityBasics } from "@/components/opportunities/step-basics";
import { StepBudgetTimeline } from "@/components/opportunities/step-budget-timeline";
import { StepLocationRequirements } from "@/components/opportunities/step-location-requirements";
import { StepTerms } from "@/components/opportunities/step-terms";
import { StepOpportunityReview } from "@/components/opportunities/step-review";
import type { Opportunity } from "@/types/opportunity";

const TOTAL_STEPS = 5;

/**
 * Takes the already-loaded opportunity as a prop and initializes the form
 * directly from it via useForm's defaultValues, no useEffect + form.reset()
 * needed. The parent gates rendering until data exists, so this component
 * only ever mounts once, with real data already in hand. Same lazy-init
 * lesson applied to the tutor/learner profile forms, applied here from the
 * start instead of retrofitted after hitting a purity warning.
 */
function EditOpportunityForm({ opportunity }: { opportunity: Opportunity }) {
  const params = useParams();
  const router = useRouter();
  const role = params.role as string;

  const [step, setStep] = useState(1);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const updateOpportunity = useUpdateOpportunity(opportunity.id);
  const publishOpportunity = usePublishOpportunity();

  const form = useForm<OpportunityFormValues>({
    resolver: zodResolver(opportunitySchema),
    mode: "onChange",
    defaultValues: {
      title: opportunity.title,
      type: opportunity.type,
      description: opportunity.description,
      objectives: opportunity.objectives ?? undefined,
      industry: opportunity.industry ?? undefined,
      requiredSkills: opportunity.requiredSkills ?? [],
      budgetMin: opportunity.budgetMin ?? undefined,
      budgetMax: opportunity.budgetMax ?? undefined,
      currency: opportunity.currency,
      timeline: opportunity.timeline ?? undefined,
      deadline: opportunity.deadline ?? undefined,
      remoteType: opportunity.remoteType,
      location: opportunity.location ?? undefined,
      experienceRequirement: opportunity.experienceRequirement ?? undefined,
      educationRequirement: opportunity.educationRequirement ?? undefined,
      languageRequirements: opportunity.languageRequirements ?? [],
      numberOfExpertsNeeded: opportunity.numberOfExpertsNeeded,
      ipOwnershipOption: opportunity.ipOwnershipOption,
      evaluationCriteria: opportunity.evaluationCriteria ?? undefined,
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

  async function handleSaveChanges() {
    setSubmitError(null);
    const values = form.getValues();
    try {
      await updateOpportunity.mutateAsync(buildPayload(values));
      router.push(`/${role}/opportunities`);
    } catch (err) {
      setSubmitError(getApiErrorMessage(err, "Failed to save changes. Please try again."));
    }
  }

  async function handleSaveAndPublish() {
    setSubmitError(null);
    const values = form.getValues();
    try {
      await updateOpportunity.mutateAsync(buildPayload(values));
      try {
        await publishOpportunity.mutateAsync(opportunity.id);
        router.push(`/${role}/opportunities`);
      } catch (publishErr) {
        setSubmitError(
          `${getApiErrorMessage(publishErr)} Your changes were saved, you can publish once resolved.`
        );
      }
    } catch (err) {
      setSubmitError(getApiErrorMessage(err, "Failed to save changes. Please try again."));
    }
  }

  const isSubmitting = updateOpportunity.isPending || publishOpportunity.isPending;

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
        Edit opportunity
      </h1>
      <p className="mb-8 text-sm text-text-secondary">
        Editing &quot;{opportunity.title}&quot; - currently {opportunity.status}.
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
            {/* Available from every step, editing shouldn't require
                walking through all 5 steps just to fix one field. */}
            <Button
              type="button"
              variant="outline"
              onClick={handleSaveChanges}
              disabled={isSubmitting}
            >
              {updateOpportunity.isPending && !publishOpportunity.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : null}
              Save changes
            </Button>

            {opportunity.status !== "open" && (
              <Button type="button" onClick={handleSaveAndPublish} disabled={isSubmitting}>
                {publishOpportunity.isPending || updateOpportunity.isPending ? (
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

export default function EditOpportunityPage() {
  const params = useParams();
  const router = useRouter();
  const role = params.role as string;
  const opportunityId = params.id as string;

  const { data: opportunity, isLoading, error } = useOpportunity(opportunityId);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-border border-t-primary" />
      </div>
    );
  }

  if (error || !opportunity) {
    return (
      <div className="mx-auto mt-6 mb-10 max-w-3xl py-12 text-center">
        <p className="text-sm text-error">
          Couldn&apos;t load this opportunity. It may have been removed.
        </p>
        <Button className="mt-4" onClick={() => router.push(`/${role}/opportunities`)}>
          Back to My Opportunities
        </Button>
      </div>
    );
  }

  return <EditOpportunityForm opportunity={opportunity} key={opportunity.id} />;
}
