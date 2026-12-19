"use client";

import type { UseFormReturn } from "react-hook-form";
import type { ListingFormValues } from "@/schemas/listing.schema";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import {
  ENGAGEMENT_TYPES,
  DELIVERY_MODES,
  PRICING_MODELS,
  CURRENCIES,
} from "@/lib/listing-options";

export function StepFormatPricing({
  form,
}: {
  form: UseFormReturn<ListingFormValues>;
}) {
  const {
    register,
    watch,
    formState: { errors },
  } = form;

  const pricingModel = watch("pricingModel");
  const isFree = pricingModel === "free";

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-text-primary">
          How will this be delivered and priced?
        </h2>
        <p className="mt-1 text-sm text-text-secondary">
          Pick the format that best matches how you&apos;ll run this session.
        </p>
      </div>

      <div>
        <Label htmlFor="engagementType">Engagement type</Label>
        <Select
          id="engagementType"
          aria-invalid={!!errors.engagementType}
          {...register("engagementType")}
        >
          <option value="">Select an engagement type</option>
          {ENGAGEMENT_TYPES.map((e) => (
            <option key={e.value} value={e.value}>
              {e.label}
            </option>
          ))}
        </Select>
        {errors.engagementType && (
          <p className="mt-1.5 text-xs text-error">
            {errors.engagementType.message}
          </p>
        )}
      </div>

      <div>
        <Label htmlFor="deliveryMode">Delivery mode</Label>
        <Select
          id="deliveryMode"
          aria-invalid={!!errors.deliveryMode}
          {...register("deliveryMode")}
        >
          <option value="">Select a delivery mode</option>
          {DELIVERY_MODES.map((d) => (
            <option key={d.value} value={d.value}>
              {d.label}
            </option>
          ))}
        </Select>
        {errors.deliveryMode && (
          <p className="mt-1.5 text-xs text-error">
            {errors.deliveryMode.message}
          </p>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <Label htmlFor="pricingModel">Pricing model</Label>
          <Select
            id="pricingModel"
            aria-invalid={!!errors.pricingModel}
            {...register("pricingModel")}
          >
            <option value="">Select</option>
            {PRICING_MODELS.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </Select>
          {errors.pricingModel && (
            <p className="mt-1.5 text-xs text-error">
              {errors.pricingModel.message}
            </p>
          )}
        </div>

        <div>
          <Label htmlFor="price">Price</Label>
          <Input
            id="price"
            type="number"
            step="0.01"
            min="0"
            disabled={isFree}
            placeholder="25.00"
            aria-invalid={!!errors.price}
            {...register("price")}
          />
          {errors.price && (
            <p className="mt-1.5 text-xs text-error">{errors.price.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="currency">Currency</Label>
          <Select
            id="currency"
            aria-invalid={!!errors.currency}
            {...register("currency")}
          >
            <option value="">Select</option>
            {CURRENCIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
          {errors.currency && (
            <p className="mt-1.5 text-xs text-error">
              {errors.currency.message}
            </p>
          )}
        </div>
      </div>

      {isFree && (
        <p className="text-xs text-text-secondary">
          Price will be set to 0.00 since this listing is free.
        </p>
      )}
    </div>
  );
}
