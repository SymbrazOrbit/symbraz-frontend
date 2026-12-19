"use client";

import type { UseFormReturn } from "react-hook-form";
import type { ListingFormValues } from "@/schemas/listing.schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { CATEGORIES, DIFFICULTIES } from "@/lib/listing-options";

export function StepBasics({ form }: { form: UseFormReturn<ListingFormValues> }) {
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-text-primary">
          Tell learners what you&apos;re offering
        </h2>
        <p className="mt-1 text-sm text-text-secondary">
          Start with the basics. You can refine this later before publishing.
        </p>
      </div>

      <div>
        <Label htmlFor="title">Listing title</Label>
        <Input
          id="title"
          placeholder="e.g. Intro to Python for Beginners"
          aria-invalid={!!errors.title}
          {...register("title")}
        />
        {errors.title && (
          <p className="mt-1.5 text-xs text-error">{errors.title.message}</p>
        )}
      </div>

      <div>
        <Label htmlFor="shortDescription">Short description</Label>
        <Input
          id="shortDescription"
          placeholder="One or two sentences learners will see in search results"
          aria-invalid={!!errors.shortDescription}
          {...register("shortDescription")}
        />
        {errors.shortDescription && (
          <p className="mt-1.5 text-xs text-error">
            {errors.shortDescription.message}
          </p>
        )}
      </div>

      <div>
        <Label htmlFor="detailedDescription">Detailed description</Label>
        <textarea
          id="detailedDescription"
          rows={6}
          placeholder="Explain what the session covers, who it's for, and what learners will walk away with"
          aria-invalid={!!errors.detailedDescription}
          className="w-full rounded-md border border-border bg-surface-card px-3 py-2.5 text-sm text-text-primary outline-none transition-colors focus-visible:border-primary"
          {...register("detailedDescription")}
        />
        {errors.detailedDescription && (
          <p className="mt-1.5 text-xs text-error">
            {errors.detailedDescription.message}
          </p>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="category">Category</Label>
          <Select id="category" aria-invalid={!!errors.category} {...register("category")}>
            <option value="">Select a category</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
          {errors.category && (
            <p className="mt-1.5 text-xs text-error">
              {errors.category.message}
            </p>
          )}
        </div>

        <div>
          <Label htmlFor="subcategory">Subcategory (optional)</Label>
          <Input
            id="subcategory"
            placeholder="e.g. Web Development"
            {...register("subcategory")}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="difficulty">Difficulty level (optional)</Label>
          <Select id="difficulty" {...register("difficulty")}>
            <option value="">Not specified</option>
            {DIFFICULTIES.map((d) => (
              <option key={d.value} value={d.value}>
                {d.label}
              </option>
            ))}
          </Select>
        </div>

        <div>
          <Label htmlFor="prerequisites">Prerequisites (optional)</Label>
          <Input
            id="prerequisites"
            placeholder="e.g. Basic algebra"
            {...register("prerequisites")}
          />
        </div>
      </div>

      <div>
        <Label htmlFor="tags">Tags (optional, comma-separated)</Label>
        <Input
          id="tags"
          placeholder="e.g. python, beginner, coding"
          onChange={(e) => {
            const tags = e.target.value
              .split(",")
              .map((t) => t.trim())
              .filter(Boolean);
            form.setValue("tags", tags);
          }}
        />
      </div>
    </div>
  );
}
