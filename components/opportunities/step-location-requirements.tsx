"use client";

import type { UseFormReturn } from "react-hook-form";
import type { OpportunityFormValues } from "@/schemas/opportunity.schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { REMOTE_TYPES } from "@/lib/opportunity-options";

export function StepLocationRequirements({
  form,
}: {
  form: UseFormReturn<OpportunityFormValues>;
}) {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = form;

  const languages = watch("languageRequirements") ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-text-primary">
          Location and requirements
        </h2>
        <p className="mt-1 text-sm text-text-secondary">
          Help experts self-select before they apply.
        </p>
      </div>

      <div>
        <Label htmlFor="remoteType">Work arrangement</Label>
        <Select id="remoteType" aria-invalid={!!errors.remoteType} {...register("remoteType")}>
          <option value="">Select</option>
          {REMOTE_TYPES.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </Select>
        {errors.remoteType && (
          <p className="mt-1.5 text-xs text-error">{errors.remoteType.message}</p>
        )}
      </div>

      <div>
        <Label htmlFor="location">Location (optional)</Label>
        <Input id="location" placeholder="e.g. Lagos, Nigeria" {...register("location")} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="experienceRequirement">Experience requirement (optional)</Label>
          <Input id="experienceRequirement" placeholder="e.g. 5+ years" {...register("experienceRequirement")} />
        </div>
        <div>
          <Label htmlFor="educationRequirement">Education requirement (optional)</Label>
          <Input id="educationRequirement" placeholder="e.g. Bachelor's degree" {...register("educationRequirement")} />
        </div>
      </div>

      <div>
        <Label htmlFor="languageRequirements">Language requirements (comma-separated, optional)</Label>
        <Input
          id="languageRequirements"
          placeholder="e.g. English, French"
          defaultValue={languages.join(", ")}
          onChange={(e) => {
            const list = e.target.value
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean);
            setValue("languageRequirements", list);
          }}
        />
      </div>

      <div>
        <Label htmlFor="numberOfExpertsNeeded">Number of experts needed</Label>
        <Input
          id="numberOfExpertsNeeded"
          type="number"
          min="1"
          aria-invalid={!!errors.numberOfExpertsNeeded}
          {...register("numberOfExpertsNeeded")}
        />
        {errors.numberOfExpertsNeeded && (
          <p className="mt-1.5 text-xs text-error">{errors.numberOfExpertsNeeded.message}</p>
        )}
      </div>
    </div>
  );
}
