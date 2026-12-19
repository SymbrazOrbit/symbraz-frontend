"use client";

import type { UseFormReturn } from "react-hook-form";
import type { ListingFormValues } from "@/schemas/listing.schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { INCLUDED_RESOURCES } from "@/lib/listing-options";

export function StepResources({
  form,
}: {
  form: UseFormReturn<ListingFormValues>;
}) {
  const { register, watch, setValue } = form;

  const includedResources = watch("includedResources") ?? [];

  function toggleResource(resource: (typeof INCLUDED_RESOURCES)[number]["value"]) {
    const next = includedResources.includes(resource)
      ? includedResources.filter((r) => r !== resource)
      : [...includedResources, resource];
    setValue("includedResources", next);
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-text-primary">
          Resources & cancellation policy
        </h2>
        <p className="mt-1 text-sm text-text-secondary">
          Optional, but helps learners know exactly what they&apos;re getting. You
          can skip this step and add it later.
        </p>
      </div>

      <div>
        <Label>Included resources</Label>
        <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {INCLUDED_RESOURCES.map((resource) => (
            <label
              key={resource.value}
              className="flex cursor-pointer items-center gap-2"
            >
              <Checkbox
                checked={includedResources.includes(resource.value)}
                onCheckedChange={() => toggleResource(resource.value)}
              />
              <span className="text-sm text-text-primary">
                {resource.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <Label>Cancellation policy (optional)</Label>
        <div className="mt-2 grid gap-4 sm:grid-cols-3">
          <div>
            <Label htmlFor="freeCancellationHours" className="text-xs">
              Free cancellation (hours before)
            </Label>
            <Input
              id="freeCancellationHours"
              type="number"
              min="0"
              placeholder="24"
              {...register("cancellationPolicy.freeCancellationHours")}
            />
          </div>

          <div>
            <Label htmlFor="lateCancelFeePercent" className="text-xs">
              Late cancel fee (%)
            </Label>
            <Input
              id="lateCancelFeePercent"
              type="number"
              min="0"
              placeholder="20"
              {...register("cancellationPolicy.lateCancelFeePercent")}
            />
          </div>

          <div>
            <Label htmlFor="noShowPenaltyPercent" className="text-xs">
              No-show penalty (%)
            </Label>
            <Input
              id="noShowPenaltyPercent"
              type="number"
              min="0"
              placeholder="50"
              {...register("cancellationPolicy.noShowPenaltyPercent")}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
