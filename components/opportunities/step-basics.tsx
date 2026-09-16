"use client";

import type { UseFormReturn } from "react-hook-form";
import type { OpportunityFormValues } from "@/schemas/opportunity.schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { OPPORTUNITY_TYPES } from "@/lib/opportunity-options";

export function StepOpportunityBasics({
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

  const skills = watch("requiredSkills") ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-text-primary">
          What are you looking for?
        </h2>
        <p className="mt-1 text-sm text-text-secondary">
          Start with the basics, you can refine this before publishing.
        </p>
      </div>

      <div>
        <Label htmlFor="title">Opportunity title</Label>
        <Input
          id="title"
          placeholder="e.g. Senior React Developer for 3-month project"
          aria-invalid={!!errors.title}
          {...register("title")}
        />
        {errors.title && (
          <p className="mt-1.5 text-xs text-error">{errors.title.message}</p>
        )}
      </div>

      <div>
        <Label htmlFor="type">Opportunity type</Label>
        <Select id="type" aria-invalid={!!errors.type} {...register("type")}>
          <option value="">Select a type</option>
          {OPPORTUNITY_TYPES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </Select>
        {errors.type && (
          <p className="mt-1.5 text-xs text-error">{errors.type.message}</p>
        )}
      </div>

      <div>
        <Label htmlFor="description">Description</Label>
        <textarea
          id="description"
          rows={6}
          placeholder="Describe the work, who you need, and what success looks like"
          aria-invalid={!!errors.description}
          className="w-full rounded-md border border-border bg-surface-card px-3 py-2.5 text-sm text-text-primary outline-none transition-colors focus-visible:border-primary"
          {...register("description")}
        />
        {errors.description && (
          <p className="mt-1.5 text-xs text-error">{errors.description.message}</p>
        )}
      </div>

      <div>
        <Label htmlFor="objectives">Objectives (optional)</Label>
        <Input id="objectives" placeholder="What outcome are you after?" {...register("objectives")} />
      </div>

      <div>
        <Label htmlFor="industry">Industry (optional)</Label>
        <Input id="industry" placeholder="e.g. Fintech" {...register("industry")} />
      </div>

      <div>
        <Label htmlFor="requiredSkills">Required skills (comma-separated)</Label>
        <Input
          id="requiredSkills"
          placeholder="e.g. React, TypeScript, AWS"
          defaultValue={skills.join(", ")}
          onChange={(e) => {
            const list = e.target.value
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean);
            setValue("requiredSkills", list);
          }}
        />
        {errors.requiredSkills && (
          <p className="mt-1.5 text-xs text-error">{errors.requiredSkills.message}</p>
        )}
      </div>
    </div>
  );
}
