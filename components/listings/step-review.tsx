"use client";

import type { UseFormReturn } from "react-hook-form";
import type { ListingFormValues } from "@/schemas/listing.schema";
import {
  CATEGORIES,
  DIFFICULTIES,
  ENGAGEMENT_TYPES,
  DELIVERY_MODES,
  PRICING_MODELS,
  INCLUDED_RESOURCES,
} from "@/lib/listing-options";

function findLabel<T extends { value: string; label: string }>(
  options: T[],
  value?: string
) {
  return options.find((o) => o.value === value)?.label ?? "—";
}

export function StepReview({ form }: { form: UseFormReturn<ListingFormValues> }) {
  const values = form.getValues();

  const rows: { label: string; value: string }[] = [
    { label: "Title", value: values.title || "—" },
    { label: "Category", value: values.category || "—" },
    { label: "Subcategory", value: values.subcategory || "—" },
    {
      label: "Difficulty",
      value: findLabel(DIFFICULTIES, values.difficulty),
    },
    {
      label: "Engagement type",
      value: findLabel(ENGAGEMENT_TYPES, values.engagementType),
    },
    {
      label: "Delivery mode",
      value: findLabel(DELIVERY_MODES, values.deliveryMode),
    },
    {
      label: "Pricing",
      value: `${findLabel(PRICING_MODELS, values.pricingModel)} — ${
        values.price
      } ${values.currency}`,
    },
    { label: "Timezone", value: values.timezone || "—" },
    {
      label: "Capacity",
      value: `${values.minStudents ?? "—"} to ${values.maxStudents ?? "—"} students`,
    },
    {
      label: "Languages",
      value: values.languages?.length ? values.languages.join(", ") : "—",
    },
    {
      label: "Included resources",
      value: values.includedResources?.length
        ? values.includedResources
            .map(
              (r) =>
                INCLUDED_RESOURCES.find((opt) => opt.value === r)?.label ?? r
            )
            .join(", ")
        : "—",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-text-primary">
          Review your listing
        </h2>
        <p className="mt-1 text-sm text-text-secondary">
          Double check the details below. You can go back to any step to make
          changes.
        </p>
      </div>

      <div className="rounded-lg border border-border bg-surface-bg p-5">
        <p className="text-sm font-medium text-text-primary">
          {values.shortDescription || "No short description yet"}
        </p>
        <p className="mt-2 text-sm text-text-secondary whitespace-pre-line">
          {values.detailedDescription || "No detailed description yet"}
        </p>
      </div>

      <dl className="divide-y divide-border rounded-lg border border-border">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <dt className="text-xs font-medium text-text-secondary">
              {row.label}
            </dt>
            <dd className="text-sm text-text-primary sm:text-right">
              {row.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
        <p className="text-xs text-text-secondary">
          <strong className="text-text-primary">Save as draft</strong> keeps
          this listing hidden while you finish setting it up. Publishing makes
          it immediately bookable and visible in search, provided your tutor
          KYC is verified.
        </p>
      </div>
    </div>
  );
}
