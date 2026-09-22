"use client";

import type { UseFormReturn } from "react-hook-form";
import type { OpportunityFormValues } from "@/schemas/opportunity.schema";
import { OPPORTUNITY_TYPES, REMOTE_TYPES, IP_OWNERSHIP_OPTIONS } from "@/lib/opportunity-options";

function findLabel<T extends { value: string; label: string }>(
  options: T[],
  value?: string
) {
  return options.find((o) => o.value === value)?.label ?? value ?? "-";
}

export function StepOpportunityReview({
  form,
}: {
  form: UseFormReturn<OpportunityFormValues>;
}) {
  const values = form.getValues();

  const rows: { label: string; value: string }[] = [
    { label: "Type", value: findLabel(OPPORTUNITY_TYPES, values.type) },
    {
      label: "Budget",
      value:
        values.budgetMin || values.budgetMax
          ? `${values.budgetMin ?? "?"} - ${values.budgetMax ?? "?"} ${values.currency}`
          : "Not specified",
    },
    { label: "Timeline", value: values.timeline || "Not specified" },
    { label: "Deadline", value: values.deadline || "Not specified" },
    { label: "Work arrangement", value: findLabel(REMOTE_TYPES, values.remoteType) },
    { label: "Location", value: values.location || "Not specified" },
    {
      label: "Experts needed",
      value: String(values.numberOfExpertsNeeded ?? "-"),
    },
    {
      label: "Required skills",
      value: values.requiredSkills?.length ? values.requiredSkills.join(", ") : "None",
    },
    {
      label: "IP ownership",
      value: findLabel(IP_OWNERSHIP_OPTIONS, values.ipOwnershipOption),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-text-primary">
          Review your opportunity
        </h2>
        <p className="mt-1 text-sm text-text-secondary">
          Save as a draft to keep editing, or publish now so experts can see
          and apply.
        </p>
      </div>

      <div className="rounded-lg border border-border bg-surface-bg p-5">
        <h3 className="text-sm font-semibold text-text-primary">
          {values.title || "Untitled opportunity"}
        </h3>
        <p className="mt-1 text-sm text-text-secondary line-clamp-3">
          {values.description}
        </p>

        <dl className="mt-4 grid gap-3 border-t border-border pt-4 sm:grid-cols-2">
          {rows.map((row) => (
            <div key={row.label}>
              <dt className="text-xs font-medium text-text-secondary">{row.label}</dt>
              <dd className="text-sm text-text-primary">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
