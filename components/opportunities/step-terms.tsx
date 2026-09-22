"use client";

import type { UseFormReturn } from "react-hook-form";
import type { OpportunityFormValues } from "@/schemas/opportunity.schema";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { IP_OWNERSHIP_OPTIONS } from "@/lib/opportunity-options";

export function StepTerms({ form }: { form: UseFormReturn<OpportunityFormValues> }) {
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-text-primary">Terms</h2>
        <p className="mt-1 text-sm text-text-secondary">
          These get baked into the contract once you accept a proposal.
        </p>
      </div>

      <div>
        <Label htmlFor="ipOwnershipOption">IP ownership</Label>
        <Select
          id="ipOwnershipOption"
          aria-invalid={!!errors.ipOwnershipOption}
          {...register("ipOwnershipOption")}
        >
          <option value="">Select</option>
          {IP_OWNERSHIP_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </Select>
        {errors.ipOwnershipOption && (
          <p className="mt-1.5 text-xs text-error">{errors.ipOwnershipOption.message}</p>
        )}
      </div>

      <div>
        <Label htmlFor="evaluationCriteria">Evaluation criteria (optional)</Label>
        <textarea
          id="evaluationCriteria"
          rows={4}
          placeholder="What will you use to judge proposals?"
          className="w-full rounded-md border border-border bg-surface-card px-3 py-2.5 text-sm text-text-primary outline-none transition-colors focus-visible:border-primary"
          {...register("evaluationCriteria")}
        />
      </div>
    </div>
  );
}
