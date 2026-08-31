"use client";

import { motion } from "framer-motion";
import { AlertCircle } from "lucide-react";
import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import type { PaymentFormData } from "@/types/payment";
import { getMobileMoneyProviders } from "@/lib/mock-data/payment";

interface PaymentFormMobileProps {
  formData: PaymentFormData;
  onUpdateFormData: (data: Partial<PaymentFormData>) => void;
}

export function PaymentFormMobile({
  formData,
  onUpdateFormData,
}: PaymentFormMobileProps) {
  // Mock country selection (in real app, would come from user profile)
  const [country] = useState("NG");
  const providers = getMobileMoneyProviders(country);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    // Allow + prefix
    if (e.target.value.startsWith("+")) {
      value = "+" + value;
    }
    onUpdateFormData({ mobilePhone: value });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-4"
    >
      {/* Info Box */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="p-4 rounded-lg bg-primary/5 border border-primary/20"
      >
        <div className="flex gap-3">
          <AlertCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-text-primary text-sm">
              How Mobile Money Works
            </p>
            <p className="text-xs text-text-secondary mt-2">
              After confirming, a prompt will appear on your phone asking you to authorize the payment. You&apos;ll verify the amount and approve the transaction using your mobile money app.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Mobile Provider */}
      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">
          Mobile Money Provider
        </label>
        <select
          value={formData.mobileProvider || ""}
          onChange={e => onUpdateFormData({ mobileProvider: e.target.value })}
          className="w-full px-4 py-3 rounded-lg border-2 border-border bg-surface-bg text-text-primary focus:border-primary focus:outline-none transition-all"
        >
          <option value="">Select provider...</option>
          {providers.map(provider => (
            <option key={provider} value={provider}>
              {provider}
            </option>
          ))}
        </select>
      </div>

      {/* Phone Number */}
      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">
          Phone Number
        </label>
        <input
          type="tel"
          placeholder="+234 701 234 5678"
          value={formData.mobilePhone || ""}
          onChange={handlePhoneChange}
          className="w-full px-4 py-3 rounded-lg border-2 border-border bg-surface-bg text-text-primary placeholder-text-secondary/50 focus:border-primary focus:outline-none transition-all"
        />
        <p className="text-xs text-text-secondary mt-2">
          Enter your mobile money registered phone number
        </p>
      </div>

      {/* What Happens Next */}
      {formData.mobileProvider && formData.mobilePhone && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="p-4 rounded-lg bg-surface-bg border border-border space-y-2"
        >
          <p className="text-xs uppercase tracking-wide text-text-secondary font-medium">
            What Happens Next
          </p>
          <ol className="space-y-1 text-xs text-text-secondary">
            <li>1. You click &quot;Complete Payment&quot;</li>
            <li>2. A prompt appears on your phone</li>
            <li>3. Authorize the transaction in your {formData.mobileProvider} app</li>
            <li>4. Payment is confirmed instantly</li>
          </ol>
        </motion.div>
      )}

      {/* Trust Indicators */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="p-4 rounded-lg bg-success/5 border border-success/20"
      >
        <p className="text-sm font-medium text-text-primary mb-2">
          Secure & Trusted
        </p>
        <p className="text-xs text-text-secondary">
          ✓ Encrypted connection | ✓ Instant confirmation | ✓ Money-back guarantee
        </p>
      </motion.div>

      {/* Confirmation Checkbox */}
      {formData.mobileProvider && formData.mobilePhone && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex items-start gap-3 p-4 rounded-lg border-2 border-border"
        >
          <Checkbox
            id="mobile-confirm"
            checked={formData.mobileConfirmed === true}
            onCheckedChange={(checked) =>
              onUpdateFormData({ mobileConfirmed: checked === true })
            }
            className="mt-1"
          />
          <Label
            htmlFor="mobile-confirm"
            className="text-sm text-text-primary cursor-pointer flex-1"
          >
            I&apos;m ready to authorize this payment in my {formData.mobileProvider} app
          </Label>
        </motion.div>
      )}
    </motion.div>
  );
}
