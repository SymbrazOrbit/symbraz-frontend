"use client";

import { motion } from "framer-motion";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import type { PaymentFormData } from "@/types/payment";

interface PaymentFormCardProps {
  formData: PaymentFormData;
  onUpdateFormData: (data: Partial<PaymentFormData>) => void;
}

export function PaymentFormCard({
  formData,
  onUpdateFormData,
}: PaymentFormCardProps) {
  const cardNumber = formData.cardNumber || "";
  const cardExpiry = formData.cardExpiry || "";
  const cardholderName = formData.cardholderName || "";
  const isConfirmed = formData.cardConfirmed === true;

  const maskCardNumber = (num: string) => {
    if (!num) return "Card number not provided";
    const last4 = num.slice(-4);
    return `•••• •••• •••• ${last4}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Card Details Display */}
      <div className="space-y-4 p-4 rounded-lg bg-surface-bg border border-border">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-text-secondary">Card Number</span>
          <span className="text-sm font-mono text-text-primary">{maskCardNumber(cardNumber)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-text-secondary">Expires</span>
          <span className="text-sm font-mono text-text-primary">{cardExpiry || "Not provided"}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-text-secondary">Cardholder</span>
          <span className="text-sm text-text-primary">{cardholderName || "Not provided"}</span>
        </div>
      </div>

      {/* Helpful Info */}
      <div className="p-3 rounded-lg bg-primary/5 border border-primary/20">
        <p className="text-xs text-text-secondary">
          Your payment will be securely processed and held in escrow until the session is completed.
        </p>
      </div>

      {/* Confirmation Checkbox */}
      <div className="flex items-start gap-3">
        <Checkbox
          id="card-confirm"
          checked={isConfirmed}
          onCheckedChange={(checked) =>
            onUpdateFormData({ cardConfirmed: checked === true })
          }
          className="mt-1"
        />
        <Label
          htmlFor="card-confirm"
          className="text-sm text-text-primary cursor-pointer flex-1"
        >
          I confirm this card information is correct and authorize this payment
        </Label>
      </div>
    </motion.div>
  );
}
