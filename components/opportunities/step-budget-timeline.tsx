"use client";

import type { UseFormReturn } from "react-hook-form";
import type { OpportunityFormValues } from "@/schemas/opportunity.schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { OPPORTUNITY_CURRENCIES } from "@/lib/opportunity-options";

export function StepBudgetTimeline({
  form,
}: {
  form: UseFormReturn<OpportunityFormValues>;
}) {
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-text-primary">
          Budget and timeline
        </h2>
        <p className="mt-1 text-sm text-text-secondary">
          All optional, but experts respond better to opportunities with a
          clear budget range.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <Label htmlFor="budgetMin">Budget min (optional)</Label>
          <Input id="budgetMin" type="number" step="0.01" placeholder="1000.00" {...register("budgetMin")} />
        </div>
        <div>
          <Label htmlFor="budgetMax">Budget max (optional)</Label>
          <Input id="budgetMax" type="number" step="0.01" placeholder="5000.00" {...register("budgetMax")} />
        </div>
        <div>
          <Label htmlFor="currency">Currency</Label>
          <Select id="currency" aria-invalid={!!errors.currency} {...register("currency")}>
            <option value="">Select</option>
            {OPPORTUNITY_CURRENCIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
          {errors.currency && (
            <p className="mt-1.5 text-xs text-error">{errors.currency.message}</p>
          )}
        </div>
      </div>

      <div>
        <Label htmlFor="timeline">Timeline (optional)</Label>
        <Input id="timeline" placeholder="e.g. 3 months, starting immediately" {...register("timeline")} />
      </div>

      <div>
        <Label htmlFor="deadline">Application deadline (optional)</Label>
        <Input id="deadline" type="date" {...register("deadline")} />
      </div>
    </div>
  );
}
