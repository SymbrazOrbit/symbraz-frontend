"use client";

import type { UseFormReturn } from "react-hook-form";
import type { ListingFormValues } from "@/schemas/listing.schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { TIMEZONES, LANGUAGES } from "@/lib/listing-options";

export function StepScheduling({
  form,
}: {
  form: UseFormReturn<ListingFormValues>;
}) {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = form;

  const selectedLanguages = watch("languages") ?? [];

  function toggleLanguage(lang: string) {
    const next = selectedLanguages.includes(lang)
      ? selectedLanguages.filter((l) => l !== lang)
      : [...selectedLanguages, lang];
    setValue("languages", next);
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-text-primary">
          Set your availability and capacity
        </h2>
        <p className="mt-1 text-sm text-text-secondary">
          Learners will see times converted to their own timezone automatically.
        </p>
      </div>

      <div>
        <Label htmlFor="timezone">Timezone</Label>
        <Select
          id="timezone"
          aria-invalid={!!errors.timezone}
          {...register("timezone")}
        >
          <option value="">Select a timezone</option>
          {TIMEZONES.map((tz) => (
            <option key={tz} value={tz}>
              {tz}
            </option>
          ))}
        </Select>
        {errors.timezone && (
          <p className="mt-1.5 text-xs text-error">{errors.timezone.message}</p>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="minStudents">Minimum students</Label>
          <Input
            id="minStudents"
            type="number"
            min="1"
            aria-invalid={!!errors.minStudents}
            {...register("minStudents")}
          />
          {errors.minStudents && (
            <p className="mt-1.5 text-xs text-error">
              {errors.minStudents.message}
            </p>
          )}
        </div>

        <div>
          <Label htmlFor="maxStudents">Maximum students</Label>
          <Input
            id="maxStudents"
            type="number"
            min="1"
            aria-invalid={!!errors.maxStudents}
            {...register("maxStudents")}
          />
          {errors.maxStudents && (
            <p className="mt-1.5 text-xs text-error">
              {errors.maxStudents.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <Label>Languages (optional)</Label>
        <div className="mt-2 flex flex-wrap gap-2">
          {LANGUAGES.map((lang) => {
            const isSelected = selectedLanguages.includes(lang);
            return (
              <button
                key={lang}
                type="button"
                onClick={() => toggleLanguage(lang)}
                className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                  isSelected
                    ? "border-primary bg-primary/5 text-primary"
                    : "border-border text-text-secondary hover:border-primary/50"
                }`}
              >
                {lang}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
